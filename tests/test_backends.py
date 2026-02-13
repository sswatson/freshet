from __future__ import annotations

import json
import shutil
import tempfile
import types
from pathlib import Path

import polars as pl
import pytest

from freshet import Freshet, flow
from freshet.backends import DuckDBArtifactBackend


def _temp_dir() -> Path:
    return Path(tempfile.mkdtemp())


def _pipeline_module(**items: object) -> types.ModuleType:
    module = types.ModuleType("test_pipeline_backends")
    for name, value in items.items():
        setattr(module, name, value)
    return module


def test_polars_backend_selected_by_default() -> None:
    tmp = _temp_dir()
    call_count = 0

    @flow
    def make_df() -> pl.DataFrame:
        nonlocal call_count
        call_count += 1
        return pl.DataFrame({"x": [1, 2], "y": [3, 4]})

    f = Freshet(_pipeline_module(make_df=make_df), cache_dir=tmp / ".freshet")
    out1 = f.tap(make_df)
    out2 = f.tap(make_df)

    assert isinstance(out1, pl.DataFrame)
    assert isinstance(out2, pl.DataFrame)
    assert call_count == 1

    latest = f.store.latest_for_function("make_df")
    assert latest is not None
    assert latest.backend_key == "polars_local"
    assert latest.serializer_key == "polars_parquet"
    assert latest.artifact_path is not None
    assert latest.artifact_path.suffix == ".parquet"
    shutil.rmtree(tmp)


def test_pandas_backend_selected_when_available() -> None:
    pd = pytest.importorskip("pandas")

    tmp = _temp_dir()
    call_count = 0

    @flow
    def make_pd() -> "pd.DataFrame":
        nonlocal call_count
        call_count += 1
        return pd.DataFrame({"x": [1, 2], "name": ["a", "b"]})

    f = Freshet(_pipeline_module(make_pd=make_pd), cache_dir=tmp / ".freshet")
    out1 = f.tap(make_pd)
    out2 = f.tap(make_pd)

    assert call_count == 1
    assert isinstance(out1, pd.DataFrame)
    assert isinstance(out2, pd.DataFrame)
    assert list(out2.columns) == ["x", "name"]

    latest = f.store.latest_for_function("make_pd")
    assert latest is not None
    assert latest.backend_key == "pandas_local"
    assert latest.serializer_key == "pandas_parquet"
    assert latest.artifact_path is not None
    assert latest.artifact_path.suffix == ".parquet"
    shutil.rmtree(tmp)


def test_duckdb_backend_roundtrip_and_invalidation() -> None:
    duckdb = pytest.importorskip("duckdb")
    pd = pytest.importorskip("pandas")

    tmp = _temp_dir()
    db_path = tmp / "cache.duckdb"
    calls = 0

    backend = DuckDBArtifactBackend(
        database=db_path,
        schema="freshet_cache",
        table_prefix="unit",
        accept_pandas=True,
        accept_polars=False,
    )

    @flow
    def metrics() -> "pd.DataFrame":
        nonlocal calls
        calls += 1
        return pd.DataFrame({"kpi": ["revenue", "margin"], "value": [10.0, 2.5]})

    f = Freshet(
        _pipeline_module(metrics=metrics),
        cache_dir=tmp / ".freshet",
        artifact_backends=[backend],
    )

    out1 = f.tap(metrics)
    out2 = f.tap(metrics)
    assert isinstance(out1, pd.DataFrame)
    assert isinstance(out2, pd.DataFrame)
    assert calls == 1

    latest = f.store.latest_for_function("metrics")
    assert latest is not None
    assert latest.backend_key == "duckdb_table"
    assert latest.serializer_key == "duckdb_table"
    assert latest.artifact_path is None
    assert "." in latest.artifact_ref

    schema, table = latest.artifact_ref.split(".", 1)
    row = duckdb.connect(str(db_path)).execute(
        "SELECT 1 FROM information_schema.tables "
        "WHERE table_schema = ? AND table_name = ? LIMIT 1",
        (schema, table),
    ).fetchone()
    assert row is not None

    f.clear_cache("metrics")
    row2 = duckdb.connect(str(db_path)).execute(
        "SELECT 1 FROM information_schema.tables "
        "WHERE table_schema = ? AND table_name = ? LIMIT 1",
        (schema, table),
    ).fetchone()
    assert row2 is None
    assert f.store.entry_count("metrics") == 0
    shutil.rmtree(tmp)


def test_store_preserves_backend_extra_metadata() -> None:
    duckdb = pytest.importorskip("duckdb")
    pd = pytest.importorskip("pandas")

    tmp = _temp_dir()
    backend = DuckDBArtifactBackend(database=tmp / "meta.duckdb")

    @flow
    def frame() -> "pd.DataFrame":
        return pd.DataFrame({"x": [1]})

    f = Freshet(
        _pipeline_module(frame=frame),
        cache_dir=tmp / ".freshet",
        artifact_backends=[backend],
    )
    f.tap("frame")

    latest = f.store.latest_for_function("frame")
    assert latest is not None
    assert latest.extra_json is not None
    extra = json.loads(latest.extra_json)
    assert "database" in extra
    assert extra["database"].endswith("meta.duckdb")
    duckdb.connect(str(tmp / "meta.duckdb")).close()
    shutil.rmtree(tmp)
