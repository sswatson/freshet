<script lang="ts">
  import { Handle, Position } from "@xyflow/svelte";
  import { icons } from "./icons";
  import type { GraphNodeData } from "./types";

  let { data }: { data: GraphNodeData } = $props();

  let runtimeStatus = $derived((data.runtimeStatus as string | undefined) ?? "idle");
  let isRunning = $derived(data.runtimeRunning || runtimeStatus === "running");

  let badgeIcon = $derived.by(() => {
    if (isRunning) return icons.spinner;
    if (runtimeStatus === "cache_hit") return icons.recycle;
    if (runtimeStatus === "refreshed") return icons.check;
    if (runtimeStatus === "invalidated") return icons.clockPause;
    if (runtimeStatus === "error") return icons.x;
    return "";
  });
</script>

<div
  class="flow-node"
  class:runtime-running={isRunning}
  class:runtime-cache_hit={runtimeStatus === "cache_hit"}
  class:runtime-refreshed={runtimeStatus === "refreshed"}
  class:runtime-invalidated={runtimeStatus === "invalidated"}
  class:runtime-error={runtimeStatus === "error"}
  class:runtime-done={runtimeStatus === "done"}
  title={data.docstring ?? ""}
>
  <Handle type="target" position={Position.Left} />
  {#if badgeIcon}
    <span class="status-badge">
      {@html badgeIcon}
    </span>
  {/if}
  <div class="node-label">{data.label}</div>
  <div class="node-footer">{data.typeLabel ?? data.nodeType}</div>
  <Handle type="source" position={Position.Right} />
</div>

<style>
  .flow-node {
    position: relative;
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

  .status-badge {
    position: absolute;
    top: -7px;
    right: -7px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: white;
    border: 2px solid currentColor;
    color: inherit;
  }

  .flow-node.runtime-running {
    border-color: #16a34a;
    box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.25);
  }

  .flow-node.runtime-running .status-badge {
    color: #16a34a;
    border-color: #16a34a;
  }

  .flow-node.runtime-cache_hit {
    border-color: #10b981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
  }

  .flow-node.runtime-cache_hit .status-badge {
    color: #10b981;
    border-color: #10b981;
  }

  .flow-node.runtime-refreshed {
    border-color: #38bdf8;
    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2);
  }

  .flow-node.runtime-refreshed .status-badge {
    color: #0ea5e9;
    border-color: #0ea5e9;
  }

  .flow-node.runtime-invalidated {
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
  }

  .flow-node.runtime-invalidated .status-badge {
    color: #8b5cf6;
    border-color: #8b5cf6;
  }

  .flow-node.runtime-error {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.22);
  }

  .flow-node.runtime-error .status-badge {
    color: #ef4444;
    border-color: #ef4444;
  }

  .flow-node.runtime-done {
    border-color: #2196f3;
  }
</style>
