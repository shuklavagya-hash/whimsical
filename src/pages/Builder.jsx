import React, { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast, Toaster } from "sonner";
import {
  ArrowLeft, ArrowRight, Trash2, Plus, Sparkles, Upload, Music, StickyNote, Camera, Flower2, Copy, Check,
} from "lucide-react";
import BouquetPreview from "../components/BouquetPreview";
import PolaroidCard from "../components/PolaroidCard";
import SongCard from "../components/SongCard";
import NoteCard from "../components/NoteCard";
import { FLOWER_TYPES, FLOWER_COLORS, RIBBONS, WRAPS, BACKGROUNDS } from "../lib/presets";
import { compressImage } from "../lib/image";
import { createGift } from "../lib/firebase";
import { FlowerSvg } from "../components/flowers/FlowerSvg";

const STEPS = ["Flowers", "Wrap", "Memory", "Song", "Note", "Preview"];

const CAPTION_MAX = 150;
const NOTE_MAX = 500;

export default function Builder() {
  const nav = useNavigate();

  const [step, setStep] = useState(0);
  const [flowers, setFlowers] = useState([{ type: "rose", color: FLOWER_COLORS.rose[0] }]);
  const [ribbon, setRibbon] = useState("blush");
  const [wrap, setWrap] = useState("cream");
  const [background, setBackground] = useState("sunset");
  const [memory, setMemory] = useState({ photo: null, caption: "" });
  const [song, setSong] = useState({ title: "", artist: "", vibe: "", link: "" });
  const [note, setNote] = useState("");
  const [senderName, setSenderName] = useState("");
  const [recipientName, setRecipientName] = useState("");

  const [creating, setCreating] = useState(false);
  const [shareUrl, setShareUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  const bouquet = useMemo(
    () => ({ flowers, ribbon, wrap, background }),
    [flowers, ribbon, wrap, background]
  );

  // --- Flower actions
  const addFlower = (type) => {
    if (flowers.length >= 12) {
      toast.info("That's a full armful — 12 flowers max.");
      return;
    }
    const colors = FLOWER_COLORS[type];
    setFlowers((f) => [...f, { type, color: colors[f.length % colors.length] }]);
  };
  const removeFlower = (idx) => setFlowers((f) => f.filter((_, i) => i !== idx));
  const changeFlowerColor = (idx, color) =>
    setFlowers((f) => f.map((fl, i) => (i === idx ? { ...fl, color } : fl)));

  // --- Photo upload
  const onPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    try {
      const dataUrl = await compressImage(file, { maxDim: 1000, quality: 0.75 });
      setMemory((m) => ({ ...m, photo: dataUrl }));
    } catch {
      toast.error("Couldn't read that image. Try another?");
    }
  };

  // --- Submit
  const submit = async () => {
    const hasMemory = memory.photo || memory.caption;
    const hasSong = song.title || song.artist || song.vibe || song.link;
    const hasNote = note.trim();
    const hasBouquet = flowers.length > 0;

    if (!hasBouquet && !hasMemory && !hasSong && !hasNote) {
      toast.error("Add at least one thing to send — a bouquet, a memory, a song, or a note.");
      setStep(0);
      return;
    }
    setCreating(true);
    try {
      const payload = {
        bouquet: hasBouquet ? bouquet : null,
        memory: hasMemory ? memory : null,
        song: hasSong ? song : null,
        note: hasNote ? note.trim() : null,
        sender_name: senderName.trim(),
        recipient_name: recipientName.trim(),
      };
      const gift = await createGift(payload);
      const url = `${window.location.origin}/gift/${gift.id}`;
      setShareUrl(url);
      toast.success("Your gift is ready.");
    } catch (e) {
      const detail = e?.response?.data?.detail || "Something went sideways. Try again?";
      toast.error(detail);
    } finally {
      setCreating(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link copied.");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Couldn't copy. Long-press to select the link.");
    }
  };

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="min-h-screen bg-cream">
      <Toaster position="top-center" richColors />
      {/* Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
        <Link to="/" className="flex items-center gap-2" data-testid="builder-logo">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blush to-peach flex items-center justify-center shadow-soft">
            <Flower2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-serif text-2xl">Whimsy</span>
        </Link>
        <div className="text-sm text-mutedInk">
          Step <span className="text-charcoal font-medium">{step + 1}</span> / {STEPS.length}
        </div>
      </header>

      <div className="grid lg:grid-cols-2 lg:min-h-[calc(100vh-70px)]">
        {/* PREVIEW PANE */}
        <div
          className={`bg-scene-${background} relative lg:sticky lg:top-0 lg:h-[calc(100vh-70px)] h-[45vh] flex items-end justify-center overflow-hidden order-1`}
          data-testid="preview-pane"
        >
          <AnimatePresence mode="wait">
            {step <= 1 || step === 5 ? (
              <motion.div key="bouquet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pb-2">
                <BouquetPreview flowers={flowers} ribbon={ribbon} wrap={wrap} size={360} />
              </motion.div>
            ) : step === 2 ? (
              <motion.div key="memory" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pb-8">
                <PolaroidCard photo={memory.photo} caption={memory.caption} />
              </motion.div>
            ) : step === 3 ? (
              <motion.div key="song" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pb-16">
                <SongCard title={song.title} artist={song.artist} vibe={song.vibe} link={song.link} />
              </motion.div>
            ) : (
              <motion.div key="note" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pb-16 px-4">
                <NoteCard text={note || "your note appears here..."} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress dots */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 flex gap-1.5">
            {STEPS.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${i <= step ? "bg-charcoal/70" : "bg-white/70"}`}
              />
            ))}
          </div>
        </div>

        {/* CONTROLS PANE */}
        <div className="order-2 p-6 sm:p-10 lg:p-12 pb-40 bg-white/70 backdrop-blur-xl lg:min-h-full">
          <p className="text-mutedInk text-xs tracking-[0.2em] uppercase">{STEPS[step]}</p>
          <h2 className="font-serif text-3xl sm:text-4xl mt-1 mb-8">
            {stepTitle(step)}
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <FlowersStep
                  flowers={flowers}
                  addFlower={addFlower}
                  removeFlower={removeFlower}
                  changeFlowerColor={changeFlowerColor}
                />
              )}
              {step === 1 && (
                <WrapStep
                  ribbon={ribbon} setRibbon={setRibbon}
                  wrap={wrap} setWrap={setWrap}
                  background={background} setBackground={setBackground}
                />
              )}
              {step === 2 && (
                <MemoryStep memory={memory} setMemory={setMemory} onPhoto={onPhoto} />
              )}
              {step === 3 && (
                <SongStep song={song} setSong={setSong} />
              )}
              {step === 4 && (
                <NoteStep
                  note={note} setNote={setNote}
                  senderName={senderName} setSenderName={setSenderName}
                  recipientName={recipientName} setRecipientName={setRecipientName}
                />
              )}
              {step === 5 && (
                <PreviewStep
                  flowers={flowers}
                  memory={memory}
                  song={song}
                  note={note}
                  onCreate={submit}
                  creating={creating}
                  shareUrl={shareUrl}
                  copied={copied}
                  copyLink={copyLink}
                  onOpen={() => shareUrl && nav(shareUrl.replace(window.location.origin, ""))}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          {!shareUrl && (
            <div className="fixed lg:absolute bottom-0 left-0 right-0 lg:left-auto lg:right-12 lg:bottom-8 px-6 py-4 lg:p-0 bg-white/95 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-0 border-t lg:border-0 border-border/60 flex items-center justify-between gap-3 lg:justify-end">
              <button
                onClick={back}
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-border/60 text-charcoal px-5 py-2.5 text-sm disabled:opacity-40"
                data-testid="builder-back-btn"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              {step < STEPS.length - 1 ? (
                <button
                  onClick={next}
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-6 py-2.5 text-sm font-medium hover:bg-charcoal/85"
                  data-testid="builder-next-btn"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function stepTitle(step) {
  return [
    "Pick your flowers.",
    "Wrap it up.",
    "Slip in a memory. (optional)",
    "Add a song. (optional)",
    "Say something. (optional)",
    "Ready to send?",
  ][step];
}

// ---------- Step components ----------

function FlowersStep({ flowers, addFlower, removeFlower, changeFlowerColor }) {
  return (
    <div>
      <p className="text-mutedInk mb-6 leading-relaxed">
        Tap a flower to add it to your bouquet. Add as many as you like — repeats included.
      </p>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {FLOWER_TYPES.map((f) => (
          <button
            key={f.id}
            onClick={() => addFlower(f.id)}
            className="group rounded-2xl bg-white border border-border/60 p-3 hover:-translate-y-0.5 hover:shadow-float transition-all"
            data-testid={`add-flower-${f.id}`}
          >
            <div className="aspect-square">
              <MiniFlower type={f.id} color={f.defaultColor} />
            </div>
            <div className="mt-1 text-xs text-mutedInk group-hover:text-charcoal">{f.label}</div>
          </button>
        ))}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-charcoal/80 font-medium">In your bouquet <span className="text-mutedInk">({flowers.length})</span></p>
        </div>
        {flowers.length === 0 ? (
          <p className="text-mutedInk text-sm italic">No flowers yet — that's okay, a bouquet is optional. Add one below, or skip ahead.</p>
        ) : (
          <ul className="space-y-2" data-testid="flower-list">
            {flowers.map((fl, i) => {
              const meta = FLOWER_TYPES.find((t) => t.id === fl.type);
              return (
                <li key={i} className="flex items-center gap-3 bg-white/80 border border-border/60 rounded-2xl p-2.5 pl-3">
                  <div className="w-10 h-10 flex-shrink-0"><MiniFlower type={fl.type} color={fl.color} /></div>
                  <span className="text-sm text-charcoal flex-1">{meta?.label}</span>
                  <div className="flex gap-1">
                    {FLOWER_COLORS[fl.type].map((c) => (
                      <button
                        key={c}
                        onClick={() => changeFlowerColor(i, c)}
                        className={`w-5 h-5 rounded-full border ${fl.color === c ? "ring-2 ring-charcoal ring-offset-2 ring-offset-white" : "border-white"}`}
                        style={{ backgroundColor: c }}
                        aria-label={`Color ${c}`}
                        data-testid={`flower-color-${i}-${c}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => removeFlower(i)}
                    className="ml-1 text-mutedInk hover:text-blushDark p-1.5"
                    aria-label="Remove flower"
                    data-testid={`remove-flower-${i}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function MiniFlower({ type, color }) {
  return <FlowerSvg type={type} color={color} />;
}

function WrapStep({ ribbon, setRibbon, wrap, setWrap, background, setBackground }) {
  return (
    <div className="space-y-8">
      <Group label="Ribbon">
        <div className="flex flex-wrap gap-2">
          {RIBBONS.map((r) => (
            <button
              key={r.id}
              onClick={() => setRibbon(r.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 border transition-all ${ribbon === r.id ? "bg-white shadow-float border-charcoal/20" : "bg-white/60 border-border/60 hover:bg-white"}`}
              data-testid={`ribbon-${r.id}`}
            >
              <span className="w-4 h-4 rounded-full border border-black/10" style={{ background: r.color }} />
              <span className="text-sm">{r.label}</span>
            </button>
          ))}
        </div>
      </Group>

      <Group label="Wrap paper">
        <div className="flex flex-wrap gap-2">
          {WRAPS.map((w) => (
            <button
              key={w.id}
              onClick={() => setWrap(w.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 border transition-all ${wrap === w.id ? "bg-white shadow-float border-charcoal/20" : "bg-white/60 border-border/60 hover:bg-white"}`}
              data-testid={`wrap-${w.id}`}
            >
              <span className="w-4 h-4 rounded-full border border-black/10" style={{ background: w.color }} />
              <span className="text-sm">{w.label}</span>
            </button>
          ))}
        </div>
      </Group>

      <Group label="Background">
        <div className="grid grid-cols-5 gap-2">
          {BACKGROUNDS.map((b) => (
            <button
              key={b.id}
              onClick={() => setBackground(b.id)}
              className={`rounded-2xl border p-1.5 transition-all ${background === b.id ? "border-charcoal/40 shadow-float" : "border-border/60 hover:border-charcoal/20"}`}
              data-testid={`background-${b.id}`}
            >
              <div className={`bg-scene-${b.id} rounded-xl h-14 w-full`} />
              <div className="text-[10px] text-mutedInk mt-1">{b.label}</div>
            </button>
          ))}
        </div>
      </Group>
    </div>
  );
}

function Group({ label, children }) {
  return (
    <div>
      <p className="text-sm font-medium text-charcoal mb-3">{label}</p>
      {children}
    </div>
  );
}

function MemoryStep({ memory, setMemory, onPhoto }) {
  return (
    <div className="space-y-6">
      <label
        className="block cursor-pointer rounded-2xl border-2 border-dashed border-blush/50 bg-white/60 p-8 text-center hover:bg-white transition-colors"
        data-testid="memory-upload-label"
      >
        {memory.photo ? (
          <div className="flex flex-col items-center gap-3">
            <img src={memory.photo} alt="preview" className="max-h-40 rounded-xl shadow-soft" />
            <span className="text-sm text-mutedInk">Tap to change photo</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-mutedInk">
            <Camera className="w-8 h-8 text-blush" />
            <span className="font-medium text-charcoal">Upload a photo</span>
            <span className="text-xs">JPG or PNG, we'll compress it for you</span>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onPhoto}
          data-testid="memory-photo-input"
        />
      </label>

      <div>
        <label className="text-sm font-medium text-charcoal mb-2 block">Caption</label>
        <textarea
          value={memory.caption}
          onChange={(e) => setMemory((m) => ({ ...m, caption: e.target.value.slice(0, CAPTION_MAX) }))}
          placeholder="that Tuesday at the pier..."
          rows={2}
          className="w-full rounded-2xl border border-border/70 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blush"
          data-testid="memory-caption-input"
        />
        <div className="text-right text-xs text-mutedInk mt-1">{memory.caption.length}/{CAPTION_MAX}</div>
      </div>
    </div>
  );
}

function SongStep({ song, setSong }) {
  const update = (k) => (e) => setSong((s) => ({ ...s, [k]: e.target.value }));
  return (
    <div className="space-y-4">
      <Field label="Song title">
        <input
          value={song.title}
          onChange={update("title")}
          placeholder="Golden Hour"
          className="input"
          data-testid="song-title-input"
        />
      </Field>
      <Field label="Artist">
        <input
          value={song.artist}
          onChange={update("artist")}
          placeholder="JVKE"
          className="input"
          data-testid="song-artist-input"
        />
      </Field>
      <Field label="Lyrics or a line (optional)" hint="A favorite lyric, or your own words — whatever fits.">
        <textarea
          value={song.vibe}
          onChange={update("vibe")}
          maxLength={300}
          rows={3}
          placeholder="feels like the first warm day of spring"
          className="input"
          data-testid="song-vibe-input"
        />
      </Field>
      <Field label="Spotify or YouTube link (optional)" hint="Paste a track link and it'll play right inside the card.">
        <input
          value={song.link}
          onChange={update("link")}
          placeholder="https://open.spotify.com/track/..."
          className="input"
          data-testid="song-link-input"
        />
      </Field>
      <style>{`.input{width:100%;border-radius:1rem;border:1px solid rgba(0,0,0,0.08);background:#fff;padding:0.75rem 1rem;font-size:0.9rem;outline:none;transition:box-shadow .2s;font-family:inherit;resize:none} .input:focus{box-shadow:0 0 0 3px #FFB6C155}`}</style>
    </div>
  );
}

function ChecklistItem({ icon: Icon, label, included }) {
  return (
    <li className={`flex items-center gap-2 ${included ? "text-charcoal/80" : "text-mutedInk/60"}`}>
      <Icon className={`w-4 h-4 ${included ? "text-blush" : "text-mutedInk/50"}`} />
      {label}
      {included ? (
        <span className="text-xs text-blush ml-auto">included</span>
      ) : (
        <span className="text-xs italic ml-auto">not added</span>
      )}
    </li>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="text-sm font-medium text-charcoal mb-1.5 block">{label}</label>
      {children}
      {hint && <p className="text-xs text-mutedInk mt-1">{hint}</p>}
    </div>
  );
}

function NoteStep({ note, setNote, senderName, setSenderName, recipientName, setRecipientName }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <Field label="From (optional)">
          <input
            value={senderName}
            onChange={(e) => setSenderName(e.target.value.slice(0, 40))}
            placeholder="Sam"
            className="input"
            data-testid="sender-name-input"
          />
        </Field>
        <Field label="To (optional)">
          <input
            value={recipientName}
            onChange={(e) => setRecipientName(e.target.value.slice(0, 40))}
            placeholder="Ellie"
            className="input"
            data-testid="recipient-name-input"
          />
        </Field>
      </div>
      <div>
        <label className="text-sm font-medium text-charcoal mb-2 block">Your note</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value.slice(0, NOTE_MAX))}
          rows={6}
          placeholder="say the thing you'd say if they were in the room..."
          className="w-full rounded-2xl border border-border/70 bg-white p-4 font-handwriting text-2xl leading-snug focus:outline-none focus:ring-2 focus:ring-blush"
          data-testid="note-input"
        />
        <div className="text-right text-xs text-mutedInk mt-1">{note.length}/{NOTE_MAX}</div>
      </div>
      <style>{`.input{width:100%;border-radius:1rem;border:1px solid rgba(0,0,0,0.08);background:#fff;padding:0.75rem 1rem;font-size:0.9rem;outline:none;transition:box-shadow .2s} .input:focus{box-shadow:0 0 0 3px #FFB6C155}`}</style>
    </div>
  );
}

function PreviewStep({ flowers, memory, song, note, onCreate, creating, shareUrl, copied, copyLink, onOpen }) {
  if (shareUrl) {
    return (
      <div>
        <div className="rounded-3xl bg-white p-6 shadow-float border border-border/60">
          <div className="flex items-center gap-2 text-blushDark">
            <Sparkles className="w-4 h-4" />
            <p className="text-sm font-medium">Your gift is ready to send.</p>
          </div>
          <p className="mt-3 font-handwriting text-2xl text-charcoal leading-snug">
            Share this link with them. When they open it, the magic happens.
          </p>

          <div className="mt-5 flex items-center gap-2 rounded-full bg-cream border border-border/70 p-1 pl-4">
            <span className="flex-1 truncate text-sm text-charcoal" data-testid="share-url">{shareUrl}</span>
            <button
              onClick={copyLink}
              className="inline-flex items-center gap-1.5 rounded-full bg-charcoal text-cream text-sm px-4 py-2 hover:bg-charcoal/85"
              data-testid="copy-link-btn"
            >
              {copied ? <><Check className="w-4 h-4" /> Copied</> : <><Copy className="w-4 h-4" /> Copy</>}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-border/60 text-charcoal px-5 py-2.5 text-sm hover:bg-cream"
              data-testid="open-gift-preview-btn"
            >
              Preview reveal
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`i made you a little something — ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blush text-charcoal px-5 py-2.5 text-sm hover:bg-blushDark hover:text-white transition-colors"
              data-testid="share-whatsapp-btn"
            >
              Share on WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-mutedInk leading-relaxed mb-6">
        Give it a final look — then we'll wrap everything into a link only they can open.
      </p>
      <ul className="space-y-2 text-sm mb-8">
        <ChecklistItem icon={Flower2} label="Bouquet" included={flowers.length > 0} />
        <ChecklistItem icon={Camera} label="Memory" included={!!(memory.photo || memory.caption)} />
        <ChecklistItem icon={Music} label="Song" included={!!(song.title || song.artist || song.vibe || song.link)} />
        <ChecklistItem icon={StickyNote} label="Note" included={!!note.trim()} />
      </ul>
      <button
        onClick={onCreate}
        disabled={creating}
        className="inline-flex items-center gap-2 rounded-full bg-charcoal text-cream px-7 py-3.5 font-medium shadow-float hover:-translate-y-0.5 transition-transform disabled:opacity-60"
        data-testid="create-gift-btn"
      >
        {creating ? "Wrapping..." : "Create gift"}
        <Sparkles className="w-4 h-4" />
      </button>
    </div>
  );
}