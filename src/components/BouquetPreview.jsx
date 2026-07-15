import React from "react";
import { motion } from "framer-motion";
import { FlowerSvg } from "./flowers/FlowerSvg";
import { RIBBONS, WRAPS } from "../lib/presets";

/**
 * Fan-shaped bouquet. All flowers converge at a single point (the tie),
 * and are rotated symmetrically around that point based on their index.
 * Wrap and ribbon render as SVG shapes underneath.
 */
export default function BouquetPreview({
  flowers = [],
  ribbon = "blush",
  wrap = "cream",
  size = 380,
  animateEntry = false,
}) {
  const ribbonMeta = RIBBONS.find((r) => r.id === ribbon) || RIBBONS[0];
  const wrapMeta = WRAPS.find((w) => w.id === wrap) || WRAPS[0];

  // Fan spread config
  const count = flowers.length;
  const spread = Math.min(110, 22 + count * 8); // total angle in degrees
  const step = count > 1 ? spread / (count - 1) : 0;
  const startAngle = -spread / 2;

  // Bouquet center-bottom is the convergence point
  // We'll place flowers on a circle around that anchor.
  // Stem length (in the SVG world) = 100. Flowers get taller with size.
  const anchorX = size / 2;
  const anchorY = size * 0.92; // just above the ribbon
  const stemLength = size * 0.72;
  const flowerWidth = size * 0.32;

  return (
    <div
      className="relative select-none"
      style={{ width: size, height: size }}
      data-testid="bouquet-preview"
    >
      {/* WRAP (paper cone) */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0"
        width={size}
        height={size}
        aria-hidden="true"
      >
        {/* Cone paper wrap */}
        <path
          d={`M60 ${anchorSvg(size, anchorY) - 15} L100 200 L140 ${anchorSvg(size, anchorY) - 15} Q120 ${anchorSvg(size, anchorY) - 5} 100 ${anchorSvg(size, anchorY) - 5} Q80 ${anchorSvg(size, anchorY) - 5} 60 ${anchorSvg(size, anchorY) - 15} Z`}
          fill={wrapMeta.color}
          stroke={wrapMeta.edge}
          strokeWidth="1.2"
        />
        {/* subtle inner fold */}
        <path
          d={`M100 200 L80 ${anchorSvg(size, anchorY) - 8}`}
          stroke={wrapMeta.edge}
          strokeWidth="0.8"
          opacity="0.7"
        />
        <path
          d={`M100 200 L120 ${anchorSvg(size, anchorY) - 8}`}
          stroke={wrapMeta.edge}
          strokeWidth="0.8"
          opacity="0.7"
        />
      </svg>

      {/* FLOWERS (each rotated around the anchor) */}
      <div className="absolute inset-0">
        {flowers.map((f, i) => {
          const angle = count === 1 ? 0 : startAngle + step * i;
          return (
            <motion.div
              key={`${f.type}-${i}-${f.color}`}
              initial={animateEntry ? { opacity: 0, y: 40, scale: 0.6 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 20,
                delay: animateEntry ? 0.08 * i : 0,
              }}
              style={{
                position: "absolute",
                left: anchorX - flowerWidth / 2,
                top: anchorY - stemLength,
                width: flowerWidth,
                height: stemLength,
                transformOrigin: `50% 100%`,
                rotate: angle,
              }}
              data-testid={`bouquet-flower-${i}`}
            >
              <FlowerSvg type={f.type} color={f.color} />
            </motion.div>
          );
        })}
      </div>

      {/* RIBBON around the tie */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 pointer-events-none"
        width={size}
        height={size}
        aria-hidden="true"
      >
        {/* ribbon knot */}
        <ellipse
          cx="100"
          cy={anchorSvg(size, anchorY) + 6}
          rx="16"
          ry="8"
          fill={ribbonMeta.color}
        />
        {/* left loop */}
        <path
          d={`M100 ${anchorSvg(size, anchorY) + 4} Q80 ${anchorSvg(size, anchorY) - 4} 76 ${anchorSvg(size, anchorY) + 10} Q80 ${anchorSvg(size, anchorY) + 14} 100 ${anchorSvg(size, anchorY) + 8} Z`}
          fill={ribbonMeta.color}
        />
        {/* right loop */}
        <path
          d={`M100 ${anchorSvg(size, anchorY) + 4} Q120 ${anchorSvg(size, anchorY) - 4} 124 ${anchorSvg(size, anchorY) + 10} Q120 ${anchorSvg(size, anchorY) + 14} 100 ${anchorSvg(size, anchorY) + 8} Z`}
          fill={ribbonMeta.color}
        />
        {/* streamers */}
        <path
          d={`M96 ${anchorSvg(size, anchorY) + 10} Q92 ${anchorSvg(size, anchorY) + 24} 88 ${anchorSvg(size, anchorY) + 32}`}
          stroke={ribbonMeta.color}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M104 ${anchorSvg(size, anchorY) + 10} Q108 ${anchorSvg(size, anchorY) + 24} 112 ${anchorSvg(size, anchorY) + 32}`}
          stroke={ribbonMeta.color}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* center knot dot */}
        <circle cx="100" cy={anchorSvg(size, anchorY) + 6} r="3" fill={darken(ribbonMeta.color)} />
      </svg>
    </div>
  );
}

// Map absolute Y (in px, based on size) to the 0..200 SVG viewbox
function anchorSvg(size, absY) {
  return (absY / size) * 200;
}

function darken(hex) {
  // simple darken by mixing with black 25%
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const mix = (v) => Math.round(v * 0.7);
  const toHex = (v) => v.toString(16).padStart(2, "0");
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`;
}
