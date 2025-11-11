

// src/components/SubnodePanel.jsx
import React, { useState, useEffect } from "react";

export default function SubnodePanel({ node, onCreate }) {
  const [text, setText] = useState("");

  useEffect(() => {
    setText("");
  }, [node]);

  if (!node) {
    return (
      <div className="p-4 rounded-xl border bg-white shadow">
        <h3 className="font-semibold">Select a node to create subnode</h3>
        <p className="text-sm text-gray-500">Click any node on the graph to start.</p>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl border bg-white shadow">
      <h3 className="font-semibold mb-2">Selected: <span className="text-blue-600">{node.label}</span></h3>
      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write subnode text..."
        className="w-full border rounded p-2 mb-3"
      />
      <div className="flex gap-2">
        <button
          onClick={() => onCreate(node.id, text)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          disabled={!text.trim()}
        >
          Create Subnode
        </button>
      </div>
    </div>
  );
}
