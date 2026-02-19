from __future__ import annotations

import re
import shutil
import uuid
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Protocol, runtime_checkable

from freshet.serializers import SerializerRegistry, get_serializer_registry
from freshet.types import Directory, File


def utcnow_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _safe_identifier(value: str, *, max_len: int = 64) -> str:
    sanitized = re.sub(r"[^0-9A-Za-z_]+", "_", value).strip("_").lower()
    if not sanitized:
        sanitized = "artifact"
    if sanitized[0].isdigit():
        sanitized = f"f_{sanitized}"
    return sanitized[:max_len]


def _cache_rel_path(
    key: "CacheKey",
    extension: str,
) -> str:
    suffix = extension if extension.startswith(".") else f".{extension}"
    return f"{key.function_name}/{key.code_hash[:12]}_{key.args_hash[:12]}{suffix}"


def _quote_ident(identifier: str) -> str:
    escaped = identifier.replace('"', '""')
    return f'"{escaped}"'


@dataclass(frozen=True)
class CacheKey:
    function_name: str
    code_hash: str
    args_hash: str


@dataclass(frozen=True)
class StoredArtifact:
    backend_key: str
    artifact_ref: str
    serializer_key: str
    created_at: str
    extra: dict[str, Any] | None = None


@runtime_checkable
class ArtifactBackend(Protocol):
    key: str

    def supports_value(self, value: Any) -> bool: ...

    def put(self, cache_key: CacheKey, value: Any) -> StoredArtifact: ...

    def get(self, artifact: StoredArtifact) -> Any: ...

    def delete(self, artifact: StoredArtifact) -> None: ...

    def exists(self, artifact: StoredArtifact) -> bool: ...


class ArtifactBackendRegistry:
    def __init__(self, backends: list[ArtifactBackend] | None = None) -> None:
        self._backends: list[ArtifactBackend] = []
        self._by_key: dict[str, ArtifactBackend] = {}
        for backend in backends or []:
            self.register(backend)

    def register(self, backend: ArtifactBackend) -> None:
        if backend.key in self._by_key:
            raise ValueError(f"Duplicate backend key {backend.key!r}")
        self._backends.append(backend)
        self._by_key[backend.key] = backend

    def get(self, key: str) -> ArtifactBackend:
        try:
            return self._by_key[key]
        except KeyError as exc:
            raise KeyError(f"No backend with key {key!r}") from exc

    def resolve_for_value(self, value: Any) -> ArtifactBackend:
        for backend in self._backends:
            if backend.supports_value(value):
                return backend
        raise RuntimeError(f"No artifact backend can persist {type(value)!r}")

    def keys(self) -> list[str]:
        return [backend.key for backend in self._backends]


class LocalFilesystemBackend:
    key = "local_fs"

    def __init__(
        self,
        cache_dir: Path,
        *,
        serializer_registry: SerializerRegistry | None = None,
    ) -> None:
        self._cache_dir = cache_dir
        self._cache_dir.mkdir(parents=True, exist_ok=True)
        self._registry = serializer_registry or get_serializer_registry()

    def supports_value(self, value: Any) -> bool:
        return True

    def _abs_path(self, artifact_ref: str) -> Path:
        return self._cache_dir / artifact_ref

    def put(self, cache_key: CacheKey, value: Any) -> StoredArtifact:
        serializer = self._registry.find_for_value(value)
        rel_path = _cache_rel_path(cache_key, serializer.extension)
        artifact_path = self._abs_path(rel_path)
        artifact_path.parent.mkdir(parents=True, exist_ok=True)
        serializer.save(value, artifact_path)
        return StoredArtifact(
            backend_key=self.key,
            artifact_ref=rel_path,
            serializer_key=serializer.key,
            created_at=utcnow_iso(),
        )

    def get(self, artifact: StoredArtifact) -> Any:
        path = self._abs_path(artifact.artifact_ref)
        if artifact.serializer_key == "file":
            return File(path)
        if artifact.serializer_key == "directory":
            return Directory(path)
        serializer = self._registry.find_by_key(artifact.serializer_key)
        return serializer.load(path)

    def delete(self, artifact: StoredArtifact) -> None:
        path = self._abs_path(artifact.artifact_ref)
        if not path.exists():
            return
        if path.is_dir():
            shutil.rmtree(path)
        else:
            path.unlink()
        parent = path.parent
        if parent.exists() and not any(parent.iterdir()):
            parent.rmdir()

    def exists(self, artifact: StoredArtifact) -> bool:
        return self._abs_path(artifact.artifact_ref).exists()


