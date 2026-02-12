import dagre from "@dagrejs/dagre";
import type { GraphEdge, GraphNode, RawGraphEdge, RawGraphNode } from "./types";

const NODE_HEIGHT = 60;
const MIN_NODE_WIDTH = 120;
const MAX_NODE_WIDTH = 320;
const LABEL_CHAR_WIDTH = 8;
const HORIZONTAL_PADDING = 28;

function estimateNodeWidth(node: RawGraphNode): number {
  const label = String(node?.data?.label ?? node?.id ?? "");
  const estimated = Math.ceil(label.length * LABEL_CHAR_WIDTH + HORIZONTAL_PADDING);
  return Math.max(MIN_NODE_WIDTH, Math.min(MAX_NODE_WIDTH, estimated));
}

/**
 * Takes raw nodes/edges arrays and returns dagre-positioned
 * Svelte Flow nodes and edges (left-to-right layout).
 */
export function layout(
  rawNodes: RawGraphNode[],
  rawEdges: RawGraphEdge[],
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 80 });

  const nodeDimensions = new Map<string, { width: number; height: number }>();
  for (const node of rawNodes) {
    const width = estimateNodeWidth(node);
    nodeDimensions.set(node.id, { width, height: NODE_HEIGHT });
    g.setNode(node.id, { width, height: NODE_HEIGHT });
  }
  for (const edge of rawEdges) {
    g.setEdge(edge.source, edge.target);
  }

  dagre.layout(g);

  const nodes: GraphNode[] = rawNodes.map((node) => {
    const pos = g.node(node.id) as { x: number; y: number } | undefined;
    const dims = nodeDimensions.get(node.id) ?? {
      width: MIN_NODE_WIDTH,
      height: NODE_HEIGHT,
    };
    const x = pos?.x ?? 0;
    const y = pos?.y ?? 0;
    return {
      ...node,
      position: {
        x: x - dims.width / 2,
        y: y - dims.height / 2,
      },
      width: dims.width,
    };
  });

  const edges: GraphEdge[] = rawEdges.map((edge) => ({
    ...edge,
    type: "smoothstep",
    animated: false,
    markerEnd: { type: "arrowclosed" },
  }));

  return { nodes, edges };
}
