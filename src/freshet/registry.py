from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Callable


@dataclass(frozen=True)
class ArtifactInfo:
    name: str
    inputs: list[str]
    fn: Callable[..., Any]
    is_base: bool = False
    wrapper: Callable[..., Any] | None = None


class Registry:
    def __init__(self) -> None:
        self._artifacts: dict[str, ArtifactInfo] = {}

    def register(self, info: ArtifactInfo) -> None:
        # Silently overwrite — needed for Marimo cell re-execution
        self._artifacts[info.name] = info

    def artifacts(self) -> dict[str, ArtifactInfo]:
        return dict(self._artifacts)

    def bases(self) -> dict[str, ArtifactInfo]:
        return {k: v for k, v in self._artifacts.items() if v.is_base}

    def edges(self) -> list[tuple[str, str]]:
        result: list[tuple[str, str]] = []
        registered = set(self._artifacts)
        for name, info in self._artifacts.items():
            for inp in info.inputs:
                if inp in registered:
                    result.append((inp, name))
        return result

    def clear(self) -> None:
        self._artifacts.clear()
