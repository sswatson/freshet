"""Verification tests for Freshet's explicit instance API."""

from __future__ import annotations

import os
import shutil
import sys
import tempfile
import types
from pathlib import Path

import polars as pl

from freshet import Directory, File, Freshet, flow, flow_output, source
from freshet._widget import _build_graph_data


def _temp_dir() -> Path:
    return Path(tempfile.mkdtemp())


def _pipeline_module(**items: object) -> types.ModuleType:
    module = types.ModuleType("test_pipeline")
    for name, value in items.items():
        setattr(module, name, value)
    return module


def test_basic_caching() -> None:
    tmp = _temp_dir()
    call_count = 0

    @flow
    def answer() -> int:
        nonlocal call_count
        call_count += 1
        return 42

    f = Freshet(_pipeline_module(answer=answer), cache_dir=tmp / ".freshet")
    assert f.tap("answer") == 42
    assert f.tap("answer") == 42
    assert call_count == 1
    shutil.rmtree(tmp)
    print("PASS: test_basic_caching")


def test_code_change_invalidation() -> None:
    tmp = _temp_dir()
    cache_dir = tmp / ".freshet"
    call_log: list[str] = []

    @flow
    def compute() -> int:
        call_log.append("v1")
        return 1

    f1 = Freshet(_pipeline_module(compute=compute), cache_dir=cache_dir)
    assert f1.tap("compute") == 1
    assert f1.tap("compute") == 1
    assert call_log == ["v1"]

    @flow
    def compute() -> int:  # noqa: F811
        call_log.append("v2")
        return 2

    f2 = Freshet(_pipeline_module(compute=compute), cache_dir=cache_dir)
    assert f2.tap("compute") == 2
    assert call_log == ["v1", "v2"]
    shutil.rmtree(tmp)
    print("PASS: test_code_change_invalidation")


def test_helper_change_invalidation() -> None:
    tmp = _temp_dir()
    cache_dir = tmp / ".freshet"
    call_log: list[str] = []

    def helper() -> int:
        call_log.append("helper_v1")
        return 10

    @flow
    def compute() -> int:
        return helper() + 1

    f1 = Freshet(_pipeline_module(compute=compute), cache_dir=cache_dir)
    assert f1.tap("compute") == 11
    assert f1.tap("compute") == 11
    assert call_log == ["helper_v1"]

    def helper() -> int:  # noqa: F811
        call_log.append("helper_v2")
        return 20

    @flow
    def compute() -> int:  # noqa: F811
        return helper() + 1

    f2 = Freshet(_pipeline_module(compute=compute), cache_dir=cache_dir)
    assert f2.tap("compute") == 21
    assert call_log == ["helper_v1", "helper_v2"]
    shutil.rmtree(tmp)
    print("PASS: test_helper_change_invalidation")


def test_flow_outside_runtime_error() -> None:
    @flow
    def stand_alone() -> int:
        return 7

    raised = False
    try:
        stand_alone()
    except RuntimeError as exc:
        raised = True
        assert "No active Freshet runtime" in str(exc)
    assert raised
    print("PASS: test_flow_outside_runtime_error")


def test_source_and_dag_execution() -> None:
    tmp = _temp_dir()
    raw = tmp / "raw.txt"
    raw.write_text("hello")

    @source
    def raw_input() -> File:
        return File(raw)

    @flow
    def upper(raw_input: File) -> str:
        return raw_input.path.read_text().upper()

    f = Freshet(_pipeline_module(raw_input=raw_input, upper=upper), cache_dir=tmp / ".freshet")
    assert f.tap("upper") == "HELLO"
    assert ("raw_input", "upper") in f.edges()
    shutil.rmtree(tmp)
    print("PASS: test_source_and_dag_execution")


def test_tap_all() -> None:
    tmp = _temp_dir()

    @flow
    def base() -> int:
        return 10

    @flow
    def doubled(base: int) -> int:
        return base * 2

    f = Freshet(_pipeline_module(base=base, doubled=doubled), cache_dir=tmp / ".freshet")
    result = f.tap_all()
    assert result["base"] == 10
    assert result["doubled"] == 20
    shutil.rmtree(tmp)
    print("PASS: test_tap_all")


