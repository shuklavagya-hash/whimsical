import React from "react";
import { motion } from "framer-motion";

export default function NoteCard({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
      className="w-72 sm:w-96 mx-auto rounded-3xl bg-butter/70 border border-butter shadow-soft p-6 sm:p-8 grain-overlay"
      data-testid="note-card"
    >
      <p className="font-handwriting text-2xl sm:text-3xl leading-snug text-charcoal whitespace-pre-wrap break-words">
        {text || "..."}
      </p>
    </motion.div>
  );
}
