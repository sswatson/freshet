from __future__ import annotations

import sqlite3
import threading
from pathlib import Path
from typing import NamedTuple

from freshet.backends import (
    ArtifactBackend,
    ArtifactBackendRegistry,
    CacheKey,
    LocalFilesystemBackend,
    PandasArtifactBackend,
    PolarsArtifactBackend,
    StoredArtifact,
    utcnow_iso,
)


class CacheEntry(NamedTuple):
    backend_key: str
    artifact_ref: str
    serializer_key: str
    extra_json: str | None


class CacheEntryInfo(NamedTuple):
    backend_key: str
    artifact_ref: str
    serializer_key: str
    created_at: str
    extra_json: str | None
    artifact_path: Path | None


class CacheStore:
    def __init__(
        self,
        cache_dir: Path,
        *,
        backends: list[ArtifactBackend] | tuple[ArtifactBackend, ...] | None = None,
    ) -> None:
        self._cache_dir = cache_dir
        self._cache_dir.mkdir(parents=True, exist_ok=True)
        self._db_path = self._cache_dir / "freshet.db"
        self._conn = sqlite3.connect(str(self._db_path), check_same_thread=False)
        self._conn.execute("PRAGMA journal_mode=WAL")
        self._lock = threading.Lock()

        configured = list(backends) if backends is not None else []
        if not configured:
            configured = [
                PolarsArtifactBackend(cache_dir),
                PandasArtifactBackend(cache_dir),
                LocalFilesystemBackend(cache_dir),
            ]
        elif not any(b.key == LocalFilesystemBackend.key for b in configured):
            configured.append(LocalFilesystemBackend(cache_dir))

        self._backend_registry = ArtifactBackendRegistry(configured)
        self._create_table()
        self._migrate_table_if_needed()

    @property
    def cache_dir(self) -> Path:
        return self._cache_dir

    @property
    def backend_keys(self) -> list[str]:
        return self._backend_registry.keys()

    def _create_table(self) -> None:
        self._conn.execute(
            """
            CREATE TABLE IF NOT EXISTS cache_entries (
                function_name   TEXT NOT NULL,
                code_hash       TEXT NOT NULL,
                args_hash       TEXT NOT NULL,
                backend_key     TEXT NOT NULL,
                artifact_ref    TEXT NOT NULL,
                artifact_path   TEXT NOT NULL,
                serializer_key  TEXT NOT NULL,
                extra_json      TEXT,
                created_at      TEXT NOT NULL,
                PRIMARY KEY (function_name, code_hash, args_hash)
            )
            """
        )
        self._conn.commit()

    def _migrate_table_if_needed(self) -> None:
        columns = {
            row[1]
            for row in self._conn.execute("PRAGMA table_info(cache_entries)").fetchall()
        }
        changed = False
        if "backend_key" not in columns:
            self._conn.execute(
                "ALTER TABLE cache_entries ADD COLUMN backend_key TEXT NOT NULL DEFAULT 'local_fs'"
            )
            changed = True
        if "artifact_ref" not in columns:
            self._conn.execute(
                "ALTER TABLE cache_entries ADD COLUMN artifact_ref TEXT"
            )
            self._conn.execute(
                "UPDATE cache_entries SET artifact_ref = artifact_path WHERE artifact_ref IS NULL"
            )
            changed = True
        if "extra_json" not in columns:
            self._conn.execute(
                "ALTER TABLE cache_entries ADD COLUMN extra_json TEXT"
            )
            changed = True
        if changed:
            self._conn.commit()

    def _as_stored_artifact(
        self,
        row: tuple[str, str, str, str, str | None],
    ) -> StoredArtifact:
        backend_key, artifact_ref, serializer_key, created_at, extra_json = row
        return StoredArtifact(
            backend_key=backend_key,
            artifact_ref=artifact_ref,
            serializer_key=serializer_key,
            created_at=created_at,
            extra=self._decode_extra(extra_json),
        )

    @staticmethod
    def _decode_extra(extra_json: str | None) -> dict[str, object] | None:
        if extra_json is None:
            return None
        import json

        try:
            decoded = json.loads(extra_json)
        except Exception:
            return None
        return decoded if isinstance(decoded, dict) else None

    @staticmethod
    def _encode_extra(extra: dict[str, object] | None) -> str | None:
        if extra is None:
            return None
        import json

        return json.dumps(extra, sort_keys=True)

    def _artifact_path_if_local(self, backend_key: str, artifact_ref: str) -> Path | None:
        if backend_key not in {
            "local_fs",
            "polars_local",
            "pandas_local",
        }:
            return None
        return self._cache_dir / artifact_ref

    def _backend_exists(self, artifact: StoredArtifact) -> bool:
        try:
            backend = self._backend_registry.get(artifact.backend_key)
        except KeyError:
            return False
        return backend.exists(artifact)

    def lookup(self, function_name: str, code_hash: str, args_hash: str) -> CacheEntry | None:
        with self._lock:
            row = self._conn.execute(
                "SELECT backend_key, artifact_ref, serializer_key, created_at, extra_json "
                "FROM cache_entries WHERE function_name = ? AND code_hash = ? AND args_hash = ?",
                (function_name, code_hash, args_hash),
            ).fetchone()
            if row is None:
                return None

            artifact = self._as_stored_artifact(row)
            if not self._backend_exists(artifact):
                self._conn.execute(
                    "DELETE FROM cache_entries WHERE function_name = ? AND code_hash = ? AND args_hash = ?",
                    (function_name, code_hash, args_hash),
                )
                self._conn.commit()
                return None

            return CacheEntry(
                backend_key=artifact.backend_key,
                artifact_ref=artifact.artifact_ref,
                serializer_key=artifact.serializer_key,
                extra_json=row[4],
            )

    def load(self, entry: CacheEntry) -> object:
        backend = self._backend_registry.get(entry.backend_key)
        artifact = StoredArtifact(
            backend_key=entry.backend_key,
            artifact_ref=entry.artifact_ref,
            serializer_key=entry.serializer_key,
            created_at="",
            extra=self._decode_extra(entry.extra_json),
        )
        return backend.get(artifact)

    def latest_for_function(self, function_name: str) -> CacheEntryInfo | None:
        with self._lock:
            return self._latest_for_function_locked(function_name)

    def _latest_for_function_locked(self, function_name: str) -> CacheEntryInfo | None:
        row = self._conn.execute(
            "SELECT backend_key, artifact_ref, serializer_key, created_at, extra_json "
            "FROM cache_entries WHERE function_name = ? "
            "ORDER BY created_at DESC LIMIT 1",
            (function_name,),
        ).fetchone()
        if row is None:
            return None

        artifact = self._as_stored_artifact(row)
        if not self._backend_exists(artifact):
            self._conn.execute(
                "DELETE FROM cache_entries WHERE function_name = ? AND artifact_ref = ?",
                (function_name, artifact.artifact_ref),
            )
            self._conn.commit()
            return self._latest_for_function_locked(function_name)

        return CacheEntryInfo(
            backend_key=artifact.backend_key,
            artifact_ref=artifact.artifact_ref,
            serializer_key=artifact.serializer_key,
            created_at=artifact.created_at,
            extra_json=row[4],
            artifact_path=self._artifact_path_if_local(
                artifact.backend_key,
                artifact.artifact_ref,
            ),
        )

    def entry_count(self, function_name: str) -> int:
        row = self._conn.execute(
            "SELECT COUNT(*) FROM cache_entries WHERE function_name = ?",
            (function_name,),
        ).fetchone()
        if row is None:
            return 0
        return int(row[0])

    def save(
        self,
        function_name: str,
        code_hash: str,
        args_hash: str,
        value: object,
        *,
        backend_key: str | None = None,
    ) -> object:
        """Persist *value* and return the round-tripped object.

        If *backend_key* is given, the named backend is used directly
        (skipping the automatic type-based resolution).  The returned
        object comes from ``backend.get()`` so it is backed by the
        backend's own resources (e.g. a DuckDB connection managed by
        the backend rather than one that may have been closed).
        """
        cache_key = CacheKey(
            function_name=function_name,
            code_hash=code_hash,
            args_hash=args_hash,
        )
        if backend_key is not None:
            backend = self._backend_registry.get(backend_key)
        else:
            backend = self._backend_registry.resolve_for_value(value)
        artifact = backend.put(cache_key, value)
        with self._lock:
            self._write_row(function_name, code_hash, args_hash, artifact)
        return backend.get(artifact)

    def _write_row(
        self,
        function_name: str,
        code_hash: str,
        args_hash: str,
        artifact: StoredArtifact,
    ) -> None:
        self._conn.execute(
            "INSERT OR REPLACE INTO cache_entries "
            "(function_name, code_hash, args_hash, backend_key, artifact_ref, artifact_path, serializer_key, extra_json, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (
                function_name,
                code_hash,
                args_hash,
                artifact.backend_key,
                artifact.artifact_ref,
                artifact.artifact_ref,
                artifact.serializer_key,
                self._encode_extra(artifact.extra),
                artifact.created_at,
            ),
        )
        self._conn.commit()

    def allocate_path(
        self,
        function_name: str,
        code_hash: str,
        args_hash: str,
        extension: str | None,
    ) -> tuple[Path, str]:
        ext = extension or ""
        rel_path = f"{function_name}/{code_hash[:12]}_{args_hash[:12]}{ext}"
        abs_path = self._cache_dir / rel_path
        abs_path.parent.mkdir(parents=True, exist_ok=True)
        return abs_path, rel_path

    def record(
        self,
        function_name: str,
        code_hash: str,
        args_hash: str,
        rel_path: str,
        serializer_key: str,
    ) -> None:
        artifact = StoredArtifact(
            backend_key=LocalFilesystemBackend.key,
            artifact_ref=rel_path,
            serializer_key=serializer_key,
            created_at=utcnow_iso(),
        )
        with self._lock:
            self._write_row(function_name, code_hash, args_hash, artifact)

    def _delete_rows(self, rows: list[tuple[str, str, str, str | None]]) -> None:
        for backend_key, artifact_ref, serializer_key, extra_json in rows:
            artifact = StoredArtifact(
                backend_key=backend_key,
                artifact_ref=artifact_ref,
                serializer_key=serializer_key,
                created_at="",
                extra=self._decode_extra(extra_json),
            )
            try:
                self._backend_registry.get(backend_key).delete(artifact)
            except Exception:
                # Best effort delete; metadata cleanup still proceeds.
                pass

    def invalidate(self, function_name: str) -> None:
        with self._lock:
            rows = self._conn.execute(
                "SELECT backend_key, artifact_ref, serializer_key, extra_json "
                "FROM cache_entries WHERE function_name = ?",
                (function_name,),
            ).fetchall()
            self._delete_rows(rows)
            self._conn.execute(
                "DELETE FROM cache_entries WHERE function_name = ?",
                (function_name,),
            )
            self._conn.commit()

    def clear(self) -> None:
        with self._lock:
            rows = self._conn.execute(
                "SELECT backend_key, artifact_ref, serializer_key, extra_json FROM cache_entries"
            ).fetchall()
            self._delete_rows(rows)
            self._conn.execute("DELETE FROM cache_entries")
            self._conn.commit()

    def close(self) -> None:
        self._conn.close()