def test_targets_include_upstream_closure() -> None:
    tmp = _temp_dir()

    @flow
    def base() -> int:
        return 2

    @flow
    def enrich(base: int) -> int:
        return base * 3

    @flow
    def score(enrich: int) -> int:
        return enrich + 1

    @flow
    def side_branch(base: int) -> int:
        return base - 1

    @flow
    def unrelated() -> int:
        return 99

    f = Freshet(
        _pipeline_module(
            base=base,
            enrich=enrich,
            score=score,
            side_branch=side_branch,
            unrelated=unrelated,
        ),
        cache_dir=tmp / ".freshet",
        targets=[score],
    )

    assert set(f.artifacts()) == {"base", "enrich", "score"}
    assert f.tap(score) == 7
    assert set(f.tap_all().keys()) == {"base", "enrich", "score"}

    raised = False
    try:
        f.tap("side_branch")
    except ValueError as exc:
        raised = True
        assert "Unknown artifact" in str(exc)
    assert raised
    shutil.rmtree(tmp)
    print("PASS: test_targets_include_upstream_closure")


def test_targets_unknown_raises() -> None:
    tmp = _temp_dir()

    @flow
    def present() -> int:
        return 1

    raised = False
    try:
        Freshet(
            _pipeline_module(present=present),
            cache_dir=tmp / ".freshet",
            targets=["missing"],
        )
    except ValueError as exc:
        raised = True
        assert "Unknown artifact" in str(exc)
    assert raised
    shutil.rmtree(tmp)
    print("PASS: test_targets_unknown_raises")


def test_tap_full_refresh_invalidates_upstream_subgraph() -> None:
    tmp = _temp_dir()
    calls = {"base": 0, "mid": 0, "target": 0, "other": 0}

    @flow
    def base() -> int:
        calls["base"] += 1
        return 4

    @flow
    def mid(base: int) -> int:
        calls["mid"] += 1
        return base * 2

    @flow
    def target(mid: int) -> int:
        calls["target"] += 1
        return mid + 3

    @flow
    def other() -> int:
        calls["other"] += 1
        return 100

    f = Freshet(_pipeline_module(base=base, mid=mid, target=target, other=other), cache_dir=tmp / ".freshet")

    assert f.tap("target") == 11
    assert f.tap("target") == 11
    assert calls == {"base": 1, "mid": 1, "target": 1, "other": 0}

    assert f.tap("other") == 100
    assert calls["other"] == 1

    assert f.tap("target", full_refresh=True) == 11
    assert calls == {"base": 2, "mid": 2, "target": 2, "other": 1}

    assert f.tap("target") == 11
    assert calls == {"base": 2, "mid": 2, "target": 2, "other": 1}
    shutil.rmtree(tmp)
    print("PASS: test_tap_full_refresh_invalidates_upstream_subgraph")


def test_tap_refresh_invalidates_only_target() -> None:
    tmp = _temp_dir()
    calls = {"base": 0, "mid": 0, "target": 0}

    @flow
    def base() -> int:
        calls["base"] += 1
        return 4

    @flow
    def mid(base: int) -> int:
        calls["mid"] += 1
        return base * 2

    @flow
    def target(mid: int) -> int:
        calls["target"] += 1
        return mid + 3

    f = Freshet(_pipeline_module(base=base, mid=mid, target=target), cache_dir=tmp / ".freshet")

    assert f.tap("target") == 11
    assert f.tap("target") == 11
    assert calls == {"base": 1, "mid": 1, "target": 1}

    assert f.tap("target", refresh=True) == 11
    assert calls == {"base": 1, "mid": 1, "target": 2}

    assert f.tap("target") == 11
    assert calls == {"base": 1, "mid": 1, "target": 2}
    shutil.rmtree(tmp)
    print("PASS: test_tap_refresh_invalidates_only_target")


