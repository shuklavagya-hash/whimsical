import React from "react";
import { motion } from "framer-motion";

export default function PolaroidCard({ photo, caption, tilt = -3 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: tilt - 6 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="bg-white rounded-md shadow-float p-3 pb-10 w-64 sm:w-72 mx-auto"
      data-testid="polaroid-card"
    >
      <div className="w-full aspect-square overflow-hidden bg-cream border border-border/60">
        {photo ? (
          <img src={photo} alt="Memory" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-mutedInk/60 font-handwriting text-2xl">
            your memory
          </div>
        )}
      </div>
      <p
        className="mt-4 font-handwriting text-2xl text-charcoal leading-tight text-center px-2 break-words"
        data-testid="polaroid-caption"
      >
        {caption || "\u00a0"}
      </p>
    </motion.div>
  );
}
