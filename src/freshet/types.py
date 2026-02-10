from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class File:
    _path: str | os.PathLike[str]

    @property
    def path(self) -> Path:
        return Path(self._path)

    def exists(self) -> bool:
        return self.path.exists()

    def __fspath__(self) -> str:
        return str(self.path)


@dataclass(frozen=True)
class Directory:
    _path: str | os.PathLike[str]

    @property
    def path(self) -> Path:
        return Path(self._path)

    def exists(self) -> bool:
        return self.path.exists()

    def __fspath__(self) -> str:
        return str(self.path)
