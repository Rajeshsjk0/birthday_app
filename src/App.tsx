import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Heart,
  Mail,
  Menu,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { tribute } from "./data/tributeData";
import { BirthdayCelebration, FloatingHearts, HeroPhoto, JourneyChrome, MusicControl, OpeningGate } from "./components/Experience";
import { JourneyChapter, MemoriesChapter, QualitiesChapter, SectionHeading } from "./components/Chapters";
import { Modal } from "./components/Modal";
import { LoveNote } from "./components/LoveNote";

type Note = { id: string; name: string; message: string; date: string };
type StoredNotes = { notes: Note[]; error: string };
const storageKey = "Chakku-birthday-wishes-v1";

function readNotes(): StoredNotes {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return { notes: [], error: "" };
    const parsed: unknown = JSON.parse(raw);
    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (note): note is Note =>
          typeof note === "object" &&
          note !== null &&
          ["id", "name", "message", "date"].every(
            (key) => typeof (note as Record<string, unknown>)[key] === "string",
          ),
      )
    )
      throw new Error("Invalid saved notes");
    return { notes: parsed, error: "" };
  } catch {
    return {
      notes: [],
      error:
        "Your saved wishes could not be opened. Existing browser data has not been changed.",
    };
  }
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [memory, setMemory] = useState<number | null>(null);
  const [wish, setWish] = useState<number | null>(null);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [stored] = useState(readNotes);
  const [notes, setNotes] = useState<Note[]>(stored.notes);
  const [notesError, setNotesError] = useState(stored.error);
  const [sparkles, setSparkles] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const heroTitle = useRef<HTMLHeadingElement>(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) setSparkles(false);
  }, [reducedMotion]);

  useEffect(() => {
    if (!sparkles) return;
    const timeout = window.setTimeout(() => setSparkles(false), 7000);
    return () => window.clearTimeout(timeout);
  }, [sparkles]);

  useEffect(() => {
    if (opened) heroTitle.current?.focus({ preventScroll: true });
  }, [opened]);

  function persist(next: Note[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setNotes(next);
      setNotesError("");
      return true;
    } catch {
      setNotesError("Your wish could not be deleted because browser storage is unavailable.");
      return false;
    }
  }

  const currentMemory = memory !== null ? tribute.memories[memory] : null;
  const currentWish = wish !== null ? tribute.wishes[wish] : null;

  if (!opened) return <OpeningGate onOpen={() => setOpened(true)} />;

  function moveMemory(direction: number) {
    setMemory((current) => current === null ? null :
      (current + direction + tribute.memories.length) % tribute.memories.length);
  }

  return (
    <>
      <JourneyChrome />
      <FloatingHearts />
      <MusicControl />
      <a className="skip-link" href="#letter">
        Skip to the letter
      </a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="For Chakku, home">
          <Heart size={17} strokeWidth={1.5} />
          <span>
            for Chakku<span className="wordmark-dot">.</span>
          </span>
        </a>
        <nav
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          {[
            ["The letter", "#letter"],
            ["Little things", "#qualities"],
            ["Our memories", "#memories"],
            ["A wish for you", "#wishes"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <span className="header-date">
          <span />A DAY ALL ABOUT YOU
        </span>
        <button
          className="icon-button mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <HeroPhoto />
          <div className="hero-wash" />
          <div className="hero-content">
            <p className="date-badge">
              <span />
              {tribute.date}
              <span />
            </p>
            <p className="hero-prelude">
              The world got a little lovelier on this day.
            </p>
            <h1 id="hero-title" ref={heroTitle} tabIndex={-1}>
              Happy Birthday,
              <br />
              <em>{tribute.name}.</em>
            </h1>
            <div className="hero-divider">
              <span />
              <Heart size={20} strokeWidth={1.15} />
              <span />
            </div>
            <p className="hero-declaration">
              {tribute.opening[0]}
              <br />
              {tribute.opening[1]}
            </p>
            <a className="primary-button" href="#letter">
              A little something, just for you <ArrowDown size={16} />
            </a>
            <p className="hero-signature">with all my love, {tribute.from}</p>
          </div>
          <div className="hero-footnote">
            <span>A LOVE LETTER. A FEW MEMORIES. A WHOLE LOT OF YOU.</span>
            <a href="#letter" aria-label="Scroll to the letter">
              <ArrowDown size={18} />
            </a>
            <span>MADE WITH LOVE, NOT JUST WORDS.</span>
          </div>
        </section>

        <div className="dedication-strip">
          <span>My favourite person.</span>
          <Heart size={13} />
          <span>My softest place.</span>
          <Heart size={13} />
          <span>My always.</span>
        </div>

        <BirthdayCelebration />

        <section
          className="letter-section section-pad"
          id="letter"
          aria-labelledby="letter-title"
        >
          <div className="letter-aside">
            <p className="eyebrow">
              <span>01</span>
              <span className="tiny-line" />
              FROM MY HEART
            </p>
            <h2 id="letter-title">
              Some words,
              <br />
              only <em>for you.</em>
            </h2>
            <p>
              Because you deserve to know.
              <br />
              Today, and every day.
            </p>
            <div className="letter-flower">
              <Flower2 size={74} strokeWidth={0.65} />
              <span>my one & only</span>
            </div>
          </div>
          <article className="letter-body">
            <span className="letter-date">
              DECEMBER 22 <span> A LETTER TO MY FAVOURITE HUMAN</span>
            </span>
            <h3>My dearest Chakku,</h3>
            {tribute.letter.map((paragraph, index) => (
              <div key={paragraph} className="letter-paragraph">
                <p>{paragraph}</p>
                {index === 2 && (
                  <blockquote>“{tribute.letterPullQuote}”</blockquote>
                )}
              </div>
            ))}
            <div className="letter-signoff">
              <span>Yours, in all the ways that matter.</span>
              <span className="handwriting">
                {tribute.from}
                <Heart size={19} strokeWidth={1.2} />
              </span>
            </div>
          </article>
        </section>

        <LoveNote note={tribute.littleNotes[0]} />
        <QualitiesChapter />
        <JourneyChapter />
        <LoveNote note={tribute.littleNotes[1]} onSurprise={() => setSurpriseOpen(true)} />
        <MemoriesChapter onOpen={setMemory} />

        <section className="wishes-section section-pad" id="wishes">
          <SectionHeading
            number="05"
            eyebrow="A LITTLE LOVE, FOR LATER"
            description="A few words tucked away for the moments you might need them."
          >
            Open when <em>you need me.</em>
          </SectionHeading>
          <div className="envelope-grid">
            {tribute.wishes.map((item, index) => (
              <motion.button
                className="envelope"
                key={item.label}
                initial={reducedMotion ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                onClick={() => setWish(index)}
              >
                <span className="envelope-fold" />
                <Heart
                  size={18}
                  className="envelope-seal"
                  fill="currentColor"
                  strokeWidth={1}
                />
                <span className="envelope-overline">OPEN WHEN</span>
                <span className="envelope-label">{item.label}</span>
                <ArrowRight className="envelope-arrow" size={17} />
              </motion.button>
            ))}
          </div>

          {notesError && <p className="notes-error" role="alert">{notesError}</p>}
          {notes.length > 0 && (
            <div className="saved-notes" aria-label="Saved birthday wishes">
              {notes.map((note) => (
                <article className="saved-note" key={note.id}>
                  <Heart size={15} strokeWidth={1.3} />
                  <p>{note.message}</p>
                  <div>
                    <span>With love, {note.name}</span>
                    <button
                      className="icon-button"
                      title={`Delete wish from ${note.name}`}
                      aria-label={`Delete wish from ${note.name}`}
                      onClick={() =>
                        persist(notes.filter((item) => item.id !== note.id))
                      }
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="finale" id="finale" aria-labelledby="finale-title">
          <Heart size={34} strokeWidth={0.8} />
          <p className="eyebrow">TODAY, TOMORROW, AND ALL THE DAYS AFTER</p>
          <h2 id="finale-title">
            Here is to you, <em>Chakku.</em>
            <br />
            My favourite <em>always.</em>
          </h2>
          <p>
            {tribute.finale}
            <br />
            Happy birthday, my love.
          </p>
          <span className="handwriting finale-signature">
            Forever yours, {tribute.from}
            <Heart size={22} strokeWidth={1} />
          </span>
          <button
            className="celebrate-button"
            disabled={reducedMotion}
            aria-pressed={sparkles}
            onClick={() => setSparkles(!sparkles)}
          >
            <Sparkles size={16} />
            {reducedMotion
              ? "Celebrating, gently"
              : sparkles
                ? "A little less sparkle"
                : "A little birthday magic"}
            {sparkles && <Check size={14} />}
          </button>
          <button className="replay-button" onClick={() => {
            setSparkles(false);
            setOpened(false);
            window.scrollTo({ top: 0, behavior: "instant" });
          }}>Experience it again <span aria-hidden="true">↗</span></button>
          {sparkles && !reducedMotion && (
            <div className="confetti" aria-hidden="true">
              {Array.from({ length: 42 }, (_, index) => (
                <span
                  key={index}
                  style={
                    {
                      "--left": `${(index * 37 + 3) % 100}%`,
                      "--delay": `${(index % 9) * 0.18}s`,
                      "--duration": `${3 + (index % 4) * 0.5}s`,
                      "--drift": `${(index % 2 ? 1 : -1) * (30 + (index % 70))}px`,
                      "--rotation": `${180 + index * 29}deg`,
                      "--confetti-color": [
                        "#a77d42",
                        "#803c51",
                        "#c19199",
                        "#d2bd85",
                        "#8d9679",
                      ][index % 5],
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          )}
          {sparkles && !reducedMotion && (
            <div className="finale-fireworks" aria-hidden="true">
              {Array.from({ length: 3 }, (_, burst) => (
                <div className={`firework firework-${burst}`} key={burst}>
                  {Array.from({ length: 12 }, (_, ray) => (
                    <span key={ray} style={{ "--ray": ray } as CSSProperties}>✦</span>
                  ))}
                </div>
              ))}
              <div className="finale-heart-burst">
                {Array.from({ length: 8 }, (_, heart) => (
                  <Heart key={heart} size={13} fill="currentColor"
                    style={{ "--heart-ray": heart } as CSSProperties} />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#home">
          <Heart size={14} strokeWidth={1.4} />
          <span>for Chakku.</span>
        </a>
        <span>Made with a full heart. Just for you.</span>
        <span>
          DECEMBER 22 <span className="footer-star">✧</span> ALWAYS YOUR DAY
        </span>
      </footer>

      {surpriseOpen && (
        <Modal label="A secret love note" onClose={() => setSurpriseOpen(false)} className="secret-modal">
          <div className="secret-message">
            <Heart className="secret-message-heart" size={30} fill="currentColor" aria-hidden="true" />
            <p className="secret-message-eyebrow">A SECRET, JUST FOR YOU</p>
            <h2>{tribute.surprise.title}</h2>
            <p>{tribute.surprise.message}</p>
            <span className="handwriting">{tribute.surprise.signoff}</span>
          </div>
        </Modal>
      )}
      {currentMemory && memory !== null && (
        <Modal
          label={currentMemory.caption}
          onClose={() => setMemory(null)}
          className="memory-modal"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") { event.preventDefault(); moveMemory(-1); }
            if (event.key === "ArrowRight") { event.preventDefault(); moveMemory(1); }
          }}
        >
          <motion.img
            className="lightbox-image"
            src={currentMemory.src}
            alt={currentMemory.alt}
            layoutId={reducedMotion ? undefined : `memory-${memory}`}
            onTouchStart={(event) => {
              if (event.touches.length === 1) touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
            }}
            onTouchEnd={(event) => {
              if (!touchStart.current || event.changedTouches.length !== 1) return;
              const dx = event.changedTouches[0].clientX - touchStart.current.x;
              const dy = event.changedTouches[0].clientY - touchStart.current.y;
              touchStart.current = null;
              if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) moveMemory(dx < 0 ? 1 : -1);
              else if (dy > 100 && Math.abs(dy) > Math.abs(dx)) setMemory(null);
            }}
          />
          <div className="lightbox-copy">
            <span className="eyebrow">
              A MOMENT TO KEEP{" "}
              <span>
                {memory + 1} / {tribute.memories.length}
              </span>
            </span>
            <h3>{currentMemory.caption}</h3>
            <p>{currentMemory.detail}</p>
            <div className="lightbox-controls">
              <button
                className="icon-button"
                aria-label="Previous memory"
                title="Previous memory"
                onClick={() => moveMemory(-1)}
              >
                <ChevronLeft size={22} />
              </button>
              <span>{currentMemory.location}</span>
              <button
                className="icon-button"
                aria-label="Next memory"
                title="Next memory"
                onClick={() => moveMemory(1)}
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </Modal>
      )}
      {currentWish && wish !== null && (
        <Modal
          label={`Open when ${currentWish.label}`}
          onClose={() => setWish(null)}
          className="wish-modal"
        >
          <Mail size={28} strokeWidth={1} />
          <p className="eyebrow">OPEN WHEN {currentWish.label.toUpperCase()}</p>
          <h3>{currentWish.title}</h3>
          <p className="wish-message">{currentWish.text}</p>
          <p className="wish-postscript">{currentWish.signoff}</p>
          <span className="handwriting">All my love, {tribute.from}</span>
          <div className="wish-modal-controls">
            <button
              className="text-button"
              onClick={() =>
                setWish(
                  (wish - 1 + tribute.wishes.length) % tribute.wishes.length,
                )
              }
            >
              <ArrowLeft size={16} />
              Previous
            </button>
            <span>
              {wish + 1} / {tribute.wishes.length}
            </span>
            <button
              className="text-button"
              onClick={() => setWish((wish + 1) % tribute.wishes.length)}
            >
              Next
              <ArrowRight size={16} />
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
