import React from "react";

/**
 * Individual flower SVGs. Each renders inside a 60x180 viewBox:
 * bloom at top (y=0..70), stem extending downward to y=180.
 * The parent BouquetPreview rotates the whole SVG around its bottom center
 * to create the fan arrangement.
 */

const Stem = ({ leaf = true }) => (
  <g>
    <path d="M30 65 Q30 120 30 180" stroke="#7EA96A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {leaf && (
      <path d="M30 120 Q42 116 48 126 Q38 132 30 128 Z" fill="#9CC585" />
    )}
  </g>
);

export const Rose = ({ color = "#F48FA0" }) => (
  <svg viewBox="0 0 60 180" width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
    <Stem />
    <circle cx="30" cy="34" r="20" fill={color} opacity="0.92" />
    <circle cx="20" cy="30" r="11" fill={color} />
    <circle cx="40" cy="30" r="11" fill={color} />
    <circle cx="30" cy="42" r="11" fill={color} />
    <circle cx="30" cy="34" r="8" fill="#B3495F" opacity="0.5" />
    <circle cx="30" cy="34" r="3.5" fill="#7B2A3A" opacity="0.6" />
  </svg>
);

export const Tulip = ({ color = "#F8B4C4" }) => (
  <svg viewBox="0 0 60 180" width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
    <Stem />
    <path d="M12 44 Q12 12 30 8 Q48 12 48 44 Q48 56 30 60 Q12 56 12 44 Z" fill={color} />
    <path d="M30 8 Q26 30 30 60" stroke="#00000012" strokeWidth="1.6" fill="none" />
    <path d="M12 44 Q22 30 30 60" fill={color} opacity="0.8" />
    <path d="M48 44 Q38 30 30 60" fill={color} opacity="0.8" />
  </svg>
);

export const Sunflower = ({ color = "#F5C445" }) => {
  const petals = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  return (
    <svg viewBox="0 0 60 180" width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
      <Stem />
      <g transform="translate(30 36)">
        {petals.map((r, i) => (
          <ellipse key={i} cx="0" cy="-20" rx="6" ry="13" fill={color} transform={`rotate(${r})`} />
        ))}
        <circle r="12" fill="#6B4423" />
        <circle r="8" fill="#8B5A2B" />
      </g>
    </svg>
  );
};

export const CherryBlossom = ({ color = "#FFC8DD" }) => {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg viewBox="0 0 60 180" width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
      <Stem />
      <g transform="translate(30 36)">
        {petals.map((r, i) => (
          <path key={i} d="M0 -18 Q8 -13 6 -2 Q0 3 -6 -2 Q-8 -13 0 -18 Z" fill={color} transform={`rotate(${r})`} />
        ))}
        <circle r="4" fill="#F5A623" />
        {petals.map((r, i) => (
          <line key={`s-${i}`} x1="0" y1="0" x2="0" y2="-6" stroke="#D67C1C" strokeWidth="0.9" transform={`rotate(${r + 36})`} />
        ))}
      </g>
    </svg>
  );
};

export const Hibiscus = ({ color = "#FF8FA3" }) => {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg viewBox="0 0 60 180" width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
      <Stem />
      <g transform="translate(30 36)">
        {petals.map((r, i) => (
          <path key={i} d="M0 -22 Q12 -16 10 -4 Q0 4 -10 -4 Q-12 -16 0 -22 Z" fill={color} transform={`rotate(${r})`} />
        ))}
        <circle r="4.5" fill="#F9E2A8" />
        <line x1="0" y1="0" x2="0" y2="14" stroke="#D97F5C" strokeWidth="1.6" />
        <circle cx="0" cy="14" r="1.6" fill="#D97F5C" />
      </g>
    </svg>
  );
};

export const FLOWER_COMPONENTS = {
  rose: Rose,
  tulip: Tulip,
  sunflower: Sunflower,
  "cherry-blossom": CherryBlossom,
  hibiscus: Hibiscus,
};

export function FlowerSvg({ type, color }) {
  const C = FLOWER_COMPONENTS[type] || Rose;
  return <C color={color} />;
}
