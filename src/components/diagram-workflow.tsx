import { useId } from 'react';

import { cn } from '@/lib/utils';

export interface DiagramWorkflowProps {
  chart: string;
  title?: string;
  className?: string;
}

type Direction = 'TD' | 'LR';

interface ParsedNode {
  id: string;
  label: string;
}

interface ParsedEdge {
  from: string;
  to: string;
  label?: string;
}

interface ParsedDiagram {
  direction: Direction;
  nodes: ParsedNode[];
  edges: ParsedEdge[];
}

interface PositionedNode extends ParsedNode {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
  level: number;
}

const NODE_TOKEN_RE =
  /^([A-Za-z0-9_-]+)(?:\[\s*"([^"]*)"\s*\]|\[\s*([^\]]+)\s*\]|\(\s*"([^"]*)"\s*\)|\(\s*([^)]+)\s*\))?$/;

function parseNodeToken(token: string): ParsedNode | null {
  const trimmed = token.trim();
  if (!trimmed) return null;
  const match = NODE_TOKEN_RE.exec(trimmed);
  if (!match) return null;
  const id = match[1];
  const label = (match[2] ?? match[3] ?? match[4] ?? match[5] ?? id).trim();
  return { id, label: label || id };
}

function upsertNode(map: Map<string, ParsedNode>, order: string[], node: ParsedNode) {
  const existing = map.get(node.id);
  if (!existing) {
    map.set(node.id, node);
    order.push(node.id);
    return;
  }
  if (existing.label === existing.id && node.label !== node.id) {
    map.set(node.id, { ...existing, label: node.label });
  }
}

export function parseWorkflowChart(chart: string): ParsedDiagram {
  let direction: Direction = 'TD';
  const nodeMap = new Map<string, ParsedNode>();
  const nodeOrder: string[] = [];
  const edges: ParsedEdge[] = [];

  for (const rawLine of chart.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('%%')) continue;

    const headerMatch = /^(?:graph|flowchart)\s+(TD|TB|LR)\b/i.exec(line);
    if (headerMatch) {
      direction = headerMatch[1].toUpperCase() === 'LR' ? 'LR' : 'TD';
      continue;
    }

    if (/^(?:subgraph|end|style|classDef|class|linkStyle)\b/i.test(line)) {
      continue;
    }

    // Support `A --> B`, `A -->|label| B`, `A -- label --> B`, and chained edges.
    const arrowRe = /\s*(?:-->\s*\|([^|]*)\||--\s+([^->]+?)\s+-->|-->)\s*/g;
    const arrows = [...line.matchAll(arrowRe)];

    if (arrows.length > 0) {
      const segments: string[] = [];
      let cursor = 0;
      for (const match of arrows) {
        const idx = match.index ?? 0;
        segments.push(line.slice(cursor, idx));
        cursor = idx + match[0].length;
      }
      segments.push(line.slice(cursor));

      for (let i = 0; i < arrows.length; i++) {
        const fromNode = parseNodeToken(segments[i]);
        const toNode = parseNodeToken(segments[i + 1]);
        if (!fromNode || !toNode) continue;
        upsertNode(nodeMap, nodeOrder, fromNode);
        upsertNode(nodeMap, nodeOrder, toNode);
        const edgeLabel = (arrows[i][1] ?? arrows[i][2])?.trim();
        edges.push({
          from: fromNode.id,
          to: toNode.id,
          ...(edgeLabel ? { label: edgeLabel } : {}),
        });
      }
      continue;
    }

    const standalone = parseNodeToken(line);
    if (standalone) {
      upsertNode(nodeMap, nodeOrder, standalone);
    }
  }

  return {
    direction,
    nodes: nodeOrder.map((id) => nodeMap.get(id)!),
    edges,
  };
}

