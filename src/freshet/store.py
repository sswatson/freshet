from __future__ import annotations

import shutil
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import NamedTuple

from freshet.serializers import get_serializer_registry


class CacheEntry(NamedTuple):
    artifact_path: Path
    serializer_key: str


class CacheEntryInfo(NamedTuple):
    artifact_path: Path
    serializer_key: str
    created_at: str


class CacheStore:
    def __init__(self, cache_dir: Path) -> None:
        self._cache_dir = cache_dir
        self._cache_dir.mkdir(parents=True, exist_ok=True)
        self._db_path = self._cache_dir / "freshet.db"
        self._conn = sqlite3.connect(str(self._db_path))
        self._conn.execute("PRAGMA journal_mode=WAL")
        self._create_table()

    def _create_table(self) -> None:
        self._conn.execute("""
            CREATE TABLE IF NOT EXISTS cache_entries (
                function_name   TEXT NOT NULL,
                code_hash       TEXT NOT NULL,
                args_hash       TEXT NOT NULL,
                artifact_path   TEXT NOT NULL,
                serializer_key  TEXT NOT NULL,
                created_at      TEXT NOT NULL,
                PRIMARY KEY (function_name, code_hash, args_hash)
            )
        """)
        self._conn.commit()

    def lookup(self, function_name: str, code_hash: str, args_hash: str) -> CacheEntry | None:
        row = self._conn.execute(
            "SELECT artifact_path, serializer_key FROM cache_entries "
            "WHERE function_name = ? AND code_hash = ? AND args_hash = ?",
            (function_name, code_hash, args_hash),
        ).fetchone()
        if row is None:
            return None
        artifact_path = self._cache_dir / row[0]
        if not artifact_path.exists():
            # Artifact was deleted externally — clean up DB
            self._conn.execute(
                "DELETE FROM cache_entries "
                "WHERE function_name = ? AND code_hash = ? AND args_hash = ?",
                (function_name, code_hash, args_hash),
            )
            self._conn.commit()
            return None
        return CacheEntry(artifact_path=artifact_path, serializer_key=row[1])

    def latest_for_function(self, function_name: str) -> CacheEntryInfo | None:
        row = self._conn.execute(
            "SELECT artifact_path, serializer_key, created_at "
            "FROM cache_entries WHERE function_name = ? "
            "ORDER BY created_at DESC LIMIT 1",
            (function_name,),
        ).fetchone()
        if row is None:
            return None
        artifact_path = self._cache_dir / row[0]
        if not artifact_path.exists():
            self._conn.execute(
                "DELETE FROM cache_entries WHERE function_name = ? AND artifact_path = ?",
                (function_name, row[0]),
            )
            self._conn.commit()
            return self.latest_for_function(function_name)
        return CacheEntryInfo(
            artifact_path=artifact_path,
            serializer_key=row[1],
            created_at=row[2],
        )

    def entry_count(self, function_name: str) -> int:
        row = self._conn.execute(
            "SELECT COUNT(*) FROM cache_entries WHERE function_name = ?",
            (function_name,),
        ).fetchone()
        if row is None:
            return 0
        return int(row[0])

    def save(self, function_name: str, code_hash: str, args_hash: str, value: object) -> None:
        registry = get_serializer_registry()
        serializer = registry.find_for_value(value)

        rel_path = f"{function_name}/{code_hash[:12]}_{args_hash[:12]}.{serializer.extension}"
        artifact_path = self._cache_dir / rel_path
        artifact_path.parent.mkdir(parents=True, exist_ok=True)
        serializer.save(value, artifact_path)

        self._conn.execute(
            "INSERT OR REPLACE INTO cache_entries "
            "(function_name, code_hash, args_hash, artifact_path, serializer_key, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?)",
            (
                function_name,
                code_hash,
                args_hash,
                rel_path,
                serializer.key,
                datetime.now(timezone.utc).isoformat(),
            ),
        )
        self._conn.commit()

    def allocate_path(
        self, function_name: str, code_hash: str, args_hash: str, extension: str | None
    ) -> tuple[Path, str]:
        rel_path = f"{function_name}/{code_hash[:12]}_{args_hash[:12]}{extension}"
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
        self._conn.execute(
            "INSERT OR REPLACE INTO cache_entries "
            "(function_name, code_hash, args_hash, artifact_path, serializer_key, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?)",
            (
                function_name,
                code_hash,
                args_hash,
                rel_path,
                serializer_key,
                datetime.now(timezone.utc).isoformat(),
            ),
        )
        self._conn.commit()

    def _delete_artifact(self, artifact: Path) -> None:
        if not artifact.exists():
            return
        if artifact.is_dir():
            shutil.rmtree(artifact)
        else:
            artifact.unlink()

    def invalidate(self, function_name: str) -> None:
        rows = self._conn.execute(
            "SELECT artifact_path FROM cache_entries WHERE function_name = ?",
            (function_name,),
        ).fetchall()
        for (rel_path,) in rows:
            artifact = self._cache_dir / rel_path
            self._delete_artifact(artifact)
            # Clean up empty parent dirs
            parent = artifact.parent
            if parent.exists() and not any(parent.iterdir()):
                parent.rmdir()
        self._conn.execute(
            "DELETE FROM cache_entries WHERE function_name = ?",
            (function_name,),
        )
        self._conn.commit()

    def clear(self) -> None:
        rows = self._conn.execute("SELECT artifact_path FROM cache_entries").fetchall()
        for (rel_path,) in rows:
            artifact = self._cache_dir / rel_path
            self._delete_artifact(artifact)
            parent = artifact.parent
            if parent.exists() and not any(parent.iterdir()):
                parent.rmdir()
        self._conn.execute("DELETE FROM cache_entries")
        self._conn.commit()

    def close(self) -> None:
        self._conn.close()