def test_tap_refresh_and_full_refresh_conflict() -> None:
    tmp = _temp_dir()

    @flow
    def value() -> int:
        return 1

    f = Freshet(_pipeline_module(value=value), cache_dir=tmp / ".freshet")
    raised = False
    try:
        f.tap("value", refresh=True, full_refresh=True)
    except ValueError as exc:
        raised = True
        assert "cannot both be True" in str(exc)
    assert raised
    shutil.rmtree(tmp)
    print("PASS: test_tap_refresh_and_full_refresh_conflict")


def test_tap_accepts_function_object() -> None:
    tmp = _temp_dir()
    call_count = 0

    @flow
    def base() -> int:
        nonlocal call_count
        call_count += 1
        return 5

    @flow
    def total(base: int) -> int:
        return base + 7

    f = Freshet(_pipeline_module(base=base, total=total), cache_dir=tmp / ".freshet")

    assert f.tap(total) == 12
    assert f.tap(total) == 12
    assert call_count == 1

    assert f.peek(total).startswith("[int] total")
    shutil.rmtree(tmp)
    print("PASS: test_tap_accepts_function_object")


def test_on_event_reports_cache_hits() -> None:
    tmp = _temp_dir()
    events: list[dict[str, object]] = []

    @flow
    def base() -> int:
        return 3

    @flow
    def total(base: int) -> int:
        return base + 5

    f = Freshet(_pipeline_module(base=base, total=total), cache_dir=tmp / ".freshet")
    unsubscribe = f.on_event(events.append)

    assert f.tap("total") == 8
    assert f.tap("total") == 8
    unsubscribe()

    event_types = [str(event.get("event")) for event in events]
    assert event_types.count("run_started") == 2
    assert event_types.count("run_finished") == 2
    assert event_types.count("node_started") >= 2
    assert event_types.count("node_computed") >= 2
    assert event_types.count("node_cache_hit") >= 2
    shutil.rmtree(tmp)
    print("PASS: test_on_event_reports_cache_hits")


def test_chart_live_status_updates() -> None:
    tmp = _temp_dir()

    try:
        import anywidget  # noqa: F401
    except ModuleNotFoundError:
        shutil.rmtree(tmp)
        print("SKIP: test_chart_live_status_updates (anywidget unavailable)")
        return

    @flow
    def item() -> int:
        return 7

    f = Freshet(_pipeline_module(item=item), cache_dir=tmp / ".freshet")
    widget = f.chart(live=True)
    assert getattr(widget, "node_statuses", {}) == {}

    assert f.tap("item") == 7
    first_status = widget.node_statuses.get("item", {}).get("status")
    assert first_status in {"refreshed", "done"}

    assert f.tap("item") == 7
    second_status = widget.node_statuses.get("item", {}).get("status")
    assert second_status in {"cache_hit", "done"}

    unsubscribe = getattr(widget, "_freshet_unsubscribe", None)
    if callable(unsubscribe):
        unsubscribe()

    shutil.rmtree(tmp)
    print("PASS: test_chart_live_status_updates")


def test_cycle_detection() -> None:
    tmp = _temp_dir()

    @flow
    def a(b: int) -> int:
        return b + 1

    @flow
    def b(a: int) -> int:
        return a + 1

    f = Freshet(_pipeline_module(a=a, b=b), cache_dir=tmp / ".freshet")

    raised_all = False
    try:
        f.tap_all()
    except ValueError as exc:
        raised_all = True
        assert "Cycle detected" in str(exc)
    assert raised_all

    raised_tap = False
    try:
        f.tap("a")
    except ValueError as exc:
        raised_tap = True
        assert "Cycle detected" in str(exc)
    assert raised_tap
    shutil.rmtree(tmp)
    print("PASS: test_cycle_detection")


