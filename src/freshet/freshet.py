from __future__ import annotations

import importlib
import time
from collections import deque
from concurrent.futures import FIRST_COMPLETED, Future, ThreadPoolExecutor, wait
from contextvars import copy_context
from pathlib import Path
from threading import Lock
from types import ModuleType
from typing import Any, Callable

from freshet.backends import ArtifactBackend
from freshet.flow import _activate_runtime, _deactivate_runtime
from freshet.registry import ArtifactInfo, Registry
from freshet.store import CacheStore
from freshet.types import Directory, File

ArtifactRef = str | Callable[..., Any]


class Freshet:
    def __init__(
        self,
        pipeline: ModuleType | str,
        *,
        cache_dir: Path | str | None = None,
        artifact_backends: list[ArtifactBackend] | tuple[ArtifactBackend, ...] | None = None,
        targets: ArtifactRef | list[ArtifactRef] | tuple[ArtifactRef, ...] | None = None,
    ) -> None:
        self.pipeline = (
            importlib.import_module(pipeline) if isinstance(pipeline, str) else pipeline
        )
        self.cache_dir = Path(cache_dir) if cache_dir is not None else Path.cwd() / ".freshet"
        if targets is None:
            self._targets: tuple[ArtifactRef, ...] | None = None
        elif isinstance(targets, str) or callable(targets):
            self._targets = (targets,)
        else:
            self._targets = tuple(targets)
        self._store = CacheStore(self.cache_dir, backends=artifact_backends)
        self._registry = Registry()
        self._closed = False
        self._last_elapsed: dict[str, float] = {}
        self._event_listeners: list[Callable[[dict[str, Any]], None]] = []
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

    def on_event(
        self,
        listener: Callable[[dict[str, Any]], None],
    ) -> Callable[[], None]:
        self._event_listeners.append(listener)

        def unsubscribe() -> None:
            try:
                self._event_listeners.remove(listener)
            except ValueError:
                pass

        return unsubscribe

    def _emit_event(self, payload: dict[str, Any]) -> None:
        for listener in list(self._event_listeners):
            try:
                listener(payload)
            except Exception:
                # Listener failures should not break pipeline execution.
                pass

    def refresh(self) -> None:
        self._ensure_open()
        self._registry.clear()

        candidates: dict[str, ArtifactInfo] = {}
        members = sorted(vars(self.pipeline).items(), key=lambda kv: kv[0])
        for _, obj in members:
            if not callable(obj):
                continue
            if getattr(obj, "_freshet_source", False):
                info = self._artifact_info(obj, is_base=True)
                candidates[info.name] = info
            elif getattr(obj, "_freshet_flow", False):
                info = self._artifact_info(obj, is_base=False)
                candidates[info.name] = info

        selected_names: set[str]
        if self._targets is None:
            selected_names = set(candidates)
        else:
            target_names = [
                self._resolve_artifact_name(target, candidates)
                for target in self._targets
            ]
            selected_names = self._upstream_closure(target_names, candidates)

        for name in sorted(selected_names):
            self._registry.register(candidates[name])

    @staticmethod
    def _artifact_info(fn: Any, *, is_base: bool) -> ArtifactInfo:
        name = getattr(fn, "_freshet_output", fn.__name__)
        inputs = list(getattr(fn, "_freshet_inputs", []))
        wrapped = getattr(fn, "__wrapped__", fn)
        return ArtifactInfo(
            name=name,
            inputs=inputs,
            fn=wrapped,
            is_base=is_base,
            wrapper=fn,
        )

    def _register_callable(self, fn: Any, *, is_base: bool) -> None:
        self._registry.register(self._artifact_info(fn, is_base=is_base))

    def artifacts(self) -> dict[str, ArtifactInfo]:
        return self._registry.artifacts()

    def bases(self) -> dict[str, ArtifactInfo]:
        return self._registry.bases()

    def edges(self) -> list[tuple[str, str]]:
        return self._registry.edges()

    @staticmethod
    def _resolve_artifact_name(artifact: ArtifactRef, artifacts: dict[str, ArtifactInfo]) -> str:
        if isinstance(artifact, str):
            return artifact

        # Best case: exact callable identity match in registry.
        for name, info in artifacts.items():
            if artifact is info.wrapper or artifact is info.fn:
                return name

        wrapped = getattr(artifact, "__wrapped__", None)
        if callable(wrapped):
            for name, info in artifacts.items():
                if wrapped is info.wrapper or wrapped is info.fn:
                    return name

        candidate = getattr(artifact, "_freshet_output", None)
        if isinstance(candidate, str) and candidate in artifacts:
            return candidate

        candidate = getattr(artifact, "__name__", None)
        if isinstance(candidate, str) and candidate in artifacts:
            return candidate

        qualname = getattr(artifact, "__qualname__", repr(artifact))
        raise ValueError(
            f"Unknown artifact callable {qualname!r}. "
            f"Registered: {sorted(artifacts)}"
        )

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
    def _upstream_closure(targets: list[str], artifacts: dict[str, ArtifactInfo]) -> set[str]:
        needed: set[str] = set()
        queue: deque[str] = deque(targets)
        while queue:
            node = queue.popleft()
            if node in needed:
                continue
            if node not in artifacts:
                raise ValueError(
                    f"Unknown artifact {node!r}. "
                    f"Registered: {sorted(artifacts)}"
                )
            needed.add(node)
            info = artifacts[node]
            for inp in info.inputs:
                if inp in artifacts:
                    queue.append(inp)
        return needed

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

        token = _activate_runtime(self._store, emit_event=self._emit_event)
        try:
            for i, artifact_name in enumerate(order, 1):
                info = artifacts[artifact_name]
                callable_fn = info.wrapper if info.wrapper is not None else info.fn

                if verbose:
                    print(f"[{i}/{total}] {artifact_name} ...", end="", flush=True)

                self._emit_event(
                    {
                        "event": "node_started",
                        "name": artifact_name,
                        "step": i,
                        "total": total,
                    }
                )
                t0 = time.perf_counter()
                try:
                    if info.is_base or not info.inputs:
                        results[artifact_name] = callable_fn()
                    else:
                        kwargs = {
                            inp: results[inp]
                            for inp in info.inputs
                            if inp in results
                        }
                        results[artifact_name] = callable_fn(**kwargs)
                except Exception as exc:
                    self._emit_event(
                        {
                            "event": "node_failed",
                            "name": artifact_name,
                            "error": f"{type(exc).__name__}: {exc}",
                        }
                    )
                    raise
                elapsed = time.perf_counter() - t0
                self._last_elapsed[artifact_name] = elapsed
                self._emit_event(
                    {
                        "event": "node_finished",
                        "name": artifact_name,
                        "elapsed_seconds": elapsed,
                    }
                )

                if verbose:
                    print(f" done ({elapsed:.1f}s)", flush=True)
        finally:
            _deactivate_runtime(token)

        return results

    def _execute_parallel(
        self,
        order: list[str],
        artifacts: dict[str, ArtifactInfo],
        verbose: bool,
        max_workers: int | None,
    ) -> dict[str, Any]:
        self._ensure_open()
        total = len(order)
        results: dict[str, Any] = {}
        results_lock = Lock()

        # Build adjacency for the frontier scheduler.
        dependents: dict[str, list[str]] = {n: [] for n in order}
        remaining_deps: dict[str, int] = {n: 0 for n in order}
        order_set = set(order)
        for n in order:
            for inp in artifacts[n].inputs:
                if inp in order_set:
                    dependents[inp].append(n)
                    remaining_deps[n] += 1

        step_counter = 0

        token = _activate_runtime(self._store, emit_event=self._emit_event)

        def _make_task(
            artifact_name: str,
        ) -> Callable[[], tuple[str, Any, float]]:
            info = artifacts[artifact_name]
            callable_fn = info.wrapper if info.wrapper is not None else info.fn
            # Each worker gets its own context copy so multiple threads
            # can run concurrently without "context already entered" errors.
            ctx = copy_context()

            def _run_in_context() -> tuple[str, Any, float]:
                t0 = time.perf_counter()
                try:
                    if info.is_base or not info.inputs:
                        value = callable_fn()
                    else:
                        with results_lock:
                            kwargs = {
                                inp: results[inp]
                                for inp in info.inputs
                                if inp in results
                            }
                        value = callable_fn(**kwargs)
                except Exception as node_exc:
                    # node_failed is emitted here so the widget sees it
                    # even if the main loop hasn't polled yet.
                    self._emit_event(
                        {
                            "event": "node_failed",
                            "name": artifact_name,
                            "error": f"{type(node_exc).__name__}: {node_exc}",
                        }
                    )
                    raise
                elapsed = time.perf_counter() - t0
                return artifact_name, value, elapsed

            def _task() -> tuple[str, Any, float]:
                return ctx.run(_run_in_context)

            return _task

        try:
            with ThreadPoolExecutor(max_workers=max_workers) as pool:
                in_flight: dict[Future[tuple[str, Any, float]], str] = {}

                def _submit(name: str) -> None:
                    nonlocal step_counter
                    step_counter += 1
                    self._emit_event(
                        {
                            "event": "node_started",
                            "name": name,
                            "step": step_counter,
                            "total": total,
                        }
                    )
                    fut = pool.submit(_make_task(name))
                    in_flight[fut] = name

                # Seed with initially-ready nodes.
                for n in order:
                    if remaining_deps[n] == 0:
                        _submit(n)

                while in_flight:
                    done, _ = wait(in_flight, return_when=FIRST_COMPLETED)
                    for fut in done:
                        artifact_name = in_flight.pop(fut)
                        exc = fut.exception()
                        if exc is not None:
                            for remaining in in_flight:
                                remaining.cancel()
                            raise exc
                        _, value, elapsed = fut.result()
                        self._last_elapsed[artifact_name] = elapsed
                        self._emit_event(
                            {
                                "event": "node_finished",
                                "name": artifact_name,
                                "elapsed_seconds": elapsed,
                            }
                        )
                        if verbose:
                            print(
                                f"  {artifact_name} done ({elapsed:.1f}s)",
                                flush=True,
                            )
                        with results_lock:
                            results[artifact_name] = value
                        for dep in dependents[artifact_name]:
                            remaining_deps[dep] -= 1
                            if remaining_deps[dep] == 0:
                                _submit(dep)
        finally:
            _deactivate_runtime(token)

        return results

    def tap(
        self,
        name: ArtifactRef,
        *,
        verbose: bool = False,
        refresh: bool = False,
        full_refresh: bool = False,
        parallel: bool = True,
        max_workers: int | None = None,
    ) -> Any:
        if refresh and full_refresh:
            raise ValueError("refresh and full_refresh cannot both be True.")
        artifacts = self._registry.artifacts()
        target = self._resolve_artifact_name(name, artifacts)
        order = self._upstream_subgraph(target, artifacts)
        self._emit_event(
            {
                "event": "run_started",
                "target": target,
                "mode": (
                    "full_refresh"
                    if full_refresh
                    else "refresh"
                    if refresh
                    else "normal"
                ),
            }
        )
        if full_refresh:
            self._ensure_open()
            for artifact_name in order:
                self._store.invalidate(artifact_name)
                self._emit_event(
                    {
                        "event": "node_invalidated",
                        "name": artifact_name,
                        "reason": "full_refresh",
                    }
                )
        elif refresh:
            self._ensure_open()
            self._store.invalidate(target)
            self._emit_event(
                {
                    "event": "node_invalidated",
                    "name": target,
                    "reason": "refresh",
                }
            )
        try:
            if parallel:
                results = self._execute_parallel(order, artifacts, verbose, max_workers)
            else:
                results = self._execute(order, artifacts, verbose)
        except Exception as exc:
            self._emit_event(
                {
                    "event": "run_failed",
                    "target": target,
                    "error": f"{type(exc).__name__}: {exc}",
                }
            )
            raise
        self._emit_event({"event": "run_finished", "target": target})
        return results[target]

    def tap_all(
        self,
        *,
        verbose: bool = False,
        refresh: bool = False,
        parallel: bool = True,
        max_workers: int | None = None,
    ) -> dict[str, Any]:
        artifacts = self._registry.artifacts()
        if not artifacts:
            return {}
        order = self._topo_sort_all(artifacts)
        if refresh:
            self._ensure_open()
            for artifact_name in order:
                self._store.invalidate(artifact_name)
                self._emit_event(
                    {
                        "event": "node_invalidated",
                        "name": artifact_name,
                        "reason": "full_refresh",
                    }
                )
        self._emit_event(
            {
                "event": "run_started",
                "target": "__all__",
                "mode": "full_refresh" if refresh else "all",
            }
        )
        try:
            if parallel:
                result = self._execute_parallel(order, artifacts, verbose, max_workers)
            else:
                result = self._execute(order, artifacts, verbose)
        except Exception as exc:
            self._emit_event(
                {
                    "event": "run_failed",
                    "target": "__all__",
                    "error": f"{type(exc).__name__}: {exc}",
                }
            )
            raise
        self._emit_event({"event": "run_finished", "target": "__all__"})
        return result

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

    def peek(self, name: ArtifactRef, *, rows: int = 5, bytes: int = 200) -> str:
        artifacts = self._registry.artifacts()
        target = self._resolve_artifact_name(name, artifacts)
        value = self.tap(target)
        return self._format_value(target, value, rows, bytes)

    def chart(self, *, height: int = 500, live: bool = True) -> Any:
        import weakref

        from freshet._widget import DagWidget, _build_graph_data

        nodes, edges = _build_graph_data(
            self._registry, self._store, elapsed=self._last_elapsed,
        )
        widget = DagWidget(nodes=nodes, edges=edges, height=height, node_statuses={})

        if not live:
            return widget

        statuses: dict[str, dict[str, Any]] = {}
        widget_ref = weakref.ref(widget)

        def listener(payload: dict[str, Any]) -> None:
            event = payload.get("event")
            name = payload.get("name")

            if event == "run_started":
                for node_name, status in statuses.items():
                    status.setdefault("name", node_name)
                    status["running"] = False

            if isinstance(name, str):
                current = dict(statuses.get(name, {}))
                current["name"] = name
                if event == "node_started":
                    current["status"] = "running"
                    current["running"] = True
                elif event == "node_cache_hit":
                    current["status"] = "cache_hit"
                    current["running"] = False
                elif event == "node_computed":
                    current["status"] = "refreshed"
                    current["running"] = False
                elif event == "node_invalidated":
                    current["status"] = "invalidated"
                    current["running"] = False
                elif event == "node_failed":
                    current["status"] = "error"
                    current["running"] = False
                    if "error" in payload:
                        current["error"] = payload["error"]
                elif event == "node_finished":
                    if current.get("status") in {None, "running"}:
                        current["status"] = "done"
                    current["running"] = False
                    if "elapsed_seconds" in payload:
                        current["elapsed_seconds"] = payload["elapsed_seconds"]
                statuses[name] = current

            live_widget = widget_ref()
            if live_widget is None:
                unsubscribe()
                return
            live_widget.node_statuses = dict(statuses)

        unsubscribe = self.on_event(listener)
        setattr(widget, "_freshet_unsubscribe", unsubscribe)
        setattr(widget, "_freshet_listener", listener)
        weakref.finalize(widget, unsubscribe)
        return widget

    def clear_cache(self, function_name: str | None = None) -> None:
        self._ensure_open()
        if function_name is not None:
            self._store.invalidate(function_name)
            self._emit_event(
                {
                    "event": "node_invalidated",
                    "name": function_name,
                    "reason": "clear_cache",
                }
            )
        else:
            for artifact_name in self._registry.artifacts():
                self._emit_event(
                    {
                        "event": "node_invalidated",
                        "name": artifact_name,
                        "reason": "clear_cache_all",
                    }
                )
            self._store.clear()
