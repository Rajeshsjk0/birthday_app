import { useRef } from "react";
import { useInView } from "framer-motion";
import { Flower2, Heart, Sparkles } from "lucide-react";
import { tribute } from "../data/tributeData";

type LoveNoteProps = {
  note: (typeof tribute.littleNotes)[number];
  onSurprise?: () => void;
};

export function LoveNote({ note, onSurprise }: LoveNoteProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <aside ref={ref} className={`love-note ${inView ? "is-in-view" : ""}`} aria-label="A little love note">
      <div className="love-note-card">
        <div className="love-note-art love-note-art-left" aria-hidden="true">
          <Flower2 size={48} strokeWidth={0.9} />
          <Sparkles size={16} strokeWidth={1.2} />
        </div>
        <p className="love-note-label">{note.label}</p>
        <p className="love-note-message">{note.message}</p>
        <p className="love-note-signoff">{note.signoff} <Heart size={15} strokeWidth={1.3} aria-hidden="true" /></p>
        <div className="love-note-art love-note-art-right" aria-hidden="true">
          <Flower2 size={36} strokeWidth={0.9} />
          <Sparkles size={14} strokeWidth={1.2} />
        </div>
        {onSurprise && (
          <div className="secret-hint">
            <p>{tribute.surprise.hint}</p>
            <button type="button" className="secret-heart" onClick={onSurprise} aria-label="Open a secret love note">
              <Heart size={20} fill="currentColor" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
