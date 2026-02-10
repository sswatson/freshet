import dagre from "@dagrejs/dagre";

const NODE_HEIGHT = 60;
const MIN_NODE_WIDTH = 120;
const MAX_NODE_WIDTH = 320;
const LABEL_CHAR_WIDTH = 8;
const HORIZONTAL_PADDING = 28;

function estimateNodeWidth(node) {
  const label = String(node?.data?.label ?? node?.id ?? "");
  const estimated = Math.ceil(label.length * LABEL_CHAR_WIDTH + HORIZONTAL_PADDING);
  return Math.max(MIN_NODE_WIDTH, Math.min(MAX_NODE_WIDTH, estimated));
}

/**
 * Takes raw nodes/edges arrays and returns dagre-positioned
 * Svelte Flow nodes and edges (left-to-right layout).
 */
export function layout(rawNodes, rawEdges) {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 80 });

  const nodeDimensions = new Map();
  for (const node of rawNodes) {
    const width = estimateNodeWidth(node);
    nodeDimensions.set(node.id, { width, height: NODE_HEIGHT });
    g.setNode(node.id, { width, height: NODE_HEIGHT });
  }
  for (const edge of rawEdges) {
    g.setEdge(edge.source, edge.target);
  }

  dagre.layout(g);

  const nodes = rawNodes.map((node) => {
    const pos = g.node(node.id);
    const dims = nodeDimensions.get(node.id) ?? {
      width: MIN_NODE_WIDTH,
      height: NODE_HEIGHT,
    };
    return {
      ...node,
      position: {
        x: pos.x - dims.width / 2,
        y: pos.y - dims.height / 2,
      },
      width: dims.width,
    };
  });

  const edges = rawEdges.map((edge) => ({
    ...edge,
    type: "smoothstep",
    animated: false,
    markerEnd: { type: "arrowclosed" },
  }));

  return { nodes, edges };
}
