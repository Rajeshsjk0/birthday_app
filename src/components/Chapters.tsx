import { useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Flower2, Heart, Plus, Smile, Sparkles, Sun } from "lucide-react";
import { tribute } from "../data/tributeData";
import { Timeline } from "./Experience";

const icons = { heart: Heart, sun: Sun, flower: Flower2, sparkles: Sparkles, smile: Smile };

export function SectionHeading({ number, eyebrow, children, description }: {
  number: string;
  eyebrow: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span>{number}</span><span className="tiny-line" />{eyebrow}</p>
      <h2>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function QualitiesChapter() {
  const [openQuality, setOpenQuality] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  return (
    <section className="qualities-section section-pad" id="qualities">
      <SectionHeading number="02" eyebrow="THE LITTLE THINGS"
        description="A few of the countless reasons I fall for you, over and over.">
        So much to love.<br /><em>So entirely you.</em>
      </SectionHeading>
      <div className="qualities-grid">
        {tribute.qualities.map((quality, index) => {
          const Icon = icons[quality.icon as keyof typeof icons];
          return (
            <motion.button
              className={`quality-card ${openQuality === index ? "is-revealed" : ""}`}
              key={quality.title}
              initial={reducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              aria-expanded={openQuality === index}
              aria-controls={`quality-note-${index}`}
              onClick={() => setOpenQuality(openQuality === index ? null : index)}
            >
              <span className="quality-top"><Icon size={28} strokeWidth={1.1} /><span className="quality-number">0{index + 1}</span></span>
              <h3>{quality.title}</h3>
              <span className="quality-subtitle">{quality.subtitle}</span>
              <span className="quality-note" id={`quality-note-${index}`}>{quality.note}</span>
              <span className="quality-reveal"><Heart size={13} /><Plus size={16} /></span>
            </motion.button>
          );
        })}
      </div>
      <p className="section-afterword">And a thousand little things I am still finding words for.</p>
    </section>
  );
}

export function JourneyChapter() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="timeline-section section-pad" id="journey">
      <SectionHeading number="03" eyebrow="A BEAUTIFUL BECOMING"
        description="This is not just a celebration of another year. It is a celebration of you.">
        To every chapter.<br /><em>And the courage in between.</em>
      </SectionHeading>
      <Timeline>
        {tribute.milestones.map((milestone, index) => (
          <motion.article className="milestone" key={milestone.chapter}
            initial={reducedMotion ? false : { opacity: 0, transform: "translateY(14px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}>
            <span className="milestone-marker"><span /></span>
            <p className="eyebrow">CHAPTER {milestone.chapter} <span className="chapter-label">/ {milestone.label}</span></p>
            <h3>{milestone.title}</h3>
            <p>{milestone.text}</p>
          </motion.article>
        ))}
      </Timeline>
      <div className="journey-note">
        <Heart size={17} strokeWidth={1.3} />
        <p>For everything you have been through.<br /><em>And everything you are becoming.</em></p>
      </div>
    </section>
  );
}

export function MemoriesChapter({ onOpen }: { onOpen: (index: number) => void }) {
  const reducedMotion = useReducedMotion();
  return (
    <section className="memories-section section-pad" id="memories">
      <div className="memories-heading">
        <SectionHeading number="04" eyebrow="THE MOMENTS WE KEEP"
          description="Not perfect pictures. Just little pieces of a life I love with you.">
          Life looks better<br /><em>with you in it.</em>
        </SectionHeading>
        <span className="handwriting gallery-annotation">little moments, big feelings <ArrowDown size={24} strokeWidth={1} /></span>
      </div>
      <div className="scrapbook-intro" aria-hidden="true">
        <span>our little collection</span>
        <Heart size={16} strokeWidth={1.2} />
        <span>made with love</span>
      </div>
      <div className="memory-grid">
        {tribute.memories.map((item, index) => (
          <motion.button
            className={`polaroid polaroid-${index}`}
            key={item.src}
            initial={reducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            onClick={() => onOpen(index)}
            aria-label={`Open memory: ${item.caption}`}
          >
            <span className="scrapbook-tape" aria-hidden="true" />
            <span className="polaroid-image">
              <motion.img src={item.src} alt={item.alt}
                layoutId={reducedMotion ? undefined : `memory-${index}`}
                loading="lazy" width="600" height="720" />
              <span className="photo-open"><Plus size={24} /></span>
            </span>
            <span className="polaroid-caption">{item.caption}</span>
            <span className="polaroid-location">{item.location}</span>
          </motion.button>
        ))}
      </div>
      <p className="section-afterword">So many memories behind us. So much beautiful life ahead.</p>
    </section>
  );
}