class PolarsArtifactBackend:
    key = "polars_local"

    def __init__(self, cache_dir: Path) -> None:
        self._cache_dir = cache_dir
        self._cache_dir.mkdir(parents=True, exist_ok=True)

    def _abs_path(self, artifact_ref: str) -> Path:
        return self._cache_dir / artifact_ref

    def supports_value(self, value: Any) -> bool:
        try:
            import polars as pl
        except ImportError:
            return False
        return isinstance(value, pl.DataFrame)

    def put(self, cache_key: CacheKey, value: Any) -> StoredArtifact:
        rel_path = _cache_rel_path(cache_key, "parquet")
        artifact_path = self._abs_path(rel_path)
        artifact_path.parent.mkdir(parents=True, exist_ok=True)
        value.write_parquet(artifact_path)
        return StoredArtifact(
            backend_key=self.key,
            artifact_ref=rel_path,
            serializer_key="polars_parquet",
            created_at=utcnow_iso(),
        )

    def get(self, artifact: StoredArtifact) -> Any:
        import polars as pl

        return pl.read_parquet(self._abs_path(artifact.artifact_ref))

    def delete(self, artifact: StoredArtifact) -> None:
        path = self._abs_path(artifact.artifact_ref)
        if path.exists():
            path.unlink()
            parent = path.parent
            if parent.exists() and not any(parent.iterdir()):
                parent.rmdir()

    def exists(self, artifact: StoredArtifact) -> bool:
        return self._abs_path(artifact.artifact_ref).exists()


class PandasArtifactBackend:
    key = "pandas_local"

    def __init__(self, cache_dir: Path) -> None:
        self._cache_dir = cache_dir
        self._cache_dir.mkdir(parents=True, exist_ok=True)

    def _abs_path(self, artifact_ref: str) -> Path:
        return self._cache_dir / artifact_ref

    def supports_value(self, value: Any) -> bool:
        try:
            import pandas as pd
        except ImportError:
            return False
        return isinstance(value, pd.DataFrame)

    def put(self, cache_key: CacheKey, value: Any) -> StoredArtifact:
        rel_path = _cache_rel_path(cache_key, "parquet")
        artifact_path = self._abs_path(rel_path)
        artifact_path.parent.mkdir(parents=True, exist_ok=True)
        value.to_parquet(artifact_path, index=False)
        return StoredArtifact(
            backend_key=self.key,
            artifact_ref=rel_path,
            serializer_key="pandas_parquet",
            created_at=utcnow_iso(),
        )

    def get(self, artifact: StoredArtifact) -> Any:
        import pandas as pd

        return pd.read_parquet(self._abs_path(artifact.artifact_ref))

    def delete(self, artifact: StoredArtifact) -> None:
        path = self._abs_path(artifact.artifact_ref)
        if path.exists():
            path.unlink()
            parent = path.parent
            if parent.exists() and not any(parent.iterdir()):
                parent.rmdir()

    def exists(self, artifact: StoredArtifact) -> bool:
        return self._abs_path(artifact.artifact_ref).exists()


