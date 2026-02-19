from __future__ import annotations

import inspect
import mimetypes
import os
import pathlib
import pickle
import textwrap
from typing import Any

from freshet.types import Directory, File

_STATIC = pathlib.Path(__file__).parent / "_static"


def _check_anywidget() -> None:
    try:
        import anywidget  # noqa: F401
    except ModuleNotFoundError:
        raise ImportError(
            "anywidget is required for the DAG widget.\n"
            "Install it with:  pip install 'freshet[viz]'"
        ) from None


def _format_return_annotation(fn: Any) -> str | None:
    try:
        annotation = inspect.signature(fn).return_annotation
    except (TypeError, ValueError):
        return None
    if annotation is inspect.Signature.empty:
        return None
    if isinstance(annotation, str):
        return annotation
    return str(annotation)


def _function_source(fn: Any) -> str | None:
    try:
        source = inspect.getsource(fn)
    except (OSError, TypeError):
        return None
    return textwrap.dedent(source).strip()


def _trim_text(text: str, limit: int = 500) -> str:
    if len(text) <= limit:
        return text
    return text[:limit] + "..."


def _unsafe_pickle_inspection_enabled() -> bool:
    return os.environ.get("FRESHET_UNSAFE_PICKLE_INSPECT") == "1"


def _file_metadata(path: pathlib.Path) -> dict[str, Any]:
    ext = path.suffix.lower()
    size = path.stat().st_size if path.exists() else 0
    mime, _ = mimetypes.guess_type(str(path))
    return {
        "artifact_type": "file",
        "path": str(path),
        "exists": path.exists(),
        "extension": ext or "",
        "mime_type": mime or "",
        "size_bytes": int(size),
    }


def _directory_metadata(path: pathlib.Path) -> dict[str, Any]:
    top_level_entries = 0
    file_count = 0
    dir_count = 0
    if path.exists() and path.is_dir():
        entries = list(path.iterdir())
        top_level_entries = len(entries)
        for child in path.rglob("*"):
            if child.is_file():
                file_count += 1
            elif child.is_dir():
                dir_count += 1

    return {
        "artifact_type": "directory",
        "path": str(path),
        "exists": path.exists(),
        "top_level_entries": top_level_entries,
        "file_count": file_count,
        "directory_count": dir_count,
    }


def _summarize_polars_parquet(path: pathlib.Path) -> dict[str, Any]:
    details: dict[str, Any] = {}
    try:
        import polars as pl

        schema = pl.read_parquet_schema(path)
        details["row_count"] = int(
            pl.scan_parquet(path).select(pl.len()).collect().item()
        )
        details["schema"] = [
            {"name": str(name), "dtype": str(dtype)}
            for name, dtype in schema.items()
        ]
    except Exception as exc:  # pragma: no cover - optional dependency/errors
        details["summary_error"] = f"Failed to inspect parquet: {exc}"
    return details


def _summarize_python_value(value: Any) -> dict[str, Any]:
    details: dict[str, Any] = {"artifact_type": "python", "python_type": type(value).__name__}

    try:
        import polars as pl

        if isinstance(value, pl.DataFrame):
            details["artifact_type"] = "dataframe"
            details["row_count"] = int(value.height)
            details["schema"] = [
                {"name": str(name), "dtype": str(dtype)}
                for name, dtype in value.schema.items()
            ]
            return details
    except Exception:
        pass

    try:
        import pandas as pd

        if isinstance(value, pd.DataFrame):
            details["artifact_type"] = "dataframe"
            details["row_count"] = int(value.shape[0])
            details["schema"] = [
                {"name": str(col), "dtype": str(dtype)}
                for col, dtype in value.dtypes.items()
            ]
            return details
    except Exception:
        pass

    if isinstance(value, File):
        details.update(_file_metadata(value.path))
        return details

    if isinstance(value, Directory):
        details.update(_directory_metadata(value.path))
        return details

    if isinstance(value, dict):
        details["item_count"] = len(value)
        details["sample_keys"] = [str(k) for k in list(value.keys())[:8]]
        return details
    if isinstance(value, (list, tuple, set)):
        details["item_count"] = len(value)
        return details
    if isinstance(value, (str, bytes, bytearray)):
        details["length"] = len(value)
        return details

    details["repr"] = _trim_text(repr(value), limit=300)
    return details


