import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift as GiftIcon } from "lucide-react";
import BouquetPreview from "./BouquetPreview";
import PolaroidCard from "./PolaroidCard";
import SongCard from "./SongCard";
import NoteCard from "./NoteCard";

const REVEAL_ORDER = ["bouquet", "memory", "song", "note"];

export default function GiftBoxReveal({ gift, ribbonColor }) {
  const [opened, setOpened] = useState(false);
  const [stage, setStage] = useState(0);

  const items = REVEAL_ORDER.filter((key) => {
    if (key === "bouquet") return !!gift.bouquet;
    if (key === "memory") return !!gift.memory;
    if (key === "song") return !!gift.song;
    if (key === "note") return !!gift.note;
    return false;
  });

  if (!opened) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-6 text-center">
        {gift.recipient_name && (
          <p className="font-handwriting text-3xl text-charcoal/80 mb-6">for {gift.recipient_name}</p>
        )}
        <motion.button
          onClick={() => setOpened(true)}
          whileTap={{ scale: 0.92 }}
          animate={{ y: [0, -6, 0] }}
          transition={{ y: { repeat: Infinity, duration: 2 } }}
          className="w-40 h-40 rounded-3xl flex items-center justify-center shadow-float"
          style={{ backgroundColor: ribbonColor || "#F8B4C4" }}
          data-testid="open-gift-box-btn"
        >
          <GiftIcon className="w-16 h-16 text-white" />
        </motion.button>
        <p className="mt-6 text-mutedInk text-sm">Tap to open</p>
      </div>
    );
  }

  const current = items[stage];

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-6 text-center">
        <p className="font-serif text-2xl text-charcoal/70">This gift arrived empty.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-6 py-12">
      <h1 className="font-serif text-3xl sm:text-4xl mb-10 text-center">
        A little something for you
      </h1>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
        >
          {current === "bouquet" && (
            <BouquetPreview flowers={gift.bouquet.flowers} ribbon={gift.bouquet.ribbon} wrap={gift.bouquet.wrap} size={340} animateEntry />
          )}
          {current === "memory" && (
            <PolaroidCard photo={gift.memory.photo} caption={gift.memory.caption} />
          )}
          {current === "song" && (
            <SongCard title={gift.song.title} artist={gift.song.artist} vibe={gift.song.vibe} link={gift.song.link} />
          )}
          {current === "note" && <NoteCard text={gift.note} />}
        </motion.div>
      </AnimatePresence>

      {stage < items.length - 1 ? (
        <button
          onClick={() => setStage((s) => Math.min(items.length - 1, s + 1))}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-6 py-2.5 text-sm font-medium hover:bg-charcoal/85"
          data-testid="reveal-next-btn"
        >
          Next
        </button>
      ) : (
        gift.sender_name && (
          <p className="mt-10 font-handwriting text-2xl text-charcoal/70">— with love, {gift.sender_name}</p>
        )
      )}
    </div>
  );
}