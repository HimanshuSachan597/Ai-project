// src/components/ThemeToggle.jsx
import React from "react";

export default function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-3 py-2 rounded-xl border bg-white hover:shadow"
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
