
import React, { useRef, useEffect } from "react";
import CytoscapeComponent from "react-cytoscapejs";
import cytoscape from "cytoscape";
import coseBilkent from "cytoscape-cose-bilkent";

// register layout plugin
cytoscape.use(coseBilkent);

export default function GraphCanvas({ elements, onSelect }) {
  const cyRef = useRef(null);

  useEffect(() => {
    const cy = cyRef.current?.cy;
    if (!cy) return;

    cy.on("tap", "node", (evt) => {
      const node = evt.target;
      onSelect && onSelect(node.data());
    });

    // simple style
    cy.style()
      .selector("node")
      .style({
        "background-color": "#3b82f6",
        label: "data(label)",
        color: "#fff",
        "text-valign": "center",
        "text-halign": "center",
        "text-outline-color": "#2563eb",
        "text-outline-width": 4,
        "font-size": 12,
        "width": "label",
        "height": "label",
        "padding": "10px"
      })
      .selector("edge")
      .style({
        "curve-style": "bezier",
        "target-arrow-shape": "triangle",
        "target-arrow-color": "#9ca3af",
        width: 2,
        "line-color": "#9ca3af",
        label: "data(label)",
        "font-size": 10,
        "text-rotation": "autorotate",
        "text-margin-y": -8,
      })
      .update();

    // fit after elements change
    cy.fit(50);
  }, [elements, onSelect]);

  // cytoscape expects elements array or collection
  return (
    <div className="w-full h-[70vh] border rounded-xl overflow-hidden bg-white shadow">
      <CytoscapeComponent
        elements={elements}
        style={{ width: "100%", height: "100%" }}
        cy={(cy) => {
          cyRef.current = { cy };
        }}
        layout={{ name: "cose-bilkent", animate: true }}
      />
    </div>
  );
}
