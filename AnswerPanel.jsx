// src/components/AnswerPanel.jsx
import React from "react";
import { motion } from "framer-motion";

export default function AnswerPanel({ answer }) {
  if (!answer) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl bg-white shadow"
    >
      <h4 className="font-semibold mb-2">AI Answer</h4>
      <div className="prose prose-sm">
        <p>{answer}</p>
      </div>
    </motion.div>
  );
}
