'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { KNOWLEDGE_GRAPH_NODES, KNOWLEDGE_GRAPH_EDGES } from '@/lib/constants';
import { logger } from '@/lib/logger';

interface Node {
  id: string;
  label: string;
  category: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const categoryColors: Record<string, string> = {
  core: 'text-primary border-primary/30 bg-primary-muted',
  ai: 'text-accent border-accent/30 bg-accent-muted',
  platform: 'text-[#a78bfa] border-[#a78bfa]/30 bg-[#a78bfa]/10',
};

export function KnowledgeGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragNode = useRef<string | null>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) {
      logger.warn('Knowledge graph container not found', 'KnowledgeGraph');
      return;
    }
    logger.debug('Knowledge graph initialized', 'KnowledgeGraph', {
      nodes: KNOWLEDGE_GRAPH_NODES.length,
      edges: KNOWLEDGE_GRAPH_EDGES.length,
    });
    const w = containerRef.current.offsetWidth;
    const h = containerRef.current.offsetHeight;
    const cx = w / 2;
    const cy = h / 2;

    const positions: Record<string, { x: number; y: number }> = {
      ai: { x: cx, y: cy - 20 },
      llm: { x: cx - 90, y: cy - 80 },
      agent: { x: cx + 90, y: cy - 80 },
      mcp: { x: cx + 130, y: cy + 20 },
      rag: { x: cx - 130, y: cy + 20 },
      memory: { x: cx, y: cy + 80 },
      android: { x: cx - 150, y: cy - 20 },
      architecture: { x: cx + 150, y: cy - 20 },
    };

    setNodes(
      KNOWLEDGE_GRAPH_NODES.map((n) => ({
        ...n,
        ...(positions[n.id] || { x: cx, y: cy }),
        vx: 0,
        vy: 0,
      }))
    );
  }, []);

  function handleMouseDown(id: string, e: React.MouseEvent) {
    setIsDragging(true);
    dragNode.current = id;
    const node = nodes.find((n) => n.id === id);
    if (node) {
      dragOffset.current = { x: e.clientX - node.x, y: e.clientY - node.y };
      logger.debug(`Dragging node: ${node.label}`, 'KnowledgeGraph');
    }
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (!isDragging || !dragNode.current) return;
    setNodes((prev) =>
      prev.map((n) =>
        n.id === dragNode.current
          ? { ...n, x: e.clientX - dragOffset.current.x, y: e.clientY - dragOffset.current.y }
          : n
      )
    );
  }

  function handleMouseUp() {
    setIsDragging(false);
    dragNode.current = null;
  }

  const edgeSet = new Set(KNOWLEDGE_GRAPH_EDGES.map((e) => `${e.from}-${e.to}`));

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Knowledge Graph</h2>
          <p className="text-sm text-muted-foreground">
            Explore connections across AI engineering concepts
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full h-[400px] rounded-xl border border-border bg-surface overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* SVG Edges */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {nodes.length > 0 &&
              KNOWLEDGE_GRAPH_EDGES.map((edge) => {
                const from = nodes.find((n) => n.id === edge.from);
                const to = nodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={
                      hoveredNode && (edge.from === hoveredNode || edge.to === hoveredNode)
                        ? 'rgba(59, 130, 246, 0.3)'
                        : 'rgba(39, 39, 42, 0.4)'
                    }
                    strokeWidth={hoveredNode && (edge.from === hoveredNode || edge.to === hoveredNode) ? 1.5 : 0.8}
                    className="transition-all duration-300"
                  />
                );
              })}
          </svg>

          {/* Nodes */}
          {nodes.map((node) => {
            const isHovered = hoveredNode === node.id;
            const connectedEdges = KNOWLEDGE_GRAPH_EDGES.filter(
              (e) => e.from === node.id || e.to === node.id
            );

            return (
              <Link
                key={node.id}
                href={`/knowledge?tag=${node.label.toLowerCase()}`}
                style={{ position: 'absolute', left: node.x, top: node.y, transform: 'translate(-50%, -50%)' }}
                className={`group cursor-pointer ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                onMouseDown={(e) => handleMouseDown(node.id, e)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div
                  className={`
                    px-3 py-1.5 rounded-full border text-xs font-medium
                    transition-all duration-300 whitespace-nowrap
                    ${categoryColors[node.category] || categoryColors.core}
                    ${isHovered ? 'scale-110 shadow-lg' : 'scale-100'}
                  `}
                >
                  {node.label}
                </div>
              </Link>
            );
          })}

          {/* Hint */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground/50">
            Drag nodes to explore connections
          </div>
        </div>
      </div>
    </section>
  );
}
