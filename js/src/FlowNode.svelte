<script lang="ts">
  import { Handle, Position } from "@xyflow/svelte";
  import type { GraphNodeData } from "./types";

  let { data }: { data: GraphNodeData } = $props();
</script>

<div class="flow-node" title={data.docstring ?? ""}>
  <Handle type="target" position={Position.Left} />
  <div class="node-label">{data.label}</div>
  <div class="node-footer">{data.typeLabel ?? data.nodeType}</div>
  <Handle type="source" position={Position.Right} />
</div>

<style>
  .flow-node {
    padding: 8px 14px 7px 14px;
    border-radius: 6px;
    background: #e3f2fd;
    border: 2px solid #2196f3;
    font-size: 13px;
    font-family: system-ui, sans-serif;
    font-weight: 600;
    color: #1565c0;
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
    color: #0f4c97;
    background: #bbdefb;
    border-radius: 999px;
    padding: 2px 8px;
    display: inline-block;
  }
</style>
