

import React, { useRef, useEffect } from "react";
import ForceGraph2D from "react-force-graph-2d";

function KnowledgeGraph({ nodes = [], edges = [] }) {
  const fgRef = useRef();

  // Format data
  const graphData = {
    nodes: nodes.map((n) => ({
      id: n.id?.toString() || n.title,
      name: n.title || "Untitled",
    })),
    links: edges.map((e) => ({
      source: e.source?.toString(),
      target: e.target?.toString(),
      label: e.relation || "related",
    })),
  };

  // Adjust layout forces
  useEffect(() => {
    if (fgRef.current) {
      const fg = fgRef.current;
      fg.d3Force("charge").strength(-250);
      fg.d3Force("link").distance(120);
    }
  }, [nodes, edges]);

  return (
    <div
      style={{
        width: "100%",
        height: "80vh",
        background: "#0b132b",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.4)",
      }}
    >
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        nodeLabel={(node) => `💡 ${node.name}`}
        linkDirectionalArrowLength={4}
        linkDirectionalArrowRelPos={1}
        linkColor={() => "#5bc0be"}
        linkWidth={1.5}
        nodeAutoColorBy="group"

        // Node rendering costomization
        nodeCanvasObject={(node, ctx, globalScale) => {
          const label = node.name;
          const fontSize = 12 / globalScale;
          ctx.font = `${fontSize}px Sans-Serif`;
          const textWidth = ctx.measureText(label).width;
          const backgroundDimensions = [textWidth, fontSize].map(
            (n) => n + fontSize * 0.6
          );

          ctx.fillStyle = "rgba(90, 200, 250, 0.2)";
          ctx.fillRect(
            node.x - backgroundDimensions[0] / 2,
            node.y - backgroundDimensions[1] / 2,
            ...backgroundDimensions
          );

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fff";
          ctx.fillText(label, node.x, node.y);
        }}
        onNodeHover={(node) => {
          if (node) document.body.style.cursor = "pointer";
          else document.body.style.cursor = "default";
        }}
      />
    </div>
  );
}

export default KnowledgeGraph;
