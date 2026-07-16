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
  const anchorY = size * 0.85; // just above the ribbon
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
        {/* BACK GLASS SHEET */}

<path filter="url(#glassShadow)"
  d="
    M10 66
    Q10 88 22 112
    L70 170
    Q88 188 100 180
    L100 52
    Q62 46 18 66
    Z
  "
  fill="rgba(255,255,255,0.10)"
  stroke="rgba(255,255,255,0.45)"
  strokeWidth="1.1"
/>

{/* RIGHT GLASS SHEET */}

<path filter="url(#glassShadow)"
  d="
    M200 66
    Q190 88 178 112
    L130 170
    Q112 188 100 180
    L100 52
    Q138 46 182 66
    Z
  "
  fill="rgba(255,255,255,0.10)"
  stroke="rgba(255,255,255,0.45)"
  strokeWidth="1.1"
/>

{/* FRONT GLASS */}

<path filter="url(#glassShadow)"
  d="
    M54 42
    Q100 20 146 42
    L120 176
    Q110 186 100 194
    Q90 186 80 176
    Z
  "
  fill="rgba(255,255,255,0.16)"
  stroke="rgba(255,255,255,0.72)"
  strokeWidth="1.3"
/>
{/* Left fold */}

<path filter="url(#glassShadow)"
  d="
    M72 60
    Q82 118 88 175
  "
  stroke="rgba(255,255,255,0.16)"
  strokeWidth="1"
  fill="none"
/>

{/* Right fold */}

<path filter="url(#glassShadow)"
  d="
    M128 60
    Q118 118 112 175
  "
  stroke="rgba(255,255,255,0.16)"
  strokeWidth="1"
  fill="none"
/>

{/* Center shine */}

<path filter="url(#glassShadow)"
  d="
    M100 44
    L100 188
  "
  stroke="rgba(255,255,255,0.16)"
  strokeWidth="1"
  fill="none"
/>
<defs>

<filter id="glassShadow">

    <feDropShadow
        dx="0"
        dy="4"
        stdDeviation="4"
        floodColor="#ffffff"
        floodOpacity=".22"
    />

</filter>

</defs>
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
        {/* RIBBON around the tie */}

        {/* Left bow */}
        <path
          d={`
    M100 ${anchorSvg(size, anchorY) + 5}
    C78 ${anchorSvg(size, anchorY) - 12}
      62 ${anchorSvg(size, anchorY) - 2}
      74 ${anchorSvg(size, anchorY) + 18}
    C88 ${anchorSvg(size, anchorY) + 20}
      96 ${anchorSvg(size, anchorY) + 12}
      100 ${anchorSvg(size, anchorY) + 8}
    Z
  `}
          fill={ribbonMeta.color}
        />

        {/* Right bow */}
        <path
          d={`
    M100 ${anchorSvg(size, anchorY) + 5}
    C122 ${anchorSvg(size, anchorY) - 12}
      138 ${anchorSvg(size, anchorY) - 2}
      126 ${anchorSvg(size, anchorY) + 18}
    C112 ${anchorSvg(size, anchorY) + 20}
      104 ${anchorSvg(size, anchorY) + 12}
      100 ${anchorSvg(size, anchorY) + 8}
    Z
  `}
          fill={ribbonMeta.color}
        />

        {/* Left fold */}
        <path
          d={`
    M86 ${anchorSvg(size, anchorY) + 3}
    Q92 ${anchorSvg(size, anchorY) + 9}
      96 ${anchorSvg(size, anchorY) + 8}
  `}
          stroke={darken(ribbonMeta.color)}
          strokeWidth="1.3"
          opacity="0.25"
          fill="none"
        />

        {/* Right fold */}
        <path
          d={`
    M114 ${anchorSvg(size, anchorY) + 3}
    Q108 ${anchorSvg(size, anchorY) + 9}
      104 ${anchorSvg(size, anchorY) + 8}
  `}
          stroke={darken(ribbonMeta.color)}
          strokeWidth="1.3"
          opacity="0.25"
          fill="none"
        />

        {/* Knot */}
        <ellipse
          cx="100"
          cy={anchorSvg(size, anchorY) + 7}
          rx="6.5"
          ry="5.5"
          fill={darken(ribbonMeta.color)}
        />

        {/* Left ribbon tail */}
        <path
          d={`
    M97 ${anchorSvg(size, anchorY) + 11}
    L89 ${anchorSvg(size, anchorY) + 34}
    L98 ${anchorSvg(size, anchorY) + 28}
  `}
          fill={ribbonMeta.color}
        />

        {/* Right ribbon tail */}
        <path
          d={`
    M103 ${anchorSvg(size, anchorY) + 11}
    L111 ${anchorSvg(size, anchorY) + 34}
    L102 ${anchorSvg(size, anchorY) + 28}
  `}
          fill={ribbonMeta.color}
        />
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
