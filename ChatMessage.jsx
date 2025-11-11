import React from "react";
import { motion } from "framer-motion";

export default function ChatMessage({ role, text }) {
  const isUser = role === "user";
  return (
    <motion.div
      className={`chat-msg ${isUser ? "user" : "ai"}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bubble">{text}</div>
    </motion.div>
  );
}
