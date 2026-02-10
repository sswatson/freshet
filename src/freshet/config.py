from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path


@dataclass
class Config:
    cache_dir: Path = field(default_factory=lambda: Path.cwd() / ".freshet")


_config = Config()


def get_config() -> Config:
    return _config


def configure(*, cache_dir: Path | str | None = None) -> None:
    global _config
    if cache_dir is not None:
        _config.cache_dir = Path(cache_dir)
