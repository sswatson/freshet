import type { Edge as SvelteFlowEdge, Node as SvelteFlowNode } from "@xyflow/svelte";

export interface GraphBindings {
  get(key: string): unknown;
  on?(event: string, callback: () => void): void;
  off?(event: string, callback: () => void): void;
}

export interface GraphSchemaColumn {
  name: string;
  dtype: string;
}

export interface GraphNodeDetails {
  artifact_status?: string;
  return_annotation?: string;
  artifact_type?: string;
  serializer_key?: string;
  cache_entry_count?: number;
  last_elapsed_seconds?: number;
  cache_created_at?: string;
  path?: string;
  extension?: string;
  mime_type?: string;
  size_bytes?: number;
  row_count?: number;
  file_count?: number;
  directory_count?: number;
  item_count?: number;
  source_error?: string;
  summary_error?: string;
  source_code?: string;
  preview?: string;
  schema?: GraphSchemaColumn[];
  [key: string]: unknown;
}

export interface GraphNodeData {
  label: string;
  nodeType: string;
  typeLabel?: string;
  docstring?: string;
  inputs?: string[];
  details?: GraphNodeDetails;
  runtimeStatus?: string;
  runtimeRunning?: boolean;
  runtimeElapsedSeconds?: number;
  runtimeError?: string;
  [key: string]: unknown;
}

export interface RawGraphNode {
  id: string;
  type?: string;
  data: GraphNodeData;
  [key: string]: unknown;
}

export interface RawGraphEdge {
  id: string;
  source: string;
  target: string;
  [key: string]: unknown;
}

export type GraphNode = SvelteFlowNode<GraphNodeData>;
export type GraphEdge = SvelteFlowEdge;

export interface RuntimeNodeStatus {
  name?: string;
  status?: string;
  running?: boolean;
  elapsed_seconds?: number;
  error?: string;
  [key: string]: unknown;
}

export type RuntimeNodeStatusMap = Record<string, RuntimeNodeStatus>;

export type ColorMode = "light" | "dark";
export type DetailsTab = "summary" | "schema" | "preview" | "code";
