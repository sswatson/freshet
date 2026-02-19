# freshet

A lightweight caching framework for Python data pipelines.

Decorate your pipeline functions with `@flow` and `@source`, then instantiate `Freshet` with the module containing those functions.

## Example DAG

![Freshet pipeline showcase DAG](https://raw.githubusercontent.com/sswatson/freshet/main/docs/assets/pipeline-showcase.png)

[`docs/assets/pipeline-showcase.png`](docs/assets/pipeline-showcase.png)

## Installation

```
pip install freshet
```

Optional backend extras:

```bash
pip install "freshet[pandas]"      # pandas parquet backend
pip install "freshet[duckdb]"      # DuckDB table backend
pip install "freshet[databricks]"  # Databricks Connect backend
```

## Quick start

```python
from freshet import Freshet
from my_project import my_pipeline
from my_project.my_pipeline import final_output

f = Freshet(my_pipeline)

result = f.tap("final_output")   # computes + caches upstream DAG
result = f.tap("final_output")   # cache hit
result = f.tap(final_output)     # equivalent, useful for static analysis/autocomplete
```

## Base data sources

Use `@source` to declare external data sources as the roots of your pipeline. The function body returns a `File` or `Directory` descriptor:

```python
from freshet import source, File

@source
def raw_data():
    return File("data/raw.parquet")
```

## File-mode outputs

For flows that produce files rather than Python objects, call `flow_output()` to allocate a cache path, write to it, and return the `File`:

```python
import types
from freshet import Freshet, flow, flow_output, File

@flow
def plot_chart() -> File:
    out = flow_output(".png")
    save_plot([1, 2, 3], out.path)
    return out

pipeline = types.ModuleType("my_pipeline")
pipeline.plot_chart = plot_chart

f = Freshet(pipeline, cache_dir=".freshet")
result = f.tap("plot_chart")  # returns a File pointing to the cached file
```

## Auto-bridging

If a flow expects an in-memory type (e.g. `pl.DataFrame`) but receives a `File`, freshet auto-loads it based on the file extension:

```python
import polars as pl
from freshet import source, flow, File

@source
def raw_trades():
    return File("data/raw/trades.parquet")

@flow
def cleaned(raw_trades: pl.DataFrame) -> pl.DataFrame:
    # raw_trades is auto-bridged: File → pl.read_parquet
    return raw_trades.filter(pl.col("price") > 0)
```

## DAG introspection

`freshet` infers a dependency graph from function argument names. If a `@flow` function takes a parameter named `raw_data`, and there's a registered artifact called `raw_data`, freshet records that edge:

```python
artifacts = f.artifacts()  # all registered artifacts
edges = f.edges()          # list of (upstream, downstream) tuples
bases = f.bases()          # only @source artifacts
```

## Custom serializers

By default, Polars DataFrames are serialized as Parquet and everything else uses pickle. You can register your own:

```python
from freshet import Serializer, register_serializer

class MySerializer:
    key = "my_format"
    extension = "bin"

    def can_handle(self, value) -> bool: ...
    def save(self, value, path) -> None: ...
    def load(self, path): ...

register_serializer(MySerializer())
```

## Configuration

```python
from my_project.my_pipeline import final_output

f = Freshet(my_pipeline, cache_dir="/path/to/cache")
f = Freshet(my_pipeline, targets=[final_output])  # registers target + upstream closure only
```

By default the cache lives at `.freshet/` in the current working directory.
`targets` accepts function objects or artifact names.

## Artifact backends

Freshet uses pluggable artifact backends for persistence. Defaults are:
- `PolarsArtifactBackend` (local parquet for Polars DataFrames)
- `PandasArtifactBackend` (local parquet for pandas DataFrames, when pandas is installed)
- `LocalFilesystemBackend` (serializer fallback, including pickle)

You can provide an explicit backend list:

```python
from freshet import Freshet, DuckDBArtifactBackend

f = Freshet(
    my_pipeline,
    artifact_backends=[
        DuckDBArtifactBackend(database=".freshet/cache.duckdb"),
    ],
)
```

Databricks example:

```python
from freshet import DatabricksArtifactBackend, Freshet

f = Freshet(
    my_pipeline,
    artifact_backends=[
        DatabricksArtifactBackend(catalog="main", schema="freshet_cache"),
    ],
)
```

## Cache management

```python
f.clear_cache("my_function")  # clear one function's cache
f.clear_cache()               # clear everything
f.tap("my_function", refresh=True)       # clear + recompute just this function
f.tap("my_function", full_refresh=True)  # clear + recompute target and its upstream subgraph
```

## Visualization

```python
widget = f.chart()             # anywidget-compatible DAG visualization
widget = f.chart(live=True)    # default: live node runtime status updates
widget = f.chart(live=False)   # static snapshot
```

## Security

`freshet` uses pickle as a general-purpose serializer fallback. Treat cache directories as trusted input only.

To reduce accidental code execution risk, `f.chart()` does not unpickle cached artifacts for graph details/preview by default. You can opt in with:

```bash
FRESHET_UNSAFE_PICKLE_INSPECT=1
```