function wrapLabel(label: string, maxChars = 24): string[] {
  if (label.length <= maxChars) return [label];
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function layoutWorkflow(parsed: ParsedDiagram): {
  nodes: PositionedNode[];
  edges: Array<ParsedEdge & { fromNode: PositionedNode; toNode: PositionedNode }>;
  width: number;
  height: number;
} {
  const { direction, nodes, edges } = parsed;
  if (nodes.length === 0) {
    return { nodes: [], edges: [], width: 0, height: 0 };
  }

  const levels = new Map<string, number>();
  for (const node of nodes) {
    levels.set(node.id, 0);
  }

  // Relax longest topological path up to |V| - 1 times (cycle-safe).
  for (let i = 0; i < nodes.length; i++) {
    let changed = false;
    for (const edge of edges) {
      const nextLevel = (levels.get(edge.from) ?? 0) + 1;
      if (nextLevel > (levels.get(edge.to) ?? 0) && nextLevel < nodes.length) {
        levels.set(edge.to, nextLevel);
        changed = true;
      }
    }
    if (!changed) break;
  }

  const groups = new Map<number, ParsedNode[]>();
  for (const node of nodes) {
    const level = levels.get(node.id) ?? 0;
    const list = groups.get(level) ?? [];
    list.push(node);
    groups.set(level, list);
  }

  const paddingX = 24;
  const paddingY = 24;
  const gapCross = 24;
  const gapMain = 38;
  const lineHeight = 16;

  const sized = new Map<string, { width: number; height: number; lines: string[]; level: number }>();
  for (const node of nodes) {
    const lines = wrapLabel(node.label);
    const maxLineLen = Math.max(...lines.map((l) => l.length));
    const width = Math.max(168, Math.min(248, maxLineLen * 7.6 + 32));
    const height = Math.max(44, lines.length * lineHeight + 24);
    sized.set(node.id, { width, height, lines, level: levels.get(node.id) ?? 0 });
  }

  const sortedLevels = [...groups.keys()].sort((a, b) => a - b);
  const positionedMap = new Map<string, PositionedNode>();

  if (direction === 'TD') {
    const rowWidths = sortedLevels.map((lvl) => {
      const group = groups.get(lvl)!;
      const total = group.reduce((sum, n) => sum + sized.get(n.id)!.width, 0);
      return total + gapCross * Math.max(0, group.length - 1);
    });
    const maxContentWidth = Math.max(...rowWidths, 240);
    let currentY = paddingY;

    for (const lvl of sortedLevels) {
      const group = groups.get(lvl)!;
      const rowHeight = Math.max(...group.map((n) => sized.get(n.id)!.height));
      const rowWidth =
        group.reduce((sum, n) => sum + sized.get(n.id)!.width, 0) + gapCross * Math.max(0, group.length - 1);
      let currentX = paddingX + (maxContentWidth - rowWidth) / 2;

      for (const node of group) {
        const meta = sized.get(node.id)!;
        positionedMap.set(node.id, {
          ...node,
          x: currentX,
          y: currentY + (rowHeight - meta.height) / 2,
          width: meta.width,
          height: meta.height,
          lines: meta.lines,
          level: meta.level,
        });
        currentX += meta.width + gapCross;
      }

      currentY += rowHeight + gapMain;
    }

    const totalWidth = maxContentWidth + paddingX * 2;
    const totalHeight = currentY - gapMain + paddingY;
    const positionedNodes = nodes.map((n) => positionedMap.get(n.id)!);
    const resolvedEdges = edges
      .map((e) => ({
        ...e,
        fromNode: positionedMap.get(e.from)!,
        toNode: positionedMap.get(e.to)!,
      }))
      .filter((e) => Boolean(e.fromNode && e.toNode));

    return { nodes: positionedNodes, edges: resolvedEdges, width: totalWidth, height: totalHeight };
  }

  const colHeights = sortedLevels.map((lvl) => {
    const group = groups.get(lvl)!;
    const total = group.reduce((sum, n) => sum + sized.get(n.id)!.height, 0);
    return total + gapCross * Math.max(0, group.length - 1);
  });
  const maxContentHeight = Math.max(...colHeights, 120);
  let currentX = paddingX;

  for (const lvl of sortedLevels) {
    const group = groups.get(lvl)!;
    const colWidth = Math.max(...group.map((n) => sized.get(n.id)!.width));
    const colHeight =
      group.reduce((sum, n) => sum + sized.get(n.id)!.height, 0) + gapCross * Math.max(0, group.length - 1);
    let currentY = paddingY + (maxContentHeight - colHeight) / 2;

    for (const node of group) {
      const meta = sized.get(node.id)!;
      positionedMap.set(node.id, {
        ...node,
        x: currentX + (colWidth - meta.width) / 2,
        y: currentY,
        width: meta.width,
        height: meta.height,
        lines: meta.lines,
        level: meta.level,
      });
      currentY += meta.height + gapCross;
    }

    currentX += colWidth + gapMain;
  }

  const totalWidth = currentX - gapMain + paddingX;
  const totalHeight = maxContentHeight + paddingY * 2;
  const positionedNodes = nodes.map((n) => positionedMap.get(n.id)!);
  const resolvedEdges = edges
    .map((e) => ({
      ...e,
      fromNode: positionedMap.get(e.from)!,
      toNode: positionedMap.get(e.to)!,
    }))
    .filter((e) => Boolean(e.fromNode && e.toNode));

  return { nodes: positionedNodes, edges: resolvedEdges, width: totalWidth, height: totalHeight };
}

export function DiagramWorkflow({ chart, title, className }: DiagramWorkflowProps) {
  const markerId = useId();
  const parsed = parseWorkflowChart(chart);
  const layout = layoutWorkflow(parsed);

  const arrowMarkerId = `workflow-arrow-${markerId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const isHorizontal = parsed.direction === 'LR';
  const accessibleLabel = title ?? 'Workflow diagram';
  const summaryText = parsed.nodes.map((node) => node.label).join(' -> ');

  return (
    <div className={cn('overflow-hidden rounded-lg border bg-card text-card-foreground', className)}>
      {title && (
        <div className="border-b bg-muted/50 px-4 py-2">
          <h3 className="font-medium">{title}</h3>
        </div>
      )}
      <div className="p-4">
        {layout.nodes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No workflow steps to display.</p>
        ) : (
          <div className="flex justify-center overflow-x-auto">
            <svg
              role="img"
              aria-label={accessibleLabel}
              viewBox={`0 0 ${layout.width} ${layout.height}`}
              width={layout.width}
              height={layout.height}
              className="h-auto max-w-full select-none"
            >
              <title>{accessibleLabel}</title>
              <desc>{summaryText}</desc>
              <defs>
                <marker
                  id={arrowMarkerId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="fill-muted-foreground" />
                </marker>
              </defs>

              {layout.edges.map((edge, idx) => {
                const startX = isHorizontal
                  ? edge.fromNode.x + edge.fromNode.width
                  : edge.fromNode.x + edge.fromNode.width / 2;
                const startY = isHorizontal
                  ? edge.fromNode.y + edge.fromNode.height / 2
                  : edge.fromNode.y + edge.fromNode.height;
                const endX = isHorizontal ? edge.toNode.x : edge.toNode.x + edge.toNode.width / 2;
                const endY = isHorizontal ? edge.toNode.y + edge.toNode.height / 2 : edge.toNode.y;

                const pathD = isHorizontal
                  ? `M ${startX} ${startY} C ${startX + (endX - startX) * 0.5} ${startY}, ${
                      startX + (endX - startX) * 0.5
                    } ${endY}, ${endX} ${endY}`
                  : `M ${startX} ${startY} C ${startX} ${startY + (endY - startY) * 0.5}, ${endX} ${
                      startY + (endY - startY) * 0.5
                    }, ${endX} ${endY}`;

                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`}>
                    <path
                      d={pathD}
                      fill="none"
                      strokeWidth={1.75}
                      className="stroke-muted-foreground/70"
                      markerEnd={`url(#${arrowMarkerId})`}
                    />
                    {edge.label && (
                      <text
                        x={(startX + endX) / 2}
                        y={(startY + endY) / 2 - 4}
                        textAnchor="middle"
                        className="fill-muted-foreground text-[11px] font-medium"
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {layout.nodes.map((node) => {
                const textStartY = node.y + node.height / 2 - ((node.lines.length - 1) * 16) / 2;
                return (
                  <g key={node.id} data-node-id={node.id}>
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.width}
                      height={node.height}
                      rx={8}
                      ry={8}
                      strokeWidth={1.5}
                      className="fill-secondary stroke-border"
                    />
                    <text
                      x={node.x + node.width / 2}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="fill-foreground text-[13px] font-medium"
                    >
                      {node.lines.map((line, lineIdx) => (
                        <tspan key={lineIdx} x={node.x + node.width / 2} y={textStartY + lineIdx * 16}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
