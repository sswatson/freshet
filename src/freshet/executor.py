from __future__ import annotations

from typing import Any

from freshet.freshet import ArtifactRef, Freshet


def tap(
    runtime: Freshet,
    name: ArtifactRef,
    *,
    verbose: bool = False,
    refresh: bool = False,
    full_refresh: bool = False,
) -> Any:
    """Compatibility helper for explicit-runtime execution."""
    return runtime.tap(
        name,
        verbose=verbose,
        refresh=refresh,
        full_refresh=full_refresh,
    )


def tap_all(runtime: Freshet, *, verbose: bool = False) -> dict[str, Any]:
    """Compatibility helper for explicit-runtime execution."""
    return runtime.tap_all(verbose=verbose)


def peek(runtime: Freshet, name: ArtifactRef, *, rows: int = 5, bytes: int = 200) -> str:
    """Compatibility helper for explicit-runtime execution."""
    return runtime.peek(name, rows=rows, bytes=bytes)