class DuckDBArtifactBackend:
    key = "duckdb_table"

    def __init__(
        self,
        *,
        database: str | Path,
        schema: str = "freshet_cache",
        table_prefix: str = "fr",
        accept_pandas: bool = True,
        accept_polars: bool = True,
    ) -> None:
        self._database = str(database)
        self._schema = _safe_identifier(schema)
        self._table_prefix = _safe_identifier(table_prefix, max_len=24)
        self._accept_pandas = accept_pandas
        self._accept_polars = accept_polars
        self._read_conn: Any | None = None

    def _connect(self) -> Any:
        import duckdb

        conn = duckdb.connect(self._database)
        conn.execute(f"CREATE SCHEMA IF NOT EXISTS {_quote_ident(self._schema)}")
        return conn

    def _read_connection(self) -> Any:
        """Return a long-lived connection for read queries.

        Relations returned by ``get()`` hold a reference to the
        connection that created them.  If that connection is closed or
        garbage-collected the relation becomes unusable.  Keeping a
        single persistent read connection ensures relations remain valid
        for the lifetime of this backend instance.
        """
        if self._read_conn is None:
            self._read_conn = self._connect()
        return self._read_conn

    def _table_name(self, cache_key: CacheKey) -> str:
        fn = _safe_identifier(cache_key.function_name, max_len=24)
        return (
            f"{self._table_prefix}_{fn}_{cache_key.code_hash[:8]}_{cache_key.args_hash[:8]}"
        )[:63]

    def _fq_name(self, table_name: str) -> str:
        return f"{self._schema}.{table_name}"

    @staticmethod
    def _parse_ref(artifact_ref: str) -> tuple[str, str]:
        if "." not in artifact_ref:
            raise ValueError(f"Invalid DuckDB artifact_ref {artifact_ref!r}")
        schema, table = artifact_ref.split(".", 1)
        return schema, table

    def supports_value(self, value: Any) -> bool:
        try:
            import duckdb
        except ImportError:
            return False

        if isinstance(value, duckdb.DuckDBPyRelation):
            return True

        if self._accept_pandas:
            try:
                import pandas as pd
            except ImportError:
                pass
            else:
                if isinstance(value, pd.DataFrame):
                    return True

        if self._accept_polars:
            try:
                import polars as pl
            except ImportError:
                pass
            else:
                if isinstance(value, pl.DataFrame):
                    return True

        return False

    def put(self, cache_key: CacheKey, value: Any) -> StoredArtifact:
        table_name = self._table_name(cache_key)
        artifact_ref = self._fq_name(table_name)
        schema, table = self._parse_ref(artifact_ref)
        quoted = f"{_quote_ident(schema)}.{_quote_ident(table)}"

        value_format = "relation"
        register_value = value

        try:
            import duckdb
        except ImportError as exc:  # pragma: no cover - guarded by supports_value
            raise RuntimeError("duckdb is required for DuckDBArtifactBackend") from exc

        if isinstance(value, duckdb.DuckDBPyRelation):
            register_value = value.arrow()
            value_format = "relation"
        else:
            try:
                import pandas as pd
            except ImportError:
                pd = None  # type: ignore[assignment]
            if pd is not None and isinstance(value, pd.DataFrame):
                value_format = "pandas"
            else:
                value_format = "polars"

        conn = self._connect()
        temp_view = f"_freshet_tmp_{uuid.uuid4().hex}"
        try:
            conn.register(temp_view, register_value)
            conn.execute(f"CREATE OR REPLACE TABLE {quoted} AS SELECT * FROM {_quote_ident(temp_view)}")
            conn.unregister(temp_view)
        finally:
            conn.close()

        return StoredArtifact(
            backend_key=self.key,
            artifact_ref=artifact_ref,
            serializer_key="duckdb_table",
            created_at=utcnow_iso(),
            extra={"value_format": value_format, "database": self._database},
        )

    def get(self, artifact: StoredArtifact) -> Any:
        schema, table = self._parse_ref(artifact.artifact_ref)
        quoted = f"{_quote_ident(schema)}.{_quote_ident(table)}"

        value_format = (artifact.extra or {}).get("value_format")
        if value_format in ("pandas", "polars"):
            # Materializing types don't need a long-lived connection.
            conn = self._connect()
            try:
                relation = conn.sql(f"SELECT * FROM {quoted}")
                if value_format == "pandas":
                    return relation.df()
                return relation.pl()
            finally:
                conn.close()

        # Relation mode — use the persistent read connection so the
        # returned DuckDBPyRelation stays usable.
        conn = self._read_connection()
        return conn.sql(f"SELECT * FROM {quoted}")

    def delete(self, artifact: StoredArtifact) -> None:
        schema, table = self._parse_ref(artifact.artifact_ref)
        quoted = f"{_quote_ident(schema)}.{_quote_ident(table)}"
        conn = self._connect()
        try:
            conn.execute(f"DROP TABLE IF EXISTS {quoted}")
        finally:
            conn.close()

    def exists(self, artifact: StoredArtifact) -> bool:
        schema, table = self._parse_ref(artifact.artifact_ref)
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT 1 FROM information_schema.tables "
                "WHERE table_schema = ? AND table_name = ? LIMIT 1",
                (schema, table),
            ).fetchone()
            return row is not None
        finally:
            conn.close()


