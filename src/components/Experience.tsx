import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Heart, Music2, VolumeX } from "lucide-react";
import { tribute } from "../data/tributeData";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, transform: "translateY(18px)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function OpeningGate({ onOpen }: { onOpen: () => void }) {
  const reducedMotion = useReducedMotion();
  const [opening, setOpening] = useState(false);
  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(onOpen, reducedMotion ? 0 : 450);
    return () => window.clearTimeout(timer);
  }, [opening, onOpen, reducedMotion]);
  return (
    <motion.main className={`opening-gate ${opening ? "is-opening" : ""}`}
      animate={opening && !reducedMotion ? { opacity: 0, transform: "scale(1.03)" } : { opacity: 1, transform: "scale(1)" }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}>
      <div className="gate-orbit gate-orbit-one" aria-hidden="true" />
      <div className="gate-orbit gate-orbit-two" aria-hidden="true" />
      <motion.div
        className="gate-content"
        initial={reducedMotion ? false : { opacity: 0, transform: "translateY(14px)" }}
        animate={{ opacity: 1, transform: "translateY(0px)" }}
        transition={{ duration: 0.65 }}
      >
        <p className="gate-eyebrow">A LITTLE SOMETHING FOR YOU</p>
        <div className="gate-envelope" aria-hidden="true">
          <div className="gate-envelope-flap" />
          <div className="gate-seal"><Heart size={25} fill="currentColor" /></div>
        </div>
        <p className="gate-script">a love letter, just for</p>
        <h1>{tribute.name}<em>.</em></h1>
        <p className="gate-description">A little world of memories, made with all my love.</p>
        <button className="gate-button" onClick={() => setOpening(true)} disabled={opening} autoFocus>
          Open your surprise <span aria-hidden="true">↗</span>
        </button>
        <span className="gate-date">{tribute.date} · ALWAYS YOUR DAY</span>
      </motion.div>
    </motion.main>
  );
}

const sections = [
  ["home", "Beginning"],
  ["celebration", "Make a wish"],
  ["letter", "The letter"],
  ["qualities", "Little things"],
  ["journey", "The journey"],
  ["memories", "Memories"],
  ["wishes", "Open when"],
  ["finale", "Finale"],
];

export function JourneyChrome() {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <nav className="section-dots" aria-label="Journey sections">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? "location" : undefined}>
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

export function FloatingHearts() {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <span key={index} style={{
          "--heart-left": `${5 + index * 10}%`,
          "--heart-delay": `${-index * 1.7}s`,
          "--heart-duration": `${14 + index % 4 * 3}s`,
        } as CSSProperties}>♥</span>
      ))}
    </div>
  );
}

export function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const offset = useTransform(scrollYProgress, [0, 1], [0, 90]);
  return (
    <motion.div className="hero-photo-wrap" ref={ref} style={{ y: reducedMotion ? 0 : offset }}>
      <img className="hero-photo" src={tribute.heroImage} alt={tribute.heroImageAlt} fetchPriority="high" />
    </motion.div>
  );
}

export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end center"] });
  return (
    <div className="timeline" ref={ref}>
      <motion.div className="timeline-progress timeline-progress-horizontal"
        style={{ scaleX: reducedMotion ? 1 : scrollYProgress }} aria-hidden="true" />
      <motion.div className="timeline-progress timeline-progress-vertical"
        style={{ scaleY: reducedMotion ? 1 : scrollYProgress }} aria-hidden="true" />
      {children}
    </div>
  );
}

function daysUntilBirthday(now: Date) {
  const birthday = new Date(now.getFullYear(), tribute.birthday.month - 1, tribute.birthday.day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (today > birthday) birthday.setFullYear(birthday.getFullYear() + 1);
  return Math.round((Date.UTC(birthday.getFullYear(), birthday.getMonth(), birthday.getDate()) -
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
}

export function BirthdayCelebration() {
  const [days, setDays] = useState(() => daysUntilBirthday(new Date()));
  const [wished, setWished] = useState(false);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const interval = window.setInterval(() => setDays(daysUntilBirthday(new Date())), 60000);
    return () => window.clearInterval(interval);
  }, []);
  return (
    <section className="birthday-section" id="celebration" aria-labelledby="birthday-title">
      <Reveal className="birthday-inner">
        <p className="eyebrow birthday-eyebrow">A LITTLE MOMENT OF MAGIC</p>
        <h2 id="birthday-title">Make a wish, <em>my love.</em></h2>
        <p className="birthday-countdown">
          {days === 0 ? "Today is your day." : `${days} ${days === 1 ? "day" : "days"} until your day.`}
        </p>
        <button
          type="button"
          className={`birthday-cake ${wished ? "is-wished" : ""}`}
          onClick={() => setWished(!wished)}
          aria-label={wished ? "Light the candles again" : "Make a wish and blow out the candles"}
        >
          <span className="cake-sparkles" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span></span>
          <span className="cake-candles" aria-hidden="true">
            {[0, 1, 2].map((i) => <span className="candle" key={i}><span className="flame" /></span>)}
          </span>
          {wished && <span className="cake-smoke" aria-hidden="true"><span /><span /><span /></span>}
          <span className="cake-top" aria-hidden="true" />
          <span className="cake-body" aria-hidden="true" />
          <span className="cake-plate" aria-hidden="true" />
        </button>
        <p className="cake-hint" aria-live="polite">
          {wished ? "A wish made with love. May every bit of it come true." : "Close your eyes, make a wish, and tap the cake."}
        </p>
        {wished && !reducedMotion && <div className="wish-burst" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ "--i": i } as CSSProperties}>✦</span>)}
        </div>}
      </Reveal>
    </section>
  );
}

export function MusicControl() {
  return tribute.musicUrl ? <ConfiguredMusicControl source={tribute.musicUrl} /> : null;
}

function ConfiguredMusicControl({ source }: { source: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [preference] = useState(() => {
    try { return { enabled: localStorage.getItem("birthday-music-preference") === "on", error: "" }; }
    catch { return { enabled: false, error: "Music preference could not be read in this browser." }; }
  });
  const [error, setError] = useState(preference.error);
  const [wasPlaying, setWasPlaying] = useState(preference.enabled);
  function rememberPreference(enabled: boolean) {
    try {
      localStorage.setItem("birthday-music-preference", enabled ? "on" : "off");
      setWasPlaying(enabled);
      setError("");
    } catch {
      setError("Music preference could not be saved in this browser.");
    }
  }
  async function toggle() {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
      setPlaying(false);
      rememberPreference(false);
      return;
    }
    try {
      await audio.current.play();
      setPlaying(true);
      rememberPreference(true);
    } catch {
      setPlaying(false);
      setError("Music could not be played. Please check the audio file.");
    }
  }
  return (
    <div className="music-control">
      <audio ref={audio} src={source} loop preload="none" onError={() => { setPlaying(false); setError("Music could not be loaded. Please check the audio file."); }} />
      <button onClick={toggle} aria-label={playing ? "Pause music" : "Play music"} aria-pressed={playing}>
        {playing ? <Music2 size={17} /> : <VolumeX size={17} />}
        <span>{playing ? "Music on" : wasPlaying ? "Resume music" : "Music off"}</span>
      </button>
      {error && <span className="music-error" role="status">{error}</span>}
    </div>
  );
}
