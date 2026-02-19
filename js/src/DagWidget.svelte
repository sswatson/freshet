<script lang="ts">
  import { untrack } from "svelte";
  import {
    SvelteFlow,
    Background,
    Controls,
    type NodeEventWithPointer,
  } from "@xyflow/svelte";
  import "@xyflow/svelte/dist/style.css";
  import SourceNode from "./SourceNode.svelte";
  import FlowNode from "./FlowNode.svelte";
  import { layout } from "./layout";
  import type {
    ColorMode,
    DetailsTab,
    GraphBindings,
    GraphEdge,
    GraphNode,
    GraphNodeDetails,
    RawGraphEdge,
    RawGraphNode,
    RuntimeNodeStatusMap,
  } from "./types";

  let { bindings }: { bindings: GraphBindings } = $props();

  const colorMode: ColorMode = "dark";

  const nodeTypes = {
    source: SourceNode,
    flow: FlowNode,
  };

  let chartHeight = $state<number>(500);

  let nodes = $state<GraphNode[]>([]);
  let edges = $state<GraphEdge[]>([]);
  let selectedNodeId = $state<string | null>(null);
  let selectedTab = $state<DetailsTab>("summary");
  let detailsWidth = $state<number>(600);
  let isResizing = $state<boolean>(false);
  let layoutEl = $state<HTMLDivElement | null>(null);

  function syncFromBindings(): void {
    chartHeight = (bindings.get("chart_height") as number | undefined) ?? 500;
    const rawNodes = (bindings.get("graph_nodes") as RawGraphNode[] | undefined) ?? [];
    const rawEdges = (bindings.get("graph_edges") as RawGraphEdge[] | undefined) ?? [];
    const runtimeStatuses =
      (bindings.get("node_statuses") as RuntimeNodeStatusMap | undefined) ?? {};

    const positioned = layout(rawNodes, rawEdges);
    const existingPositions = new Map(
      untrack(() => nodes)
        .filter((node) => node.position != null)
        .map((node) => [node.id, node.position] as const),
    );
    nodes = positioned.nodes.map((node) => {
      const previous = existingPositions.get(node.id);
      const runtimeStatus = runtimeStatuses[node.id] ?? {};
      const enriched = {
        ...node,
        data: {
          ...node.data,
          runtimeStatus: (runtimeStatus.status as string | undefined) ?? undefined,
          runtimeRunning: Boolean(runtimeStatus.running),
          runtimeElapsedSeconds:
            (runtimeStatus.elapsed_seconds as number | undefined) ?? undefined,
          runtimeError: (runtimeStatus.error as string | undefined) ?? undefined,
        },
      };
      if (!previous) return enriched;
      return { ...enriched, position: previous };
    });
    edges = positioned.edges;
  }

  $effect(() => {
    syncFromBindings();

    const onModelChange = () => {
      syncFromBindings();
    };

    bindings.on?.("change:graph_nodes", onModelChange);
    bindings.on?.("change:graph_edges", onModelChange);
    bindings.on?.("change:node_statuses", onModelChange);
    bindings.on?.("change:chart_height", onModelChange);

    return () => {
      bindings.off?.("change:graph_nodes", onModelChange);
      bindings.off?.("change:graph_edges", onModelChange);
      bindings.off?.("change:node_statuses", onModelChange);
      bindings.off?.("change:chart_height", onModelChange);
    };
  });

  $effect(() => {
    if (selectedNodeId && !nodes.some((node) => node.id === selectedNodeId)) {
      selectedNodeId = null;
    }
  });

  $effect(() => {
    selectedNodeId;
    selectedTab = "summary";
  });

  let selectedNode = $derived.by(() => {
    if (!selectedNodeId) return null;
    return nodes.find((node) => node.id === selectedNodeId) ?? null;
  });

  let selectedDetails = $derived<GraphNodeDetails | null>(selectedNode?.data?.details ?? null);

  const onNodeClick: NodeEventWithPointer<MouseEvent | TouchEvent, GraphNode> = ({ node }) => {
    selectedNodeId = node.id;
  };

  function onPaneClick(): void {
    selectedNodeId = null;
  }

  function formatBytes(value: unknown): string {
    if (value == null || Number.isNaN(value)) return "";
    const n = Number(value);
    if (!Number.isFinite(n) || n < 1024) return `${Math.round(n)} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }

  function escapeHtml(text: string): string {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function highlightPython(code: string): string {
    let html = escapeHtml(code);
    html = html.replace(
      /(^\s*(def|class)\s+[A-Za-z_][A-Za-z0-9_]*)/gm,
      "<span class=py-keyword>$1</span>",
    );
    html = html.replace(
      /(^\s*#.*$)/gm,
      "<span class=py-comment>$1</span>",
    );
    html = html.replace(
      /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")/g,
      "<span class=py-string>$1</span>",
    );
    return html;
  }

  function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  function startResize(event: PointerEvent): void {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(max-width: 980px)").matches) return;

    event.preventDefault();
    event.stopPropagation();

    const startX = event.clientX;
    const startWidth = detailsWidth;
    isResizing = true;

    const onMove = (moveEvent: PointerEvent) => {
      const layoutWidth = layoutEl?.clientWidth ?? window.innerWidth;
      const minWidth = 360;
      const maxWidth = Math.max(440, layoutWidth - 260);
      const next = startWidth + (startX - moveEvent.clientX);
      detailsWidth = clamp(next, minWidth, maxWidth);
    };

    const onUp = () => {
      isResizing = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }
</script>

<div
  bind:this={layoutEl}
  class="dag-layout"
  class:dark={colorMode === "dark"}
  class:resizing={isResizing}
  style={`--details-width: ${detailsWidth}px; --chart-height: ${chartHeight}px;`}
>
  <div class="dag-container">
    <SvelteFlow
      bind:nodes
      bind:edges
      {nodeTypes}
      {colorMode}
      fitView
      nodesDraggable={true}
      nodesConnectable={false}
      elementsSelectable={true}
      onnodeclick={onNodeClick}
      onpaneclick={onPaneClick}
    >
      <Background />
      <Controls />
    </SvelteFlow>
  </div>

  <div class="details-shell">
    <div
      class="resize-handle"
      role="separator"
      aria-label="Resize details panel"
      aria-orientation="vertical"
      onpointerdown={startResize}
    ></div>
    <aside class="details-panel">
      {#if !selectedNode}
        <h3>Node Details</h3>
        <p class="muted">Click a node to inspect cached metadata and artifact information.</p>
        <p class="muted">For rich data previews, use `runtime.tap()` or `runtime.peek()` in a Marimo cell.</p>
      {:else}
        <h3>{selectedNode.data.label}</h3>
        <p class="type-chip">{selectedNode.data.nodeType}</p>

        {#if selectedNode.data.inputs?.length}
          <p><strong>Inputs:</strong> {selectedNode.data.inputs.join(", ")}</p>
        {/if}

        {#if selectedNode.data.docstring}
          <p class="doc">{selectedNode.data.docstring}</p>
        {/if}

        {#if selectedDetails}
          <div class="detail-tabs">
            <button
              type="button"
              class:active={selectedTab === "summary"}
              onclick={() => (selectedTab = "summary")}
            >
              Summary
            </button>
            <button
              type="button"
              class:active={selectedTab === "schema"}
              onclick={() => (selectedTab = "schema")}
            >
              Schema
            </button>
            <button
              type="button"
              class:active={selectedTab === "preview"}
              onclick={() => (selectedTab = "preview")}
            >
              Preview
            </button>
            <button
              type="button"
              class:active={selectedTab === "code"}
              onclick={() => (selectedTab = "code")}
            >
              Code
            </button>
          </div>

          {#if selectedTab === "summary"}
            <dl>
              <dt>Status</dt>
              <dd>{selectedDetails.artifact_status ?? "unknown"}</dd>

              {#if selectedNode.data.runtimeStatus}
                <dt>Runtime</dt>
                <dd>{selectedNode.data.runtimeStatus}</dd>
              {/if}

              {#if selectedDetails.return_annotation}
                <dt>Returns</dt>
                <dd>{selectedDetails.return_annotation}</dd>
              {/if}

              {#if selectedDetails.artifact_type}
                <dt>Artifact type</dt>
                <dd>{selectedDetails.artifact_type}</dd>
              {/if}

              {#if selectedDetails.serializer_key}
                <dt>Serializer</dt>
                <dd>{selectedDetails.serializer_key}</dd>
              {/if}

              {#if selectedDetails.cache_entry_count != null}
                <dt>Cache entries</dt>
                <dd>{selectedDetails.cache_entry_count}</dd>
              {/if}

              {#if selectedDetails.last_elapsed_seconds != null}
                <dt>Last run</dt>
                <dd>{selectedDetails.last_elapsed_seconds < 0.01
                  ? "<10ms"
                  : selectedDetails.last_elapsed_seconds < 1
                    ? `${(selectedDetails.last_elapsed_seconds * 1000).toFixed(0)}ms`
                    : `${selectedDetails.last_elapsed_seconds.toFixed(2)}s`}</dd>
              {/if}

              {#if selectedDetails.cache_created_at}
                <dt>Cached at</dt>
                <dd>{selectedDetails.cache_created_at}</dd>
              {/if}

              {#if selectedDetails.artifact_type === "file" && selectedDetails.path}
                <dt>File path</dt>
                <dd class="path">{selectedDetails.path}</dd>
              {:else if selectedDetails.path}
                <dt>Path</dt>
                <dd class="path">{selectedDetails.path}</dd>
              {/if}

              {#if selectedDetails.extension}
                <dt>Extension</dt>
                <dd>{selectedDetails.extension}</dd>
              {/if}

              {#if selectedDetails.mime_type}
                <dt>MIME</dt>
                <dd>{selectedDetails.mime_type}</dd>
              {/if}

              {#if selectedDetails.size_bytes != null}
                <dt>Size</dt>
                <dd>{formatBytes(selectedDetails.size_bytes)} ({selectedDetails.size_bytes} bytes)</dd>
              {/if}

              {#if selectedDetails.row_count != null}
                <dt>Rows</dt>
                <dd>{selectedDetails.row_count}</dd>
              {/if}

              {#if selectedDetails.file_count != null}
                <dt>Files</dt>
                <dd>{selectedDetails.file_count}</dd>
              {/if}

              {#if selectedDetails.directory_count != null}
                <dt>Directories</dt>
                <dd>{selectedDetails.directory_count}</dd>
              {/if}

              {#if selectedDetails.item_count != null}
                <dt>Items</dt>
                <dd>{selectedDetails.item_count}</dd>
              {/if}

              {#if selectedDetails.source_error}
                <dt>Error</dt>
                <dd>{selectedDetails.source_error}</dd>
              {/if}

              {#if selectedDetails.summary_error}
                <dt>Summary</dt>
                <dd>{selectedDetails.summary_error}</dd>
              {/if}
            </dl>
          {:else if selectedTab === "schema"}
            {#if selectedDetails.schema?.length}
              <div class="schema-list">
                {#each selectedDetails.schema as column}
                  <div class="schema-row">
                    <span>{column.name}</span>
                    <span>{column.dtype}</span>
                  </div>
                {/each}
              </div>
            {:else}
              <p class="muted">No schema is available for this node.</p>
            {/if}
          {:else if selectedTab === "preview"}
            {#if selectedDetails.preview}
              <pre class="code-block"><code>{selectedDetails.preview}</code></pre>
            {:else}
              <p class="muted">No preview available. Run the pipeline first with <code>f.tap_all()</code>.</p>
            {/if}
          {:else}
            {#if selectedDetails.source_code}
              <pre class="code-block"><code>{@html highlightPython(selectedDetails.source_code)}</code></pre>
            {:else}
              <p class="muted">Source code is not available for this node.</p>
            {/if}
          {/if}
        {/if}
      {/if}
    </aside>
  </div>
</div>

<style>
  .dag-layout {
    --panel-bg: #f8fafc;
    --panel-border: #dbe5f1;
    --panel-title: #0f172a;
    --panel-muted: #64748b;
    --panel-label: #475569;
    --panel-value: #1e293b;
    --chip-bg: #e2e8f0;
    --chip-fg: #334155;
    --schema-border: #dbe5f1;
    --schema-row-border: #e2e8f0;
    --tab-bg: #f1f5f9;
    --tab-active-bg: #dbeafe;
    --tab-border: #cbd5e1;
    --code-bg: #f8fafc;
    --code-border: #dbe5f1;
    --code-keyword: #7c3aed;
    --code-comment: #64748b;
    --code-string: #b45309;

    width: 100%;
    height: var(--chart-height, 500px);
    min-height: var(--chart-height, 500px);
    display: grid;
    grid-template-columns: minmax(0, 1fr) var(--details-width, 600px);
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid var(--panel-border);
  }

  .dag-layout.dark {
    --panel-bg: #0f172a;
    --panel-border: #334155;
    --panel-title: #e2e8f0;
    --panel-muted: #94a3b8;
    --panel-label: #cbd5e1;
    --panel-value: #f1f5f9;
    --chip-bg: #334155;
    --chip-fg: #e2e8f0;
    --schema-border: #334155;
    --schema-row-border: #1e293b;
    --tab-bg: #1e293b;
    --tab-active-bg: #334155;
    --tab-border: #475569;
    --code-bg: #0b1220;
    --code-border: #334155;
    --code-keyword: #c084fc;
    --code-comment: #94a3b8;
    --code-string: #fbbf24;
  }

  .dag-layout.dark :global(.svelte-flow__edge-path) {
    stroke: #94a3b8;
  }

  .dag-layout.dark :global(.svelte-flow__edge.selected .svelte-flow__edge-path) {
    stroke: #e2e8f0;
  }

  .dag-layout.dark :global(.svelte-flow__arrowhead polyline) {
    stroke: #94a3b8;
  }

  .dag-layout.dark :global(.svelte-flow__arrowhead polyline.arrowclosed) {
    fill: #94a3b8;
  }

  .dag-container {
    width: 100%;
    height: 100%;
    min-height: 0;
  }

  .details-panel {
    background: var(--panel-bg);
    border-left: 1px solid var(--panel-border);
    height: 100%;
    min-height: 0;
    padding: 16px;
    font-family: system-ui, sans-serif;
    overflow-y: auto;
    overflow-x: hidden;
    color: var(--panel-value);
  }

  .details-shell {
    position: relative;
    height: 100%;
    min-height: 0;
  }

  .resize-handle {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 10px;
    transform: translateX(-50%);
    cursor: col-resize;
    z-index: 10;
    background: transparent;
  }

  .resize-handle::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    transform: translateX(-50%);
    background: var(--panel-border);
    opacity: 0.45;
  }

  .resize-handle:hover::before {
    opacity: 0.9;
  }

  .dag-layout.resizing {
    user-select: none;
    cursor: col-resize;
  }

  .details-panel h3 {
    margin: 0 0 8px 0;
    font-size: 16px;
    color: var(--panel-title);
  }

  .muted {
    color: var(--panel-muted);
    margin-top: 6px;
    line-height: 1.35;
  }

  .type-chip {
    display: inline-block;
    margin: 0 0 12px 0;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 12px;
    background: var(--chip-bg);
    color: var(--chip-fg);
  }

  .doc {
    margin: 8px 0 12px 0;
    line-height: 1.35;
  }

  .detail-tabs {
    display: flex;
    gap: 8px;
    margin: 0 0 12px 0;
  }

  .detail-tabs button {
    border: 1px solid var(--tab-border);
    background: var(--tab-bg);
    color: var(--panel-value);
    border-radius: 8px;
    padding: 4px 10px;
    font-size: 12px;
    cursor: pointer;
  }

  .detail-tabs button.active {
    background: var(--tab-active-bg);
    font-weight: 700;
  }

  dl {
    display: grid;
    grid-template-columns: 110px 1fr;
    gap: 6px 10px;
    margin: 0;
    font-size: 13px;
  }

  dt {
    color: var(--panel-label);
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: var(--panel-value);
    word-break: break-word;
  }

  .path {
    font-family: ui-monospace, Menlo, Consolas, monospace;
    font-size: 12px;
  }

  .schema-list {
    border: 1px solid var(--schema-border);
    border-radius: 6px;
    overflow: hidden;
    font-size: 12px;
  }

  .schema-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 6px 8px;
    border-bottom: 1px solid var(--schema-row-border);
  }

  .schema-row:last-child {
    border-bottom: none;
  }

  .code-block {
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--code-border);
    border-radius: 8px;
    background: var(--code-bg);
    overflow-x: auto;
    font-size: 12px;
    line-height: 1.4;
  }

  .code-block code {
    font-family: ui-monospace, Menlo, Consolas, monospace;
    color: var(--panel-value);
    white-space: pre;
  }

  .code-block :global(.py-keyword) {
    color: var(--code-keyword);
    font-weight: 700;
  }

  .code-block :global(.py-comment) {
    color: var(--code-comment);
  }

  .code-block :global(.py-string) {
    color: var(--code-string);
  }

  @media (max-width: 980px) {
    .dag-layout {
      grid-template-columns: 1fr;
      height: auto;
      min-height: calc(var(--chart-height, 500px) + 210px);
    }

    .dag-container {
      height: var(--chart-height, 500px);
    }

    .details-panel {
      border-left: none;
      border-top: 1px solid var(--panel-border);
      min-height: 210px;
    }

    .resize-handle {
      display: none;
    }
  }
</style>
