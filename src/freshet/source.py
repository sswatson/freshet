from __future__ import annotations

import functools
from typing import Any, Callable, TypeVar

from freshet.types import Directory, File

F = TypeVar("F", bound=Callable[..., Any])


def source(fn: F) -> F:
    name = fn.__name__

    @functools.wraps(fn)
    def wrapper() -> File | Directory:
        result = fn()
        if not isinstance(result, (File, Directory)):
            raise TypeError(
                f"@source function {name!r} must return a File or Directory, "
                f"got {type(result).__name__}"
            )
        return result

    wrapper._freshet_source = True  # type: ignore[attr-defined]
    wrapper._freshet_output = name  # type: ignore[attr-defined]
    wrapper._freshet_inputs = []  # type: ignore[attr-defined]

    return wrapper  # type: ignore[return-value]