def _summarize_pickle(path: pathlib.Path) -> dict[str, Any]:
    size = path.stat().st_size if path.exists() else 0
    if not _unsafe_pickle_inspection_enabled():
        return {
            "artifact_type": "python",
            "pickle_preview_disabled": True,
            "summary_error": (
                "Pickle inspection is disabled by default for safety. "
                "Set FRESHET_UNSAFE_PICKLE_INSPECT=1 to enable."
            ),
        }
    if size > 25_000_000:
        return {
            "artifact_type": "python",
            "summary_error": (
                "Skipped loading pickle artifact larger than 25MB; "
                "inspect it from a Marimo cell instead."
            ),
        }

    try:
        with open(path, "rb") as f:
            value = pickle.load(f)  # noqa: S301
        return _summarize_python_value(value)
    except Exception as exc:
        return {"artifact_type": "python", "summary_error": f"Failed to inspect pickle: {exc}"}


def _cached_artifact_details(name: str, store: Any) -> dict[str, Any]:
    entry_count = store.entry_count(name)
    latest = store.latest_for_function(name)

    if latest is None:
        return {"artifact_status": "not_cached", "cache_entry_count": entry_count}

    path = latest.artifact_path
    details: dict[str, Any] = {
        "artifact_status": "cached",
        "cache_entry_count": entry_count,
        "cache_created_at": latest.created_at,
        "backend_key": latest.backend_key,
        "artifact_ref": latest.artifact_ref,
        "serializer_key": latest.serializer_key,
    }
    if path is not None:
        details["cache_path"] = str(path)

    if latest.serializer_key == "file" and path is not None:
        details.update(_file_metadata(path))
    elif latest.serializer_key == "directory" and path is not None:
        details.update(_directory_metadata(path))
    elif latest.serializer_key in {"polars_parquet", "pandas_parquet"} and path is not None:
        details.update(_file_metadata(path))
        details["artifact_type"] = "dataframe"
        if latest.serializer_key == "polars_parquet":
            details.update(_summarize_polars_parquet(path))
    elif latest.serializer_key == "pickle" and path is not None:
        details.update(_file_metadata(path))
        details.update(_summarize_pickle(path))
    elif latest.serializer_key in {"duckdb_table", "databricks_table"}:
        details.update(
            {
                "artifact_type": "table",
                "table_ref": latest.artifact_ref,
            }
        )
    else:
        if path is not None:
            details.update(_file_metadata(path))

    return details


def _source_artifact_details(info: Any) -> dict[str, Any]:
    wrapper = info.wrapper
    if wrapper is None:
        return {"artifact_status": "source_unavailable"}

    try:
        result = wrapper()
    except Exception as exc:
        return {
            "artifact_status": "source_error",
            "source_error": f"{type(exc).__name__}: {exc}",
        }

    if isinstance(result, File):
        details = _file_metadata(result.path)
    elif isinstance(result, Directory):
        details = _directory_metadata(result.path)
    else:
        return {
            "artifact_status": "source_error",
            "source_error": (
                "Source function returned unexpected type "
                f"{type(result).__name__}"
            ),
        }

    details["artifact_status"] = "source"
    return details


def _preview_from_value(name: str, value: Any, *, rows: int = 8) -> str | None:
    """Generate a text preview from an in-memory value."""
    try:
        import polars as pl

        if isinstance(value, pl.DataFrame):
            shape = f"{value.height} rows x {value.width} cols"
            cols = ", ".join(value.columns)
            head = str(value.head(rows))
            return f"[DataFrame] {name}\n  shape: {shape}\n  columns: {cols}\n\n{head}"
    except Exception:
        pass

    try:
        import pandas as pd

        if isinstance(value, pd.DataFrame):
            shape = f"{value.shape[0]} rows x {value.shape[1]} cols"
            cols = ", ".join(str(c) for c in value.columns)
            head = str(value.head(rows))
            return f"[DataFrame] {name}\n  shape: {shape}\n  columns: {cols}\n\n{head}"
    except Exception:
        pass

    try:
        import duckdb

        if isinstance(value, duckdb.DuckDBPyRelation):
            cols = ", ".join(value.columns)
            head = str(value.limit(rows))
            return f"[DuckDB Relation] {name}\n  columns: {cols}\n\n{head}"
    except Exception:
        pass

    try:
        from pyspark.sql import DataFrame as SparkDataFrame

        if isinstance(value, SparkDataFrame):
            cols = ", ".join(value.columns)
            head = value.limit(rows).toPandas().to_string(index=False)
            return f"[Spark DataFrame] {name}\n  columns: {cols}\n\n{head}"
    except Exception:
        pass

    r = repr(value)
    type_name = type(value).__name__
    return f"[{type_name}] {name}\n\n{_trim_text(r, limit=1000)}"


