from __future__ import annotations

import hashlib
import inspect
import pickle
import textwrap
from typing import Any, Callable


def compute_code_hash(fn: Callable[..., Any]) -> str:
    try:
        source = inspect.getsource(fn)
    except OSError as exc:
        raise RuntimeError(
            f"Cannot retrieve source for {fn.__qualname__!r}. "
            "The @flow decorator requires functions defined in .py files "
            "(not interactive shells or C extensions)."
        ) from exc
    normalised = textwrap.dedent(source).encode()
    return hashlib.sha256(normalised).hexdigest()


def compute_args_hash(args: dict[str, Any]) -> str:
    canonical = sorted(args.items())
    raw = pickle.dumps(canonical, protocol=pickle.HIGHEST_PROTOCOL)
    return hashlib.sha256(raw).hexdigest()
