from __future__ import annotations

import ast
import hashlib
import inspect
import pickle
import sys
import textwrap
from pathlib import Path
from typing import Any, Callable


def _normalised_source(fn: Callable[..., Any], *, required: bool) -> str | None:
    try:
        source = inspect.getsource(fn)
    except OSError as exc:
        if not required:
            return None
        raise RuntimeError(
            f"Cannot retrieve source for {fn.__qualname__!r}. "
            "The @flow decorator requires functions defined in .py files "
            "(not interactive shells or C extensions)."
        ) from exc
    return textwrap.dedent(source)


def _callable_path(node: ast.AST) -> tuple[str, ...] | None:
    if isinstance(node, ast.Name):
        return (node.id,)
    if isinstance(node, ast.Attribute):
        parent = _callable_path(node.value)
        if parent is None:
            return None
        return (*parent, node.attr)
    return None


def _called_symbol_paths(source: str) -> set[tuple[str, ...]]:
    try:
        tree = ast.parse(source)
    except SyntaxError:
        return set()

    paths: set[tuple[str, ...]] = set()
    for node in ast.walk(tree):
        if not isinstance(node, ast.Call):
            continue
        path = _callable_path(node.func)
        if path is not None:
            paths.add(path)
    return paths


def _resolve_symbol(fn: Callable[..., Any], path: tuple[str, ...]) -> Any | None:
    env = dict(fn.__globals__)
    try:
        closure = inspect.getclosurevars(fn)
    except Exception:
        closure = None
    if closure is not None:
        env.update(closure.globals)
        env.update(closure.nonlocals)

    current = env.get(path[0])
    if current is None:
        return None
    for part in path[1:]:
        try:
            current = getattr(current, part)
        except Exception:
            return None
    return current


def _coerce_function(value: Any) -> Callable[..., Any] | None:
    if inspect.ismethod(value):
        return value.__func__
    if inspect.isfunction(value):
        return value
    return None


def _is_relative_to(path: Path, base: Path) -> bool:
    try:
        path.relative_to(base)
        return True
    except ValueError:
        return False


def _candidate_local_roots(fn: Callable[..., Any]) -> set[Path]:
    roots: set[Path] = set()

    source_file = inspect.getsourcefile(fn)
    if source_file:
        source_path = Path(source_file).resolve()
        roots.add(source_path.parent)
        cwd = Path.cwd().resolve()
        if _is_relative_to(source_path, cwd):
            roots.add(cwd)

    module_names = {fn.__module__, fn.__module__.split(".")[0]}
    for name in module_names:
        module = sys.modules.get(name)
        if module is None:
            continue
        module_file = getattr(module, "__file__", None)
        if not module_file:
            continue
        module_path = Path(module_file).resolve()
        roots.add(module_path.parent)

    return roots


def _is_local_function(fn: Callable[..., Any], roots: set[Path]) -> bool:
    source_file = inspect.getsourcefile(fn)
    if source_file is None:
        return False
    path = Path(source_file).resolve()
    return any(_is_relative_to(path, root) for root in roots)


def _update_hash_recursive(
    fn: Callable[..., Any],
    *,
    hasher: Any,
    visited: set[int],
    local_roots: set[Path],
    required_source: bool,
) -> None:
    identity = id(fn)
    if identity in visited:
        return
    visited.add(identity)

    source = _normalised_source(fn, required=required_source)
    if source is None:
        return

    source_file = inspect.getsourcefile(fn) or "<unknown>"
    hasher.update(f"FUNCTION {fn.__module__}.{fn.__qualname__} {source_file}\n".encode())
    hasher.update(source.encode())

    for path in sorted(_called_symbol_paths(source)):
        resolved = _resolve_symbol(fn, path)
        resolved_fn = _coerce_function(resolved)
        if resolved_fn is None:
            continue
        if not _is_local_function(resolved_fn, local_roots):
            continue
        hasher.update(f"\nDEP {'.'.join(path)}\n".encode())
        _update_hash_recursive(
            resolved_fn,
            hasher=hasher,
            visited=visited,
            local_roots=local_roots,
            required_source=False,
        )


def compute_code_hash(fn: Callable[..., Any]) -> str:
    """Hash a flow function and local helper call graph source code."""
    hasher = hashlib.sha256()
    _update_hash_recursive(
        fn,
        hasher=hasher,
        visited=set(),
        local_roots=_candidate_local_roots(fn),
        required_source=True,
    )
    return hasher.hexdigest()


def compute_args_hash(args: dict[str, Any]) -> str:
    canonical = sorted(args.items())
    raw = pickle.dumps(canonical, protocol=pickle.HIGHEST_PROTOCOL)
    return hashlib.sha256(raw).hexdigest()
