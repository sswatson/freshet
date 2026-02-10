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


_current_runtime: ContextVar[_RuntimeContext | None] = ContextVar(
    "_current_runtime", default=None
)


def _activate_runtime(store: Any) -> Any:
    return _current_runtime.set(_RuntimeContext(store=store))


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


def flow(fn: F) -> F:
    sig = inspect.signature(fn)
    input_names = list(sig.parameters.keys())
    name = fn.__name__

    @functools.wraps(fn)
    def wrapper(*args: Any, **kwargs: Any) -> Any:
        from freshet.hashing import compute_args_hash, compute_code_hash
        from freshet.serializers import get_serializer_registry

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
        entry = store.lookup(name, code_hash, args_hash)
        if entry is not None:
            if entry.serializer_key == "file":
                return File(entry.artifact_path)
            if entry.serializer_key == "directory":
                return Directory(entry.artifact_path)
            serializer = get_serializer_registry().find_by_key(entry.serializer_key)
            return serializer.load(entry.artifact_path)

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
            return result

        # Value mode
        store.save(name, code_hash, args_hash, result)
        return result

    wrapper._freshet_flow = True  # type: ignore[attr-defined]
    wrapper._freshet_output = name  # type: ignore[attr-defined]
    wrapper._freshet_inputs = input_names  # type: ignore[attr-defined]

    return wrapper  # type: ignore[return-value]
