import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";
import GiftBoxReveal from "../components/GiftBoxReveal";
import { fetchGift } from "../lib/firebase";
import { RIBBONS } from "../lib/presets";

export default function GiftReveal() {
  const { id } = useParams();
  const [gift, setGift] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let mounted = true;
    fetchGift(id)
      .then((g) => { if (mounted) { setGift(g); setStatus("ready"); } })
      .catch(() => { if (mounted) setStatus("error"); });
    return () => { mounted = false; };
  }, [id]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
          <Flower2 className="w-8 h-8 text-blush" />
        </motion.div>
      </div>
    );
  }

  if (status === "error" || !gift) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream p-6">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-3xl mb-2">This gift can't be found.</h1>
          <p className="text-mutedInk mb-6">The link may be mistyped, or the gift may no longer be around.</p>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-5 py-2.5 text-sm" data-testid="reveal-home-link">
            Make one yourself
          </Link>
        </div>
      </div>
    );
  }

  const ribbonMeta = RIBBONS.find((r) => r.id === gift.bouquet?.ribbon) || RIBBONS[0];
  return <GiftBoxReveal gift={gift} ribbonColor={ribbonMeta.color} />;
}