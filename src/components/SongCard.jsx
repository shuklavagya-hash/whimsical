import React from "react";
import { motion } from "framer-motion";
import { Music, ExternalLink } from "lucide-react";

/**
 * Detects Spotify / YouTube links and returns embed info.
 * Falls back to null if the link doesn't match a known embeddable pattern —
 * in that case SongCard just shows a plain "Listen" button instead.
 */
function getEmbed(link) {
  if (!link) return null;

  // Spotify: track / album / playlist / episode / show
  // Handles both open.spotify.com/track/ID and open.spotify.com/intl-en/track/ID
  const spotifyMatch = link.match(
    /open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(track|album|playlist|episode|show)\/([a-zA-Z0-9]+)/i
  );
  if (spotifyMatch) {
    const [, type, id] = spotifyMatch;
    return {
      provider: "spotify",
      src: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`,
      height: type === "track" ? 152 : 352,
    };
  }

  // YouTube: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/shorts/ID, youtube.com/embed/ID
  const ytMatch = link.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([a-zA-Z0-9_-]{6,})/i
  );
  if (ytMatch) {
    return {
      provider: "youtube",
      src: `https://www.youtube.com/embed/${ytMatch[1]}`,
      height: 200,
    };
  }

  return null;
}

export default function SongCard({ title, artist, vibe, link }) {
  const hasLink = link && /^https?:\/\//i.test(link);
  const embed = hasLink ? getEmbed(link) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className="w-72 sm:w-80 mx-auto rounded-3xl bg-white/80 backdrop-blur-md border border-white/60 shadow-soft p-5"
      data-testid="song-card"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blush to-peach flex items-center justify-center shadow-soft flex-shrink-0">
          <Music className="w-6 h-6 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-lg text-charcoal truncate" data-testid="song-title">
            {title || "Untitled"}
          </p>
          <p className="text-sm text-mutedInk truncate" data-testid="song-artist">
            {artist || "Unknown artist"}
          </p>
        </div>
      </div>

      {vibe && (
        <p className="mt-4 font-handwriting text-xl text-charcoal/90 leading-snug whitespace-pre-line" data-testid="song-vibe">
          "{vibe}"
        </p>
      )}

      {embed ? (
        <div className="mt-4 rounded-2xl overflow-hidden shadow-soft" data-testid="song-embed">
          <iframe
            title={`${embed.provider} player`}
            src={embed.src}
            width="100%"
            height={embed.height}
            frameBorder="0"
            allow="autoplay; encrypted-media; clipboard-write; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: "1rem", display: "block" }}
          />
        </div>
      ) : (
        hasLink && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-5 py-2 text-sm font-medium hover:bg-charcoal/80 transition-colors"
            data-testid="song-listen-btn"
          >
            <ExternalLink className="w-4 h-4" />
            Listen
          </a>
        )
      )}
    </motion.div>
  );
}
