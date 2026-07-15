import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Flower2, HeartHandshake, Music4 } from "lucide-react";
import BouquetPreview from "../components/BouquetPreview";

const DEMO_FLOWERS = [
  { type: "rose", color: "#F48FA0" },
  { type: "tulip", color: "#F8B4C4" },
  { type: "sunflower", color: "#F5C445" },
  { type: "cherry-blossom", color: "#FFC8DD" },
  { type: "hibiscus", color: "#FF8FA3" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <header className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-2" data-testid="home-logo">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blush to-peach flex items-center justify-center shadow-soft">
            <Flower2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-serif text-2xl tracking-tight">Whimsy</span>
        </Link>
        <Link
          to="/create"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-5 py-2 text-sm font-medium hover:bg-charcoal/85 transition-colors"
          data-testid="nav-create-btn"
        >
          Start creating
        </Link>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-8 pb-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-border/60 px-4 py-1.5 text-xs text-mutedInk shadow-soft"
          >
            <Sparkles className="w-3.5 h-3.5 text-blush" />
            A different kind of gift
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.7 }}
            className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
          >
            Send someone
            <br />
            a <span className="italic text-blushDark">little</span> forever.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mt-6 text-lg text-mutedInk max-w-lg leading-relaxed"
          >
            Build a bouquet, tuck in a memory, hum a song, whisper a note — then
            wrap it into one link they'll open like a little secret.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link
              to="/create"
              className="inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-7 py-3.5 text-base font-medium shadow-float hover:-translate-y-0.5 transition-transform"
              data-testid="hero-start-btn"
            >
              Start creating
              <Sparkles className="w-4 h-4" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-border/60 text-charcoal px-6 py-3.5 text-base hover:bg-white/60 transition-colors"
            >
              How it works
            </a>
          </motion.div>

          <div className="mt-12 flex items-center gap-6 text-sm text-mutedInk">
            <span className="flex items-center gap-2"><HeartHandshake className="w-4 h-4" /> No signup</span>
            <span className="flex items-center gap-2"><Music4 className="w-4 h-4" /> No app</span>
            <span className="flex items-center gap-2"><Flower2 className="w-4 h-4" /> Just a link</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[420px] sm:h-[520px] rounded-[36px] bg-scene-sunset shadow-float overflow-hidden"
        >
          <div className="absolute inset-0 flex items-end justify-center pb-2">
            <BouquetPreview flowers={DEMO_FLOWERS} ribbon="blush" wrap="cream" size={420} animateEntry />
          </div>
          <div className="absolute top-6 left-6 text-charcoal/70 font-handwriting text-2xl">
            for you.
          </div>
        </motion.div>
      </section>

      <section id="how" className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="font-serif text-3xl sm:text-4xl mb-10">Four small things, one big feeling.</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { t: "A bouquet", d: "Pick flowers, wrap and ribbon — arrange as many as you like." },
            { t: "A memory", d: "One photo, one caption. That inside joke, that Tuesday." },
            { t: "A song", d: "The one you always send. Link to Spotify or YouTube." },
            { t: "A note", d: "Say the thing you'd say if they were in the room." },
          ].map((c, i) => (
            <motion.div key={c.t} whileHover={{ y: -4 }} className="rounded-3xl bg-white border border-border/60 p-6 shadow-soft">
              <div className="text-mutedInk text-xs tracking-widest uppercase">Step {i + 1}</div>
              <h3 className="mt-2 font-serif text-2xl">{c.t}</h3>
              <p className="mt-2 text-mutedInk leading-relaxed text-sm">{c.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-7 py-3.5 font-medium shadow-float hover:-translate-y-0.5 transition-transform"
            data-testid="cta-start-btn"
          >
            Make one now
            <Sparkles className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-mutedInk border-t border-border/50">
        Made with a soft heart. Whimsy · {new Date().getFullYear()}
      </footer>
    </div>
  );
}