def _preview_text(name: str, store: Any, *, rows: int = 8, bytes_limit: int = 500) -> str | None:
    """Generate a text preview of a cached artifact, similar to Freshet.peek()."""
    latest = store.latest_for_function(name)
    if latest is None:
        return None

    # For non-local backends (e.g. DuckDB, Databricks), load via the store.
    path = latest.artifact_path
    if path is None:
        if latest.serializer_key in {"duckdb_table", "databricks_table"}:
            try:
                from freshet.store import CacheEntry

                entry = CacheEntry(
                    backend_key=latest.backend_key,
                    artifact_ref=latest.artifact_ref,
                    serializer_key=latest.serializer_key,
                    extra_json=latest.extra_json,
                )
                value = store.load(entry)
                return _preview_from_value(name, value, rows=rows)
            except Exception as exc:
                return f"[Error previewing {name}] {type(exc).__name__}: {exc}"
        return None

    if not path.exists():
        return None

    try:
        if latest.serializer_key in {"polars_parquet", "pandas_parquet"}:
            import polars as pl

            df = pl.read_parquet(path)
            shape = f"{df.height} rows x {df.width} cols"
            cols = ", ".join(df.columns)
            head = str(df.head(rows))
            return f"[DataFrame] {name}\n  shape: {shape}\n  columns: {cols}\n\n{head}"

        if latest.serializer_key == "file":
            size = path.stat().st_size
            header = f"[File] {name}\n  path: {path}\n  size: {size} bytes"
            if size > 0:
                raw = path.read_bytes()[:bytes_limit]
                try:
                    preview = raw.decode("utf-8")
                except UnicodeDecodeError:
                    preview = repr(raw)
                header += f"\n\n{preview}"
                if size > bytes_limit:
                    header += "\n..."
            return header

        if latest.serializer_key == "directory":
            entries = sorted(path.iterdir()) if path.is_dir() else []
            header = f"[Directory] {name}\n  path: {path}\n  entries: {len(entries)}"
            for entry in entries[:rows]:
                header += f"\n    {entry.name}"
            if len(entries) > rows:
                header += f"\n    ... ({len(entries) - rows} more)"
            return header

        if latest.serializer_key == "pickle":
            if not _unsafe_pickle_inspection_enabled():
                return (
                    f"[Pickle preview disabled] {name}\n"
                    "  Set FRESHET_UNSAFE_PICKLE_INSPECT=1 to enable."
                )
            size = path.stat().st_size
            if size > 25_000_000:
                return f"[Large artifact] {name}\n  size: {size} bytes\n  (too large to preview)"
            with open(path, "rb") as f:
                value = pickle.load(f)  # noqa: S301

            try:
                import polars as pl

                if isinstance(value, pl.DataFrame):
                    shape = f"{value.height} rows x {value.width} cols"
                    cols = ", ".join(value.columns)
                    head = str(value.head(rows))
                    return f"[DataFrame] {name}\n  shape: {shape}\n  columns: {cols}\n\n{head}"
            except Exception:
                pass

            if isinstance(value, dict):
                r = repr(value)
                return f"[dict] {name}  ({len(value)} items)\n\n{_trim_text(r, limit=1000)}"
            if isinstance(value, (list, tuple)):
                r = repr(value)
                return f"[{type(value).__name__}] {name}  ({len(value)} items)\n\n{_trim_text(r, limit=1000)}"

            r = repr(value)
            type_name = type(value).__name__
            return f"[{type_name}] {name}\n\n{_trim_text(r, limit=1000)}"

    except Exception as exc:
        return f"[Error previewing {name}] {type(exc).__name__}: {exc}"

    return None


def _source_preview_text(
    info: Any,
    *,
    rows: int = 8,
    bytes_limit: int = 500,
) -> str | None:
    """Generate a preview for a @source node by invoking its wrapper."""
    wrapper = info.wrapper
    if wrapper is None:
        return None
    try:
        result = wrapper()
    except Exception:
        return None

    name = info.name

    if isinstance(result, File):
        path = result.path
        if not path.exists():
            return f"[File] {name}\n  path: {path}\n  (file does not exist)"
        size = path.stat().st_size
        ext = path.suffix.lower()

        if ext == ".parquet":
            try:
                import polars as pl

                df = pl.read_parquet(path)
                shape = f"{df.height} rows x {df.width} cols"
                cols = ", ".join(df.columns)
                head = str(df.head(rows))
                return f"[DataFrame] {name}\n  shape: {shape}\n  columns: {cols}\n\n{head}"
            except Exception:
                pass

        header = f"[File] {name}\n  path: {path}\n  size: {size} bytes"
        if size > 0:
            raw = path.read_bytes()[:bytes_limit]
            try:
                preview = raw.decode("utf-8")
            except UnicodeDecodeError:
                preview = repr(raw)
            header += f"\n\n{preview}"
            if size > bytes_limit:
                header += "\n..."
        return header

    if isinstance(result, Directory):
        path = result.path
        entries = sorted(path.iterdir()) if path.exists() and path.is_dir() else []
        header = f"[Directory] {name}\n  path: {path}\n  entries: {len(entries)}"
        for entry in entries[:rows]:
            header += f"\n    {entry.name}"
        if len(entries) > rows:
            header += f"\n    ... ({len(entries) - rows} more)"
        return header

    return None


