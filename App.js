
// import React, { useState, useEffect, useRef } from "react";
// import ForceGraph2D from "react-force-graph-2d";
// import "./App.css";

// function App() {
//   const [nodes, setNodes] = useState([]);
//   const [edges, setEdges] = useState([]);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const fgRef = useRef();

//   // Fetch Graph (Nodes + Edges)
//   useEffect(() => {
//     async function fetchGraph() {
//       try {
//         const [nodeRes, edgeRes] = await Promise.all([
//           fetch("http://127.0.0.1:8000/api/nodes/"),
//           fetch("http://127.0.0.1:8000/api/edges/"),
//         ]);

//         const nodeData = await nodeRes.json();
//         const edgeData = await edgeRes.json();

//         setNodes(nodeData || []);
//         setEdges(edgeData || []);

//         // Auto zoom fit
//         setTimeout(() => fgRef.current?.zoomToFit(400, 50), 400);
//       } catch (err) {
//         console.error("Graph fetch error:", err);
//       }
//     }

//     fetchGraph();
//   }, []);

//   //  Handle Chat Send
//   const handleSend = async () => {
//     if (!input.trim()) return;
//     const newMsg = { role: "user", text: input };
//     setMessages((prev) => [...prev, newMsg]);
//     setInput("");

//     try {
//       const res = await fetch("http://127.0.0.1:8000/api/ask-gemini/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ question: newMsg.text }),
//       });

//       const data = await res.json();
//       const aiMsg = {
//         role: "ai", // AI mag show in UI
//         text: data?.node?.content || "No AI response received.",
//       };
//       setMessages((prev) => [...prev, aiMsg]);

//       // Refresh graph after AI creates new nodes
//       const [nodesRes, edgesRes] = await Promise.all([
//         fetch("http://127.0.0.1:8000/api/nodes/"),
//         fetch("http://127.0.0.1:8000/api/edges/"),
//       ]);
//       setNodes(await nodesRes.json());
//       setEdges(await edgesRes.json());
//       setTimeout(() => fgRef.current?.zoomToFit(400, 50), 500);
//     } catch (err) {
//       console.error("Chat send error:", err);
//     }
//   };

//   const graphData = {
//     nodes: nodes.map((n) => ({
//       id: n.id,
//       name: n.title,
//       val: 5,
//     })),
//     links: edges.map((e) => ({
//       source: e.source,
//       target: e.target,
//       label: e.relation,
//     })),
//   };

//   return (
//     <div className="app-container">
//       {/* ==== LEFT PANEL: GRAPH ==== */}
//       <div className="graph-panel">
//         <h2 className="title">🧩 Knowledge Graph</h2>
//         <ForceGraph2D
//           ref={fgRef}
//           graphData={graphData}
//           nodeLabel="name"
//           nodeAutoColorBy="group"
//           backgroundColor="#1a1420ff"
//           linkColor={() => "rgba(234, 215, 11, 0.4)"}
//           linkDirectionalParticles={2}
//           linkDirectionalParticleSpeed={0.005}
//           nodeCanvasObject={(node, ctx) => {
//             const label = node.name;
//             const fontSize = 12;
//             ctx.font = `${fontSize}px Sans-Serif`;
//             const textWidth = ctx.measureText(label).width;
//             const bckgDimensions = [textWidth + 10, fontSize + 6];
//             ctx.fillStyle = "rgba(255,255,255,0.1)";
//             ctx.fillRect(
//               node.x - bckgDimensions[0] / 2,
//               node.y - bckgDimensions[1] / 2,
//               bckgDimensions[0],
//               bckgDimensions[1]
//             );
//             ctx.textAlign = "center";
//             ctx.textBaseline = "middle";
//             ctx.fillStyle = "#a0c4ff";
//             ctx.fillText(label, node.x, node.y);
//           }}
//           width={window.innerWidth * 0.65}
//           height={window.innerHeight * 0.95}
//         />
//       </div>