def test_file_mode_flow() -> None:
    tmp = _temp_dir()
    call_count = 0

    @flow
    def write_file() -> File:
        nonlocal call_count
        call_count += 1
        out = flow_output(".txt")
        out.path.write_text("payload")
        return out

    f = Freshet(_pipeline_module(write_file=write_file), cache_dir=tmp / ".freshet")
    r1 = f.tap("write_file")
    r2 = f.tap("write_file")
    assert isinstance(r1, File)
    assert isinstance(r2, File)
    assert r1.path.read_text() == "payload"
    assert r2.path.read_text() == "payload"
    assert call_count == 1
    f.clear_cache("write_file")
    f.tap("write_file")
    assert call_count == 2
    shutil.rmtree(tmp)
    print("PASS: test_file_mode_flow")


def test_directory_mode_flow() -> None:
    tmp = _temp_dir()
    call_count = 0

    @flow
    def make_dir() -> Directory:
        nonlocal call_count
        call_count += 1
        out = flow_output("")
        out.path.mkdir(parents=True, exist_ok=True)
        (out.path / "x.txt").write_text("x")
        return Directory(out.path)

    f = Freshet(_pipeline_module(make_dir=make_dir), cache_dir=tmp / ".freshet")
    d1 = f.tap("make_dir")
    d2 = f.tap("make_dir")
    assert isinstance(d1, Directory)
    assert isinstance(d2, Directory)
    assert (d2.path / "x.txt").read_text() == "x"
    assert call_count == 1
    shutil.rmtree(tmp)
    print("PASS: test_directory_mode_flow")


def test_auto_bridging_file_to_dataframe() -> None:
    tmp = _temp_dir()
    parquet_path = tmp / "data.parquet"
    pl.DataFrame({"x": [10, 20, 30], "y": [1.0, 2.0, 3.0]}).write_parquet(parquet_path)

    @source
    def my_data() -> File:
        return File(parquet_path)

    @flow
    def process(my_data: pl.DataFrame) -> dict[str, int]:
        return {"rows": my_data.height, "sum_x": int(my_data["x"].sum())}

    f = Freshet(_pipeline_module(my_data=my_data, process=process), cache_dir=tmp / ".freshet")
    stats = f.tap("process")
    assert stats == {"rows": 3, "sum_x": 60}
    shutil.rmtree(tmp)
    print("PASS: test_auto_bridging_file_to_dataframe")


def test_multiple_instances_are_isolated() -> None:
    tmp = _temp_dir()
    call_count = 0

    @flow
    def value() -> int:
        nonlocal call_count
        call_count += 1
        return 1

    module = _pipeline_module(value=value)
    f1 = Freshet(module, cache_dir=tmp / ".freshet_a")
    f2 = Freshet(module, cache_dir=tmp / ".freshet_b")

    assert f1.tap("value") == 1
    assert f2.tap("value") == 1
    assert f1.tap("value") == 1
    assert f2.tap("value") == 1
    assert call_count == 2
    shutil.rmtree(tmp)
    print("PASS: test_multiple_instances_are_isolated")


def test_build_graph_data_details() -> None:
    tmp = _temp_dir()

    @flow
    def make_df() -> pl.DataFrame:
        return pl.DataFrame({"a": [1, 2, 3], "b": ["x", "y", "z"]})

    f = Freshet(_pipeline_module(make_df=make_df), cache_dir=tmp / ".freshet")
    f.tap("make_df")
    nodes, edges = _build_graph_data(f.registry, f.store)
    node_map = {n["id"]: n for n in nodes}
    details = node_map["make_df"]["data"]["details"]
    assert edges == []
    assert node_map["make_df"]["data"]["typeLabel"] == "dataframe"
    assert details["artifact_status"] == "cached"
    assert details["artifact_type"] == "dataframe"
    assert details["row_count"] == 3
    assert any(col["name"] == "a" for col in details["schema"])
    assert "def make_df" in details["source_code"]
    assert "preview" in details
    assert "[DataFrame] make_df" in details["preview"]
    assert "3 rows" in details["preview"]
    shutil.rmtree(tmp)
    print("PASS: test_build_graph_data_details")