def _node_details(name: str, info: Any, store: Any) -> dict[str, Any]:
    details = {
        "name": name,
        "node_kind": "source" if info.is_base else "flow",
        "inputs": list(info.inputs),
        "return_annotation": _format_return_annotation(info.fn),
    }

    doc = (info.fn.__doc__ or "").strip()
    if doc:
        details["docstring"] = _trim_text(doc, limit=600)
    source = _function_source(info.fn)
    if source:
        details["source_code"] = source

    cached = _cached_artifact_details(name, store)
    details.update(cached)

    if info.is_base and details.get("artifact_status") == "not_cached":
        details.update(_source_artifact_details(info))

    preview = _preview_text(name, store)
    if preview:
        details["preview"] = preview
    elif info.is_base and "preview" not in details:
        # Source nodes aren't cached, so generate a preview directly.
        source_preview = _source_preview_text(info)
        if source_preview:
            details["preview"] = source_preview

    return details


def _compact_type_label(text: str | None) -> str:
    if not text:
        return "unknown"
    compact = text.replace("typing.", "")
    compact = compact.replace("<class '", "").replace("'>", "")
    compact = compact.replace("__main__.", "")
    return _trim_text(compact, limit=28)


def _node_type_label(info: Any, details: dict[str, Any]) -> str:
    artifact_type = details.get("artifact_type")
    if isinstance(artifact_type, str) and artifact_type:
        if artifact_type == "file":
            extension = details.get("extension")
            if isinstance(extension, str) and extension:
                return extension.lower()
        return _compact_type_label(artifact_type)

    return_annotation = details.get("return_annotation")
    if isinstance(return_annotation, str) and return_annotation:
        return _compact_type_label(return_annotation)

    return "source" if info.is_base else "flow"


def _build_graph_data(
    registry: Any,
    store: Any,
    *,
    elapsed: dict[str, float] | None = None,
):
    """Convert registry artifacts and edges into plain-dict lists for the widget."""
    elapsed = elapsed or {}
    artifacts = registry.artifacts()
    nodes = []
    for name, info in artifacts.items():
        details = _node_details(name, info, store)
        if name in elapsed:
            details["last_elapsed_seconds"] = round(elapsed[name], 4)
        nodes.append(
            {
                "id": name,
                "type": "source" if info.is_base else "flow",
                "data": {
                    "label": name,
                    "nodeType": "source" if info.is_base else "flow",
                    "typeLabel": _node_type_label(info, details),
                    "inputs": list(info.inputs),
                    "docstring": (info.fn.__doc__ or "").strip(),
                    "details": details,
                },
            }
        )

    edges = []
    for src, tgt in registry.edges():
        edges.append({"id": f"{src}->{tgt}", "source": src, "target": tgt})

    return nodes, edges


# Lazily-defined widget class so we only import anywidget when needed.
_DagWidgetClass = None


def _get_widget_class():
    global _DagWidgetClass
    if _DagWidgetClass is not None:
        return _DagWidgetClass

    _check_anywidget()

    import anywidget
    import traitlets

    class _Inner(anywidget.AnyWidget):
        _esm = _STATIC / "dag.mjs"
        _css = _STATIC / "js.css"
        graph_nodes = traitlets.List(traitlets.Dict(), default_value=[]).tag(sync=True)
        graph_edges = traitlets.List(traitlets.Dict(), default_value=[]).tag(sync=True)
        node_statuses = traitlets.Dict(default_value={}).tag(sync=True)
        chart_height = traitlets.Int(500).tag(sync=True)

    _DagWidgetClass = _Inner
    return _DagWidgetClass


class DagWidget:
    """Thin wrapper that lazily resolves the real anywidget subclass."""

    def __new__(cls, *, nodes, edges, height=500, node_statuses=None):
        _check_anywidget()
        klass = _get_widget_class()
        return klass(
            graph_nodes=nodes,
            graph_edges=edges,
            node_statuses=node_statuses or {},
            chart_height=height,
        )
