<script lang="ts">
  import { Handle, Position } from "@xyflow/svelte";
  import type { GraphNodeData } from "./types";

  let { data }: { data: GraphNodeData } = $props();
</script>

<div class="source-node" title={data.docstring ?? ""}>
  <div class="node-label">{data.label}</div>
  <div class="node-footer">{data.typeLabel ?? data.nodeType}</div>
  <Handle type="source" position={Position.Right} />
</div>

<style>
  .source-node {
    padding: 8px 14px 7px 14px;
    border-radius: 6px;
    background: #e8f5e9;
    border: 2px solid #4caf50;
    font-size: 13px;
    font-family: system-ui, sans-serif;
    font-weight: 600;
    color: #2e7d32;
    text-align: center;
    min-width: 100px;
    line-height: 1.2;
    word-break: break-word;
    white-space: normal;
  }

  .node-label {
    margin-bottom: 5px;
  }

  .node-footer {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: lowercase;
    color: #1b5e20;
    background: #c8e6c9;
    border-radius: 999px;
    padding: 2px 8px;
    display: inline-block;
  }
</style>
