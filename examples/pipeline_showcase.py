from __future__ import annotations

import marimo

__generated_with = "0.19.9"
app = marimo.App(width="full")


@app.cell
def _():
    import random
    import types
    from datetime import date, timedelta
    from pathlib import Path

    import marimo as mo
    import polars as pl

    from freshet import File, Freshet, flow, source

    root = Path(__file__).resolve().parent
    data_dir = root / "demo_data"
    cache_dir = root / ".freshet_demo_cache"
    data_dir.mkdir(parents=True, exist_ok=True)
    cache_dir.mkdir(parents=True, exist_ok=True)

    def write_demo_inputs() -> None:
        rng = random.Random(28)
        start = date(2025, 1, 1)
        regions = ["Northeast", "Southeast", "Midwest", "Southwest", "West"]
        product_lines = ["Core", "Plus", "Elite", "Enterprise"]
        categories = ["Analytics", "Storage", "Security", "Automation", "Observability"]
        channels = ["web", "mobile", "field_sales", "partner"]

        customers: list[dict[str, object]] = []
        for customer_id in range(1, 181):
            customers.append(
                {
                    "customer_id": customer_id,
                    "customer_name": f"Client {customer_id:03d}",
                    "region": rng.choice(regions),
                    "signup_date": (start - timedelta(days=rng.randint(40, 760))).isoformat(),
                    "vip_score": rng.randint(30, 99),
                }
            )

        products: list[dict[str, object]] = []
        for product_id in range(1, 51):
            unit_cost = round(rng.uniform(8.0, 210.0), 2)
            list_price = round(unit_cost * rng.uniform(1.35, 2.6), 2)
            products.append(
                {
                    "product_id": product_id,
                    "product_name": f"Product {product_id:02d}",
                    "product_line": rng.choice(product_lines),
                    "category": rng.choice(categories),
                    "unit_cost": unit_cost,
                    "list_price": list_price,
                }
            )

        product_cost = {int(row["product_id"]): float(row["unit_cost"]) for row in products}
        product_price = {int(row["product_id"]): float(row["list_price"]) for row in products}

        orders: list[dict[str, object]] = []
        status_values = ["completed"] * 88 + ["returned"] * 8 + ["cancelled"] * 4
        for order_id in range(1, 2401):
            order_day = start + timedelta(days=rng.randint(0, 69))
            product_id = rng.randint(1, 50)
            channel = rng.choice(channels)
            discount_cap = 0.24 if channel in {"web", "mobile"} else 0.16
            discount_pct = round(rng.uniform(0.0, discount_cap), 3)
            orders.append(
                {
                    "order_id": order_id,
                    "order_date": order_day.isoformat(),
                    "customer_id": rng.randint(1, 180),
                    "product_id": product_id,
                    "channel": channel,
                    "quantity": rng.randint(1, 6),
                    "unit_price": round(product_price[product_id] * rng.uniform(0.84, 1.12), 2),
                    "unit_cost": product_cost[product_id],
                    "discount_pct": discount_pct,
                    "order_status": rng.choice(status_values),
                }
            )

        pl.DataFrame(customers).write_parquet(data_dir / "customers.parquet")
        pl.DataFrame(products).write_parquet(data_dir / "products.parquet")
        pl.DataFrame(orders).write_parquet(data_dir / "orders.parquet")

    write_demo_inputs()

    @source
    def customers_raw() -> File:
        return File(data_dir / "customers.parquet")

    @source
    def products_raw() -> File:
        return File(data_dir / "products.parquet")

    @source
    def orders_raw() -> File:
        return File(data_dir / "orders.parquet")

    @flow
    def customers(customers_raw: pl.DataFrame) -> pl.DataFrame:
        return customers_raw.with_columns(
            pl.col("signup_date").str.to_date(),
            pl.when(pl.col("vip_score") >= 85)
            .then(pl.lit("strategic"))
            .when(pl.col("vip_score") >= 65)
            .then(pl.lit("growth"))
            .otherwise(pl.lit("core"))
            .alias("segment"),
        )

    @flow
    def products(products_raw: pl.DataFrame) -> pl.DataFrame:
        return products_raw.with_columns(
            ((pl.col("list_price") - pl.col("unit_cost")) / pl.col("list_price"))
            .round(3)
            .alias("margin_pct")
        )

    @flow
    def orders(orders_raw: pl.DataFrame) -> pl.DataFrame:
        return (
            orders_raw.with_columns(
                pl.col("order_date").str.to_date(),
                (pl.col("quantity") * pl.col("unit_price")).round(2).alias("gross_revenue"),
                (
                    pl.col("quantity")
                    * pl.col("unit_price")
                    * (1 - pl.col("discount_pct"))
                )
                .round(2)
                .alias("net_revenue"),
                (
                    pl.col("quantity")
                    * (pl.col("unit_price") - pl.col("unit_cost"))
                    * (1 - pl.col("discount_pct"))
                )
                .round(2)
                .alias("contribution_margin"),
            )
            .filter(pl.col("order_status") != "cancelled")
        )

    @flow
    def order_facts(
        orders: pl.DataFrame,
        customers: pl.DataFrame,
        products: pl.DataFrame,
    ) -> pl.DataFrame:
        customer_cols = customers.select("customer_id", "region", "segment")
        product_cols = products.select("product_id", "product_line", "category")
        return (
            orders.join(customer_cols, on="customer_id", how="left")
            .join(product_cols, on="product_id", how="left")
            .with_columns((pl.col("net_revenue") / pl.col("quantity")).round(2).alias("net_price"))
        )

    @flow
    def daily_kpis(order_facts: pl.DataFrame) -> pl.DataFrame:
        return (
            order_facts.group_by("order_date", "channel")
            .agg(
                pl.len().alias("orders"),
                pl.col("customer_id").n_unique().alias("unique_customers"),
                pl.col("net_revenue").sum().round(2).alias("net_revenue"),
                pl.col("contribution_margin").sum().round(2).alias("contribution_margin"),
            )
            .sort("order_date", "channel")
        )

    @flow
    def category_mix(order_facts: pl.DataFrame) -> pl.DataFrame:
        return (
            order_facts.group_by("category", "product_line")
            .agg(
                pl.col("net_revenue").sum().round(2).alias("net_revenue"),
                pl.col("order_id").n_unique().alias("orders"),
                pl.col("customer_id").n_unique().alias("active_customers"),
            )
            .sort("net_revenue", descending=True)
        )

    @flow
    def region_performance(order_facts: pl.DataFrame) -> pl.DataFrame:
        return (
            order_facts.group_by("region")
            .agg(
                pl.col("net_revenue").sum().round(2).alias("net_revenue"),
                pl.col("contribution_margin").sum().round(2).alias("contribution_margin"),
                pl.col("order_id").n_unique().alias("orders"),
            )
            .with_columns(
                (
                    pl.col("contribution_margin")
                    / pl.when(pl.col("net_revenue") > 0)
                    .then(pl.col("net_revenue"))
                    .otherwise(None)
                )
                .round(3)
                .alias("margin_rate")
            )
            .sort("net_revenue", descending=True)
        )

    @flow
    def customer_health(order_facts: pl.DataFrame) -> pl.DataFrame:
        return (
            order_facts.group_by("customer_id", "region", "segment")
            .agg(
                pl.col("order_id").n_unique().alias("orders"),
                pl.col("net_revenue").sum().round(2).alias("lifetime_value"),
                pl.col("order_date").max().alias("last_order_date"),
            )
            .sort("lifetime_value", descending=True)
            .head(30)
        )

    @flow
    def scorecard(
        daily_kpis: pl.DataFrame,
        category_mix: pl.DataFrame,
        region_performance: pl.DataFrame,
    ) -> pl.DataFrame:
        total_revenue = float(daily_kpis["net_revenue"].sum())
        total_margin = float(daily_kpis["contribution_margin"].sum())
        avg_daily_orders = float(daily_kpis["orders"].mean())

        top_category = category_mix.select("category").row(0)[0]
        top_region = region_performance.select("region").row(0)[0]

        return pl.DataFrame(
            {
                "metric": [
                    "Total net revenue",
                    "Total contribution margin",
                    "Average daily/channel orders",
                    "Top category",
                    "Top region",
                ],
                "value": [
                    f"${total_revenue:,.0f}",
                    f"${total_margin:,.0f}",
                    f"{avg_daily_orders:.1f}",
                    str(top_category),
                    str(top_region),
                ],
            }
        )

    pipeline = types.ModuleType("showcase_pipeline")
    for fn in [
        customers_raw,
        products_raw,
        orders_raw,
        customers,
        products,
        orders,
        order_facts,
        daily_kpis,
        category_mix,
        region_performance,
        customer_health,
        scorecard,
    ]:
        setattr(pipeline, fn.__name__, fn)

    runtime = Freshet(pipeline, cache_dir=cache_dir)
    runtime.tap_all()

    chart = runtime.chart(height=720)
    executive_scorecard = runtime.tap("scorecard")
    recent_kpis = runtime.tap("daily_kpis").sort("order_date", descending=True).head(14)

    mo.vstack(
        [
            mo.md(
                """
                # Freshet Pipeline Showcase
                A realistic sales analytics DAG with multiple inputs, dimensional joins,
                and several rollups. Use this view for user-testing screenshots.
                """
            ),
            chart,
            mo.md("## Executive Scorecard"),
            executive_scorecard,
            mo.md("## Recent Daily/Channel KPI Slices"),
            recent_kpis,
        ]
    )
    return


if __name__ == "__main__":
    app.run()
