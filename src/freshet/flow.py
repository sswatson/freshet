from __future__ import annotations

import functools
import inspect
from contextvars import ContextVar
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, TypeVar, get_type_hints

from freshet.types import Directory, File

F = TypeVar("F", bound=Callable[..., Any])


@dataclass
class _FlowContext:
    store: Any
    function_name: str
    code_hash: str
    args_hash: str
    rel_path: str | None = field(default=None)
    artifact_path: Path | None = field(default=None)


_current_flow_context: ContextVar[_FlowContext | None] = ContextVar(
    "_current_flow_context", default=None
)


@dataclass(frozen=True)
class _RuntimeContext:
    store: Any
    emit_event: Callable[[dict[str, Any]], None] | None = None


_current_runtime: ContextVar[_RuntimeContext | None] = ContextVar(
    "_current_runtime", default=None
)


def _activate_runtime(
    store: Any,
    *,
    emit_event: Callable[[dict[str, Any]], None] | None = None,
) -> Any:
    return _current_runtime.set(_RuntimeContext(store=store, emit_event=emit_event))


def _deactivate_runtime(token: Any) -> None:
    _current_runtime.reset(token)


def flow_output(extension: str) -> File:
    """Allocate a cache path for a file-mode flow and return a File descriptor.

    Must be called inside a @flow function body.
    """
    ctx = _current_flow_context.get()
    if ctx is None:
        raise RuntimeError(
            "flow_output() can only be called inside a @flow function"
        )
    abs_path, rel_path = ctx.store.allocate_path(
        ctx.function_name, ctx.code_hash, ctx.args_hash, extension
    )
    ctx.rel_path = rel_path
    ctx.artifact_path = abs_path
    return File(abs_path)


def _normalize_args_for_hashing(args: dict[str, Any]) -> dict[str, Any]:
    """Convert File/Directory args to path strings for stable hashing."""
    normalized: dict[str, Any] = {}
    for k, v in args.items():
        if isinstance(v, (File, Directory)):
            normalized[k] = str(v.path)
        else:
            normalized[k] = v
    return normalized


def _bridge_args(fn: Callable[..., Any], bound_args: dict[str, Any]) -> dict[str, Any]:
    """Auto-bridge File inputs to in-memory types based on annotations."""
    try:
        hints = get_type_hints(fn)
    except Exception:
        return bound_args

    bridged = dict(bound_args)
    for param_name, value in bound_args.items():
        if not isinstance(value, File):
            continue
        expected_type = hints.get(param_name)
        if expected_type is None or expected_type is File:
            continue

        # Auto-load based on file extension
        ext = value.path.suffix.lower()
        if ext == ".parquet":
            try:
                import polars as pl
            except ImportError:
                continue
            if expected_type is pl.DataFrame:
                bridged[param_name] = pl.read_parquet(value.path)
        elif ext == ".csv":
            try:
                import polars as pl
            except ImportError:
                continue
            if expected_type is pl.DataFrame:
                bridged[param_name] = pl.read_csv(value.path)

    return bridged


def flow(fn: F | None = None, *, backend: str | None = None) -> F | Callable[[F], F]:
    def _wrap(fn: F) -> F:
        return _make_flow_wrapper(fn, backend=backend)

    if fn is not None:
        # Called as @flow without arguments.
        return _make_flow_wrapper(fn, backend=None)
    # Called as @flow(backend="...").
    return _wrap  # type: ignore[return-value]


def _make_flow_wrapper(fn: F, *, backend: str | None) -> F:
    sig = inspect.signature(fn)
    input_names = list(sig.parameters.keys())
    name = fn.__name__

    @functools.wraps(fn)
    def wrapper(*args: Any, **kwargs: Any) -> Any:
        from freshet.hashing import compute_args_hash, compute_code_hash

        bound = sig.bind(*args, **kwargs)
        bound.apply_defaults()
        args_dict = dict(bound.arguments)

        normalized = _normalize_args_for_hashing(args_dict)
        code_hash = compute_code_hash(fn)
        args_hash = compute_args_hash(normalized)

        runtime = _current_runtime.get()
        if runtime is None:
            raise RuntimeError(
                "No active Freshet runtime for @flow execution. "
                "Run artifacts via a Freshet instance (e.g., runtime.tap('name'))."
            )
        store = runtime.store
        emit_event = runtime.emit_event
        entry = store.lookup(name, code_hash, args_hash)
        if entry is not None:
            if emit_event is not None:
                emit_event({"event": "node_cache_hit", "name": name})
            return store.load(entry)

        # Auto-bridge File inputs to in-memory types
        bridged = _bridge_args(fn, args_dict)

        ctx = _FlowContext(
            store=store,
            function_name=name,
            code_hash=code_hash,
            args_hash=args_hash,
        )
        token = _current_flow_context.set(ctx)
        try:
            result = fn(**bridged)
        except Exception as exc:
            if emit_event is not None:
                emit_event(
                    {
                        "event": "node_failed",
                        "name": name,
                        "error": f"{type(exc).__name__}: {exc}",
                    }
                )
            raise
        finally:
            _current_flow_context.reset(token)

        if isinstance(result, (File, Directory)):
            if not result.exists():
                raise RuntimeError(
                    f"File-mode @flow function {name!r} returned a "
                    f"{type(result).__name__} that does not exist: {result.path}"
                )
            rel_path = ctx.rel_path
            artifact_path = ctx.artifact_path
            if rel_path is None or artifact_path is None:
                raise RuntimeError(
                    f"File-mode @flow function {name!r} returned a "
                    f"{type(result).__name__} but did not call flow_output()"
                )
            if result.path != artifact_path:
                raise RuntimeError(
                    f"File-mode @flow function {name!r} must return the path "
                    f"allocated by flow_output(): {artifact_path} "
                    f"(got {result.path})"
                )
            serializer_key = "directory" if isinstance(result, Directory) else "file"
            store.record(name, code_hash, args_hash, rel_path, serializer_key)
            if emit_event is not None:
                emit_event({"event": "node_computed", "name": name})
            return result

        # Value mode — save returns the round-tripped value so that
        # callers always receive an object backed by stable resources
        # (e.g. a DuckDB relation from the backend's own connection).
        stored = store.save(
            name, code_hash, args_hash, result, backend_key=backend
        )
        if emit_event is not None:
            emit_event({"event": "node_computed", "name": name})
        return stored

    wrapper._freshet_flow = True  # type: ignore[attr-defined]
    wrapper._freshet_output = name  # type: ignore[attr-defined]
    wrapper._freshet_inputs = input_names  # type: ignore[attr-defined]
    wrapper._freshet_backend = backend  # type: ignore[attr-defined]

    return wrapper  # type: ignore[return-value]
