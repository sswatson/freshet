from __future__ import annotations

from pathlib import Path
from typing import Any, Protocol, runtime_checkable


@runtime_checkable
class Serializer(Protocol):
    @property
    def key(self) -> str: ...

    @property
    def extension(self) -> str: ...

    def can_handle(self, value: Any) -> bool: ...

    def save(self, value: Any, path: Path) -> None: ...

    def load(self, path: Path) -> Any: ...


class PolarsParquetSerializer:
    @property
    def key(self) -> str:
        return "polars_parquet"

    @property
    def extension(self) -> str:
        return "parquet"

    def can_handle(self, value: Any) -> bool:
        try:
            import polars as pl
        except ImportError:
            return False
        return isinstance(value, pl.DataFrame)

    def save(self, value: Any, path: Path) -> None:
        value.write_parquet(path)

    def load(self, path: Path) -> Any:
        import polars as pl

        return pl.read_parquet(path)


class PickleSerializer:
    @property
    def key(self) -> str:
        return "pickle"

    @property
    def extension(self) -> str:
        return "pkl"

    def can_handle(self, value: Any) -> bool:
        return True

    def save(self, value: Any, path: Path) -> None:
        import pickle

        with open(path, "wb") as f:
            pickle.dump(value, f, protocol=pickle.HIGHEST_PROTOCOL)

    def load(self, path: Path) -> Any:
        import pickle

        with open(path, "rb") as f:
            return pickle.load(f)  # noqa: S301


class SerializerRegistry:
    def __init__(self) -> None:
        self._serializers: list[Serializer] = [
            PolarsParquetSerializer(),
            PickleSerializer(),
        ]

    def find_for_value(self, value: Any) -> Serializer:
        for s in self._serializers:
            if s.can_handle(value):
                return s
        raise RuntimeError(f"No serializer found for {type(value)}")  # pragma: no cover

    def find_by_key(self, key: str) -> Serializer:
        for s in self._serializers:
            if s.key == key:
                return s
        raise KeyError(f"No serializer with key {key!r}")

    def register(self, serializer: Serializer) -> None:
        # Insert before the pickle fallback (always last)
        self._serializers.insert(len(self._serializers) - 1, serializer)


_global_serializer_registry = SerializerRegistry()


def get_serializer_registry() -> SerializerRegistry:
    return _global_serializer_registry


def register_serializer(serializer: Serializer) -> None:
    _global_serializer_registry.register(serializer)