//       {/* ==== RIGHT PANEL: CHAT ==== */}
//       <div className="chat-panel">
//         <h2 className="title">🤖 Gemini AI Assistant</h2>
//         <div className="chat-box">
//           {messages.length === 0 ? (
//             <p className="placeholder">👋 Start chatting with Gemini AI...</p>
//           ) : (
//             messages.map((msg, idx) => (
//               <div key={idx} className={`msg ${msg.role}`}>
//                 {msg.text}
//               </div>
//             ))
//           )}
//         </div>

//         <div className="chat-input">
//           <input
//             type="text"
//             placeholder="Ask me anything..."
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           />
//           <button onClick={handleSend}>➤</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";
import "./App.css";

function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const fgRef = useRef();

  // Fetch Graph (Nodes + Edges)
  useEffect(() => {
    async function fetchGraph() {
      try {
        const [nodeRes, edgeRes] = await Promise.all([
          fetch("http://127.0.0.1:8000/api/nodes/"),
          fetch("http://127.0.0.1:8000/api/edges/"),
        ]);

        const nodeData = await nodeRes.json();
        const edgeData = await edgeRes.json();

        setNodes(nodeData || []);
        setEdges(edgeData || []);

        setTimeout(() => fgRef.current?.zoomToFit(400, 50), 400);
      } catch (err) {
        console.error("Graph fetch error:", err);
      }
    }
    fetchGraph();
  }, []);

  // Chat Send
  const handleSend = async () => {
    if (!input.trim()) return;
    const newMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/ask-gemini/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: newMsg.text }),
      });

      const data = await res.json();
      const aiMsg = {
        role: "ai",
        text: data?.node?.content || "No AI response received.",
      };
      setMessages((prev) => [...prev, aiMsg]);

      const [nodesRes, edgesRes] = await Promise.all([
        fetch("http://127.0.0.1:8000/api/nodes/"),
        fetch("http://127.0.0.1:8000/api/edges/"),
      ]);
      setNodes(await nodesRes.json());
      setEdges(await edgesRes.json());
      setTimeout(() => fgRef.current?.zoomToFit(400, 50), 500);
    } catch (err) {
      console.error("Chat send error:", err);
    }
  };

  const graphData = {
    nodes: nodes.map((n) => ({
      id: n.id,
      name: n.title,
      val: 5,
    })),
    links: edges.map((e) => ({
      source: e.source,
      target: e.target,
      label: e.relation,
    })),
  };

  useEffect(() => {
    if (fgRef.current) {
      const fg = fgRef.current;
      fg.d3Force("charge").strength(-600); // repel more (no overlap)
      fg.d3Force("link").distance(200); // more space between nodes
    }
  }, [nodes, edges]);

  return (
    <div className="app-container">
      {/* ==== LEFT PANEL: GRAPH ==== */}
      <div className="graph-panel">
        <h2 className="title">🧩 Knowledge Graph</h2>
        <ForceGraph2D
          ref={fgRef}
          graphData={graphData}
          backgroundColor="#0b132b"
          linkColor={() => "rgba(255, 255, 255, 0.4)"}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={0.005}
          nodeAutoColorBy="group"
          nodeCanvasObject={(node, ctx, globalScale) => {
            // Draw circular node
            const radius = 6;
            ctx.beginPath();
            ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);
            ctx.fillStyle = "#00b4d8";
            ctx.fill();
            ctx.strokeStyle = "#48cae4";
            ctx.stroke();

            // Draw label below circle
            const label = node.name;
            const fontSize = 12 / globalScale;
            ctx.font = `${fontSize}px Sans-Serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.fillStyle = "#caf0f8";
            ctx.fillText(label, node.x, node.y + radius + 3);
          }}
          onNodeHover={(node) => {
            document.body.style.cursor = node ? "pointer" : "default";
          }}
          width={window.innerWidth * 0.65}
          height={window.innerHeight * 0.95}
        />
      </div>

      {/* ==== RIGHT PANEL: CHAT ==== */}
      <div className="chat-panel">
        <h2 className="title">🤖 Gemini AI Assistant</h2>
        <div className="chat-box">
          {messages.length === 0 ? (
            <p className="placeholder">👋 Start chatting with Gemini AI...</p>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`msg ${msg.role}`}>
                {msg.text}
              </div>
            ))
          )}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend}>➤</button>
        </div>
      </div>
    </div>
  );
}

export default App;
