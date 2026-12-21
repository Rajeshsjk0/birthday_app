import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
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
  Plus,
  Smile,
  Sparkles,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { tribute } from "./data/tributeData";

type Note = { id: string; name: string; message: string; date: string };
type StoredNotes = { notes: Note[]; error: string };
const storageKey = "Chakku-birthday-wishes-v1";
const icons = {
  heart: Heart,
  sun: Sun,
  flower: Flower2,
  sparkles: Sparkles,
  smile: Smile,
};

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

function SectionHeading({
  number,
  eyebrow,
  children,
  description,
}: {
  number: string;
  eyebrow: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span>{number}</span>
        <span className="tiny-line" />
        {eyebrow}
      </p>
      <h2>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Modal({
  label,
  onClose,
  children,
  className = "",
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef(
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null,
  );
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = oldOverflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`modal ${className}`}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-inner">
        <button
          className="icon-button modal-close"
          aria-label="Close dialog"
          title="Close"
          onClick={onClose}
        >
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openQuality, setOpenQuality] = useState<number | null>(null);
  const [memory, setMemory] = useState<number | null>(null);
  const [wish, setWish] = useState<number | null>(null);
  const [stored] = useState(readNotes);
  const [notes, setNotes] = useState<Note[]>(stored.notes);
  const [storageError, setStorageError] = useState(stored.error);
  const [status, setStatus] = useState("");
  const [sparkles, setSparkles] = useState(false);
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

  function persist(next: Note[], success: string) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setNotes(next);
      setStorageError("");
      setStatus(success);
      return true;
    } catch {
      setStorageError(
        "This browser could not save your wish. Your message is still here; try again when browser storage is available.",
      );
      setStatus("");
      return false;
    }
  }

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) {
      setStatus("Add your name and a few words before saving your wish.");
      return;
    }
    if (storageError && stored.error) {
      setStatus(
        "Saved browser data could not be read. To protect your existing wishes, new notes cannot overwrite it.",
      );
      return;
    }
    if (
      persist(
        [
          ...notes,
          {
            id: crypto.randomUUID(),
            name,
            message,
            date: new Date().toISOString(),
          },
        ],
        "A little love, saved.",
      )
    )
      form.reset();
  }

  const currentMemory = memory !== null ? tribute.memories[memory] : null;
  const currentWish = wish !== null ? tribute.wishes[wish] : null;

  return (
    <>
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
          <img
            className="hero-photo"
            src={tribute.heroImage}
            alt={tribute.heroImageAlt}
            fetchPriority="high"
          />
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
            <h1 id="hero-title">
              Happy Birthday,
              <br />
              <em>{tribute.name}.</em>
            </h1>
            <div className="hero-divider">
              <span />
              <Flower2 size={20} strokeWidth={1.15} />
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
          <Flower2 size={15} />
          <span>My softest place.</span>
          <Flower2 size={15} />
          <span>My always.</span>
        </div>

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
              <div key={paragraph}>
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

        <section className="qualities-section section-pad" id="qualities">
          <SectionHeading
            number="02"
            eyebrow="THE LITTLE THINGS"
            description="A few of the countless reasons I fall for you, over and over."
          >
            So much to love.
            <br />
            <em>So entirely you.</em>
          </SectionHeading>
          <div className="qualities-grid">
            {tribute.qualities.map((quality, index) => {
              const Icon = icons[quality.icon as keyof typeof icons];
              return (
                <button
                  className={`quality-card ${openQuality === index ? "is-revealed" : ""}`}
                  key={quality.title}
                  aria-expanded={openQuality === index}
                  aria-controls={`quality-note-${index}`}
                  onClick={() =>
                    setOpenQuality(openQuality === index ? null : index)
                  }
                >
                  <span className="quality-top">
                    <Icon size={28} strokeWidth={1.1} />
                    <span className="quality-number">0{index + 1}</span>
                  </span>
                  <h3>{quality.title}</h3>
                  <span className="quality-subtitle">{quality.subtitle}</span>
                  <span className="quality-note" id={`quality-note-${index}`}>
                    {quality.note}
                  </span>
                  <span className="quality-reveal">
                    <Heart size={13} />
                    <Plus size={16} />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="section-afterword">
            And a thousand little things I am still finding words for.
          </p>
        </section>

        <section className="timeline-section section-pad" id="journey">
          <SectionHeading
            number="03"
            eyebrow="A BEAUTIFUL BECOMING"
            description="This is not just a celebration of another year. It is a celebration of you."
          >
            To every chapter.
            <br />
            <em>And the courage in between.</em>
          </SectionHeading>
          <div className="timeline">
            {tribute.milestones.map((milestone) => (
              <article className="milestone" key={milestone.chapter}>
                <span className="milestone-marker">
                  <span />
                </span>
                <p className="eyebrow">
                  CHAPTER {milestone.chapter}{" "}
                  <span className="chapter-label">/ {milestone.label}</span>
                </p>
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </article>
            ))}
          </div>
          <div className="journey-note">
            <Heart size={17} strokeWidth={1.3} />
            <p>
              For everything you have been through.
              <br />
              <em>And everything you are becoming.</em>
            </p>
          </div>
        </section>

        <section className="memories-section section-pad" id="memories">
          <div className="memories-heading">
            <SectionHeading
              number="04"
              eyebrow="THE MOMENTS WE KEEP"
              description="Not perfect pictures. Just little pieces of a life I love with you."
            >
              Life looks better
              <br />
              <em>with you in it.</em>
            </SectionHeading>
            <span className="handwriting gallery-annotation">
              little moments, big feelings{" "}
              <ArrowDown size={24} strokeWidth={1} />
            </span>
          </div>
          <div className="memory-grid">
            {tribute.memories.map((item, index) => (
              <button
                className={`polaroid polaroid-${index}`}
                key={item.src}
                onClick={() => setMemory(index)}
                aria-label={`Open memory: ${item.caption}`}
              >
                <span className="polaroid-image">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    width="600"
                    height="720"
                  />
                  <span className="photo-open">
                    <Plus size={24} />
                  </span>
                </span>
                <span className="polaroid-caption">{item.caption}</span>
                <span className="polaroid-location">{item.location}</span>
              </button>
            ))}
          </div>
          <p className="section-afterword">
            So many memories behind us. So much beautiful life ahead.
          </p>
        </section>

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
              <button
                className="envelope"
                key={item.label}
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
              </button>
            ))}
          </div>

          <div className="wish-wall">
            <div className="wish-wall-intro">
              <span className="eyebrow">
                <Mail size={15} /> THE BIRTHDAY POST
              </span>
              <h3>
                A little wish.
                <br />
                <em>A lot of love.</em>
              </h3>
              <p>For Chakku, from a heart that loves her.</p>
              <span className="privacy-note">
                Notes stay in this browser, on this device.
                <br />A small, private keepsake, not a shared wall.
              </span>
            </div>
            <div className="wish-form-area">
              <form onSubmit={saveNote} className="wish-form">
                <label htmlFor="wish-name">Your name</label>
                <input
                  id="wish-name"
                  name="name"
                  placeholder="With love, from..."
                  required
                  maxLength={60}
                  autoComplete="name"
                />
                <label htmlFor="wish-message">Your birthday wish</label>
                <textarea
                  id="wish-message"
                  name="message"
                  placeholder="Some words worth keeping..."
                  required
                  maxLength={1500}
                  rows={3}
                />
                <div className="form-footer">
                  <span>Something from the heart.</span>
                  <button className="primary-button" type="submit">
                    Save a little love <Heart size={15} />
                  </button>
                </div>
              </form>
              <p className="form-status" role="status">
                {status}
              </p>
              {storageError && (
                <p className="form-error" role="alert">
                  {storageError}
                </p>
              )}
            </div>
          </div>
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
                        persist(
                          notes.filter((item) => item.id !== note.id),
                          "Wish removed from this device.",
                        )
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

        <section className="finale" aria-labelledby="finale-title">
          <Flower2 size={34} strokeWidth={0.8} />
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

      {currentMemory && memory !== null && (
        <Modal
          label={currentMemory.caption}
          onClose={() => setMemory(null)}
          className="memory-modal"
        >
          <img
            className="lightbox-image"
            src={currentMemory.src}
            alt={currentMemory.alt}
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
                onClick={() =>
                  setMemory(
                    (memory - 1 + tribute.memories.length) %
                      tribute.memories.length,
                  )
                }
              >
                <ChevronLeft size={22} />
              </button>
              <span>{currentMemory.location}</span>
              <button
                className="icon-button"
                aria-label="Next memory"
                title="Next memory"
                onClick={() =>
                  setMemory((memory + 1) % tribute.memories.length)
                }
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
