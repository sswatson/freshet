from __future__ import annotations

import os
import shutil
import tempfile
import types
import uuid
from pathlib import Path

import pytest

from freshet import Freshet, flow
from freshet.backends import DatabricksArtifactBackend


def _temp_dir() -> Path:
    return Path(tempfile.mkdtemp())


def _pipeline_module(**items: object) -> types.ModuleType:
    module = types.ModuleType("test_pipeline_databricks")
    for name, value in items.items():
        setattr(module, name, value)
    return module


def _integration_enabled() -> bool:
    return os.getenv("FRESHET_DATABRICKS_INTEGRATION") == "1"


@pytest.mark.integration
@pytest.mark.skipif(
    not _integration_enabled(),
    reason="Set FRESHET_DATABRICKS_INTEGRATION=1 to run Databricks integration tests.",
)
def test_databricks_backend_roundtrip() -> None:
    pd = pytest.importorskip("pandas")
    pytest.importorskip("databricks.connect")

    catalog = os.getenv("FRESHET_DATABRICKS_CATALOG")
    schema = os.getenv("FRESHET_DATABRICKS_SCHEMA")
    if not catalog or not schema:
        pytest.skip(
            "Set FRESHET_DATABRICKS_CATALOG and FRESHET_DATABRICKS_SCHEMA for integration tests."
        )

    tmp = _temp_dir()
    calls = 0
    prefix = f"it_{uuid.uuid4().hex[:8]}"

    backend = DatabricksArtifactBackend(
        catalog=catalog,
        schema=schema,
        table_prefix=prefix,
    )

    @flow
    def scorecard() -> "pd.DataFrame":
        nonlocal calls
        calls += 1
        return pd.DataFrame({"metric": ["revenue", "orders"], "value": [12.0, 3.0]})

    f = Freshet(
        _pipeline_module(scorecard=scorecard),
        cache_dir=tmp / ".freshet",
        artifact_backends=[backend],
    )

    out1 = f.tap("scorecard")
    out2 = f.tap("scorecard")
    assert isinstance(out1, pd.DataFrame)
    assert isinstance(out2, pd.DataFrame)
    assert calls == 1

    latest = f.store.latest_for_function("scorecard")
    assert latest is not None
    assert latest.backend_key == "databricks_table"
    assert latest.serializer_key == "databricks_table"
    assert latest.artifact_ref.startswith(f"{catalog}.{schema}.{prefix}_")

    f.clear_cache("scorecard")
    shutil.rmtree(tmp)