class DatabricksArtifactBackend:
    key = "databricks_table"

    def __init__(
        self,
        *,
        catalog: str,
        schema: str,
        table_prefix: str = "fr",
        spark: Any | None = None,
    ) -> None:
        self._catalog = catalog
        self._schema = schema
        self._table_prefix = _safe_identifier(table_prefix, max_len=24)
        self._spark = spark

    def _spark_session(self) -> Any:
        if self._spark is not None:
            return self._spark
        try:
            from databricks.connect import DatabricksSession
        except ImportError as exc:
            raise RuntimeError(
                "DatabricksArtifactBackend requires databricks-connect."
            ) from exc
        self._spark = DatabricksSession.builder.getOrCreate()
        return self._spark

    def _table_name(self, cache_key: CacheKey) -> str:
        fn = _safe_identifier(cache_key.function_name, max_len=24)
        return (
            f"{self._table_prefix}_{fn}_{cache_key.code_hash[:8]}_{cache_key.args_hash[:8]}"
        )[:63]

    def _artifact_ref(self, table_name: str) -> str:
        return f"{self._catalog}.{self._schema}.{table_name}"

    def _quoted_artifact_ref(self, artifact_ref: str) -> str:
        parts = artifact_ref.split(".")
        if len(parts) != 3:
            raise ValueError(f"Invalid Databricks table ref {artifact_ref!r}")
        return ".".join(f"`{part}`" for part in parts)

    def supports_value(self, value: Any) -> bool:
        try:
            from pyspark.sql import DataFrame as SparkDataFrame
        except Exception:
            SparkDataFrame = ()  # type: ignore[assignment]
        if SparkDataFrame and isinstance(value, SparkDataFrame):
            return True

        try:
            import pandas as pd
        except ImportError:
            pd = None  # type: ignore[assignment]
        if pd is not None and isinstance(value, pd.DataFrame):
            return True

        try:
            import polars as pl
        except ImportError:
            pl = None  # type: ignore[assignment]
        if pl is not None and isinstance(value, pl.DataFrame):
            return True

        return False

    def put(self, cache_key: CacheKey, value: Any) -> StoredArtifact:
        spark = self._spark_session()
        table_name = self._table_name(cache_key)
        artifact_ref = self._artifact_ref(table_name)
        quoted_ref = self._quoted_artifact_ref(artifact_ref)
        spark.sql(f"CREATE SCHEMA IF NOT EXISTS `{self._catalog}`.`{self._schema}`")

        value_format = "spark"
        spark_df = value
        try:
            from pyspark.sql import DataFrame as SparkDataFrame
        except Exception:
            SparkDataFrame = ()  # type: ignore[assignment]

        if not (SparkDataFrame and isinstance(value, SparkDataFrame)):
            try:
                import pandas as pd
            except ImportError:
                pd = None  # type: ignore[assignment]
            if pd is not None and isinstance(value, pd.DataFrame):
                spark_df = spark.createDataFrame(value)
                value_format = "pandas"
            else:
                try:
                    import polars as pl
                except ImportError as exc:
                    raise RuntimeError(
                        "DatabricksArtifactBackend expected a Spark, pandas, or polars DataFrame."
                    ) from exc
                if isinstance(value, pl.DataFrame):
                    spark_df = spark.createDataFrame(value.to_pandas())
                    value_format = "polars"
                else:
                    raise TypeError(
                        "DatabricksArtifactBackend can only store Spark, pandas, or polars DataFrames."
                    )

        spark_df.write.mode("overwrite").saveAsTable(quoted_ref)
        return StoredArtifact(
            backend_key=self.key,
            artifact_ref=artifact_ref,
            serializer_key="databricks_table",
            created_at=utcnow_iso(),
            extra={"value_format": value_format},
        )

    def get(self, artifact: StoredArtifact) -> Any:
        spark = self._spark_session()
        df = spark.table(artifact.artifact_ref)
        value_format = (artifact.extra or {}).get("value_format")
        if value_format == "pandas":
            return df.toPandas()
        if value_format == "polars":
            import polars as pl

            return pl.from_pandas(df.toPandas())
        return df

    def delete(self, artifact: StoredArtifact) -> None:
        spark = self._spark_session()
        spark.sql(f"DROP TABLE IF EXISTS {self._quoted_artifact_ref(artifact.artifact_ref)}")

    def exists(self, artifact: StoredArtifact) -> bool:
        spark = self._spark_session()
        return bool(spark.catalog.tableExists(artifact.artifact_ref))