def test_build_graph_data_file_extension_label() -> None:
    tmp = _temp_dir()
    input_path = tmp / "raw_input.csv"
    input_path.write_text("x\n1\n")

    @source
    def raw_data() -> File:
        return File(input_path)

    f = Freshet(_pipeline_module(raw_data=raw_data), cache_dir=tmp / ".freshet")
    nodes, _ = _build_graph_data(f.registry, f.store)
    node_map = {n["id"]: n for n in nodes}
    assert node_map["raw_data"]["data"]["typeLabel"] == ".csv"

    shutil.rmtree(tmp)
    print("PASS: test_build_graph_data_file_extension_label")


def test_chart_includes_elapsed_time() -> None:
    tmp = _temp_dir()

    @flow
    def slow() -> int:
        return 42

    f = Freshet(_pipeline_module(slow=slow), cache_dir=tmp / ".freshet")
    f.tap("slow")
    nodes, _ = _build_graph_data(f.registry, f.store, elapsed=f._last_elapsed)
    node_map = {n["id"]: n for n in nodes}
    elapsed = node_map["slow"]["data"]["details"]["last_elapsed_seconds"]
    assert isinstance(elapsed, float)
    assert elapsed >= 0
    shutil.rmtree(tmp)
    print("PASS: test_chart_includes_elapsed_time")


def test_chart_missing_anywidget() -> None:
    tmp = _temp_dir()
    import freshet._widget as widget_mod

    @flow
    def item() -> int:
        return 1

    f = Freshet(_pipeline_module(item=item), cache_dir=tmp / ".freshet")
    f.tap("item")

    saved = sys.modules.get("anywidget")
    sys.modules["anywidget"] = None  # type: ignore[assignment]
    try:
        raised = False
        try:
            f.chart()
        except ImportError as exc:
            raised = True
            assert "freshet[viz]" in str(exc)
        assert raised
    finally:
        if saved is not None:
            sys.modules["anywidget"] = saved
        else:
            sys.modules.pop("anywidget", None)
        widget_mod._DagWidgetClass = None
    shutil.rmtree(tmp)
    print("PASS: test_chart_missing_anywidget")


def test_chart_pickle_preview_disabled_by_default() -> None:
    tmp = _temp_dir()

    @flow
    def payload() -> dict[str, int]:
        return {"x": 1}

    f = Freshet(_pipeline_module(payload=payload), cache_dir=tmp / ".freshet")
    f.tap("payload")

    saved = os.environ.pop("FRESHET_UNSAFE_PICKLE_INSPECT", None)
    try:
        nodes, _ = _build_graph_data(f.registry, f.store)
        node_map = {n["id"]: n for n in nodes}
        details = node_map["payload"]["data"]["details"]
        assert details["serializer_key"] == "pickle"
        assert details["pickle_preview_disabled"] is True
        assert "Pickle inspection is disabled" in details["summary_error"]
        assert "Pickle preview disabled" in details["preview"]
    finally:
        if saved is not None:
            os.environ["FRESHET_UNSAFE_PICKLE_INSPECT"] = saved
    shutil.rmtree(tmp)
    print("PASS: test_chart_pickle_preview_disabled_by_default")


if __name__ == "__main__":
    test_basic_caching()
    test_code_change_invalidation()
    test_helper_change_invalidation()
    test_flow_outside_runtime_error()
    test_source_and_dag_execution()
    test_tap_all()
    test_targets_include_upstream_closure()
    test_targets_unknown_raises()
    test_tap_full_refresh_invalidates_upstream_subgraph()
    test_tap_refresh_invalidates_only_target()
    test_tap_refresh_and_full_refresh_conflict()
    test_tap_accepts_function_object()
    test_on_event_reports_cache_hits()
    test_chart_live_status_updates()
    test_cycle_detection()
    test_file_mode_flow()
    test_directory_mode_flow()
    test_auto_bridging_file_to_dataframe()
    test_multiple_instances_are_isolated()
    test_build_graph_data_details()
    test_build_graph_data_file_extension_label()
    test_chart_includes_elapsed_time()
    test_chart_missing_anywidget()
    test_chart_pickle_preview_disabled_by_default()
    print("\nAll tests passed!")
