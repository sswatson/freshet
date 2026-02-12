from __future__ import annotations

import importlib
import time
from collections import deque
from pathlib import Path
from types import ModuleType
from typing import Any

from freshet.flow import _activate_runtime, _deactivate_runtime
from freshet.registry import ArtifactInfo, Registry
from freshet.store import CacheStore
from freshet.types import Directory, File


class Freshet:
    def __init__(
        self,
        pipeline: ModuleType | str,
        *,
        cache_dir: Path | str | None = None,
    ) -> None:
        self.pipeline = (
            importlib.import_module(pipeline) if isinstance(pipeline, str) else pipeline
        )
        self.cache_dir = Path(cache_dir) if cache_dir is not None else Path.cwd() / ".freshet"
        self._store = CacheStore(self.cache_dir)
        self._registry = Registry()
        self._closed = False
        self._last_elapsed: dict[str, float] = {}
        self.refresh()

    @property
    def registry(self) -> Registry:
        return self._registry

    @property
    def store(self) -> CacheStore:
        return self._store

    def close(self) -> None:
        if self._closed:
            return
        self._store.close()
        self._closed = True

    def __enter__(self) -> Freshet:
        self._ensure_open()
        return self

    def __exit__(self, _exc_type: Any, _exc: Any, _tb: Any) -> None:
        self.close()

    def __del__(self) -> None:  # pragma: no cover - defensive cleanup
        try:
            self.close()
        except Exception:
            pass

    def _ensure_open(self) -> None:
        if self._closed:
            raise RuntimeError("This Freshet instance is closed.")

    def refresh(self) -> None:
        self._ensure_open()
        self._registry.clear()
        members = sorted(vars(self.pipeline).items(), key=lambda kv: kv[0])
        for _, obj in members:
            if not callable(obj):
                continue
            if getattr(obj, "_freshet_source", False):
                self._register_callable(obj, is_base=True)
            elif getattr(obj, "_freshet_flow", False):
                self._register_callable(obj, is_base=False)

    def _register_callable(self, fn: Any, *, is_base: bool) -> None:
        name = getattr(fn, "_freshet_output", fn.__name__)
        inputs = list(getattr(fn, "_freshet_inputs", []))
        wrapped = getattr(fn, "__wrapped__", fn)
        self._registry.register(
            ArtifactInfo(
                name=name,
                inputs=inputs,
                fn=wrapped,
                is_base=is_base,
                wrapper=fn,
            )
        )

    def artifacts(self) -> dict[str, ArtifactInfo]:
        return self._registry.artifacts()

    def bases(self) -> dict[str, ArtifactInfo]:
        return self._registry.bases()

    def edges(self) -> list[tuple[str, str]]:
        return self._registry.edges()

    @staticmethod
    def _upstream_subgraph(target: str, artifacts: dict[str, ArtifactInfo]) -> list[str]:
        if target not in artifacts:
            raise ValueError(
                f"Unknown artifact {target!r}. "
                f"Registered: {sorted(artifacts)}"
            )

        needed: set[str] = set()
        queue: deque[str] = deque([target])
        while queue:
            node = queue.popleft()
            if node in needed:
                continue
            needed.add(node)
            info = artifacts[node]
            for inp in info.inputs:
                if inp in artifacts:
                    queue.append(inp)

        in_degree: dict[str, int] = {n: 0 for n in needed}
        adj: dict[str, list[str]] = {n: [] for n in needed}
        for n in needed:
            for inp in artifacts[n].inputs:
                if inp in needed:
                    adj[inp].append(n)
                    in_degree[n] += 1

        ready: deque[str] = deque(n for n in needed if in_degree[n] == 0)
        order: list[str] = []
        while ready:
            node = ready.popleft()
            order.append(node)
            for downstream in adj[node]:
                in_degree[downstream] -= 1
                if in_degree[downstream] == 0:
                    ready.append(downstream)

        if len(order) != len(needed):
            cyclic = sorted(node for node, degree in in_degree.items() if degree > 0)
            raise ValueError(
                "Cycle detected in dependency graph among artifacts: "
                f"{', '.join(cyclic)}"
            )

        return order

    @staticmethod
    def _topo_sort_all(artifacts: dict[str, ArtifactInfo]) -> list[str]:
        in_degree: dict[str, int] = {n: 0 for n in artifacts}
        adj: dict[str, list[str]] = {n: [] for n in artifacts}
        for n, info in artifacts.items():
            for inp in info.inputs:
                if inp in artifacts:
                    adj[inp].append(n)
                    in_degree[n] += 1

        ready: deque[str] = deque(n for n in artifacts if in_degree[n] == 0)
        order: list[str] = []
        while ready:
            node = ready.popleft()
            order.append(node)
            for downstream in adj[node]:
                in_degree[downstream] -= 1
                if in_degree[downstream] == 0:
                    ready.append(downstream)

        if len(order) != len(artifacts):
            cyclic = sorted(node for node, degree in in_degree.items() if degree > 0)
            raise ValueError(
                "Cycle detected in dependency graph among artifacts: "
                f"{', '.join(cyclic)}"
            )
        return order

    def _execute(
        self,
        order: list[str],
        artifacts: dict[str, ArtifactInfo],
        verbose: bool,
    ) -> dict[str, Any]:
        self._ensure_open()
        total = len(order)
        results: dict[str, Any] = {}

        token = _activate_runtime(self._store)
        try:
            for i, artifact_name in enumerate(order, 1):
                info = artifacts[artifact_name]
                callable_fn = info.wrapper if info.wrapper is not None else info.fn

                if verbose:
                    print(f"[{i}/{total}] {artifact_name} ...", end="", flush=True)

                t0 = time.perf_counter()
                if info.is_base or not info.inputs:
                    results[artifact_name] = callable_fn()
                else:
                    kwargs = {
                        inp: results[inp]
                        for inp in info.inputs
                        if inp in results
                    }
                    results[artifact_name] = callable_fn(**kwargs)
                elapsed = time.perf_counter() - t0
                self._last_elapsed[artifact_name] = elapsed

                if verbose:
                    print(f" done ({elapsed:.1f}s)", flush=True)
        finally:
            _deactivate_runtime(token)

        return results

    def tap(
        self,
        name: str,
        *,
        verbose: bool = False,
        full_refresh: bool = False,
    ) -> Any:
        artifacts = self._registry.artifacts()
        order = self._upstream_subgraph(name, artifacts)
        if full_refresh:
            self._ensure_open()
            for artifact_name in order:
                self._store.invalidate(artifact_name)
        results = self._execute(order, artifacts, verbose)
        return results[name]

    def tap_all(self, *, verbose: bool = False) -> dict[str, Any]:
        artifacts = self._registry.artifacts()
        if not artifacts:
            return {}
        order = self._topo_sort_all(artifacts)
        return self._execute(order, artifacts, verbose)

    @staticmethod
    def _format_value(name: str, value: Any, rows: int, bytes_limit: int) -> str:
        if isinstance(value, File):
            path = value.path
            size = path.stat().st_size if path.exists() else 0
            header = f"[File] {name}\n  path: {path}\n  size: {size} bytes"
            if path.exists() and size > 0:
                raw = path.read_bytes()[:bytes_limit]
                try:
                    preview = raw.decode("utf-8")
                except UnicodeDecodeError:
                    preview = repr(raw)
                header += f"\n  preview:\n    {preview}"
            return header

        if isinstance(value, Directory):
            path = value.path
            entries = sorted(path.iterdir()) if path.exists() else []
            header = f"[Directory] {name}\n  path: {path}\n  entries: {len(entries)}"
            for entry in entries[:rows]:
                header += f"\n    {entry.name}"
            return header

        try:
            import polars as pl

            if isinstance(value, pl.DataFrame):
                shape = f"{value.height} rows x {value.width} cols"
                cols = ", ".join(value.columns)
                head = str(value.head(rows))
                return f"[DataFrame] {name}\n  shape: {shape}\n  columns: {cols}\n{head}"
        except ImportError:
            pass

        r = repr(value)
        if len(r) > 500:
            r = r[:500] + "..."
        type_name = type(value).__name__
        return f"[{type_name}] {name}\n  {r}"

    def peek(self, name: str, *, rows: int = 5, bytes: int = 200) -> str:
        value = self.tap(name)
        return self._format_value(name, value, rows, bytes)

    def chart(self, *, height: int = 500) -> Any:
        from freshet._widget import DagWidget, _build_graph_data

        nodes, edges = _build_graph_data(
            self._registry, self._store, elapsed=self._last_elapsed,
        )
        return DagWidget(nodes=nodes, edges=edges, height=height)

    def clear_cache(self, function_name: str | None = None) -> None:
        self._ensure_open()
        if function_name is not None:
            self._store.invalidate(function_name)
        else:
            self._store.clear()
