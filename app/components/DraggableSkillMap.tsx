"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

const initialNodes = [
  { name: "Ruby on Rails", x: 48, y: 12 },
  { name: "AWS", x: 78, y: 22 },
  { name: "TypeScript", x: 35, y: 37 },
  { name: "Node.js", x: 58, y: 43 },
  { name: "React", x: 88, y: 48 },
  { name: "Docker", x: 42, y: 67 },
  { name: "PostgreSQL", x: 76, y: 72 },
  { name: "Python", x: 12, y: 76 },
  { name: "Redis", x: 50, y: 89 },
];

const connections = [
  [0, 2], [0, 1], [2, 3], [2, 5], [3, 4],
  [3, 6], [5, 7], [5, 8], [6, 8], [1, 4],
];

export default function DraggableSkillMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState(initialNodes);
  const [dragging, setDragging] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationFrame = 0;
    const startTime = performance.now();

    function animate(now: number) {
      setElapsedTime((now - startTime) / 1000);
      animationFrame = requestAnimationFrame(animate);
    }

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const displayedNodes = nodes.map((node, index) => {
    if (dragging === index) return node;

    return {
      ...node,
      x: node.x + Math.sin(elapsedTime * 0.55 + index * 1.7) * 1.15,
      y: node.y + Math.cos(elapsedTime * 0.45 + index * 1.3) * 0.9,
    };
  });

  function moveNode(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragging === null || !mapRef.current) return;

    const bounds = mapRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    setNodes((currentNodes) =>
      currentNodes.map((node, index) =>
        index === dragging
          ? { ...node, x: Math.min(94, Math.max(6, x)), y: Math.min(94, Math.max(6, y)) }
          : node,
      ),
    );
  }

  function startDragging(event: ReactPointerEvent<HTMLButtonElement>, index: number) {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(index);
  }

  return (
    <div
      className={`skill-map${dragging !== null ? " is-dragging" : ""}`}
      ref={mapRef}
      onPointerMove={moveNode}
      onPointerUp={() => setDragging(null)}
      onPointerCancel={() => setDragging(null)}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {connections.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={displayedNodes[from].x}
            y1={displayedNodes[from].y}
            x2={displayedNodes[to].x}
            y2={displayedNodes[to].y}
          />
        ))}
      </svg>

      {displayedNodes.map((node, index) => (
        <button
          className="skill-node"
          type="button"
          key={node.name}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          onPointerDown={(event) => startDragging(event, index)}
          aria-label={`${node.name}をドラッグして移動`}
        >
          {node.name}
        </button>
      ))}
    </div>
  );
}
