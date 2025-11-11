
// src/components/AskForm.jsx
import React, { useState } from "react";

export default function AskForm({ onAsk, loading }) {
  const [q, setQ] = useState("");

  function submit(e) {
    e?.preventDefault();
    if (!q.trim()) return;
    onAsk(q.trim());
    setQ("");
  }

  return (
    <form onSubmit={submit} className="flex gap-3 items-center">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Ask the graph (e.g. What is AI?)"
        className="flex-1 px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className={`px-4 py-2 rounded-xl text-white ${loading ? "bg-blue-300" : "bg-blue-600 hover:bg-blue-700"}`}
        disabled={loading}
      >
        {loading ? "Asking..." : "Ask"}
      </button>
    </form>
  );
}
