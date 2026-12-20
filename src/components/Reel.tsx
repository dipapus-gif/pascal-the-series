import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useMedia';

type Clip = { id: string; title: string; kind: string; line: string; audio?: boolean };

export const clips: Clip[] = [
  { id: 'ad-agency', title: 'T8 Advertising Agency', kind: 'My agency · Advertising film', line: 'A phone rings, a notebook sits on the desk, and the answers come one word at a time.', audio: true },
  { id: 'ad-flyer', title: 'Street promo', kind: 'Film for La Liaison', line: 'A runaway flyer for La Liaison Herbal Skincare, chased down a busy city street.', audio: true },
  { id: 'ad-products', title: 'Product reveal', kind: 'Film for La Liaison', line: 'Herbal black soap and face repair cream, revealed on slate with stop-and-look type.', audio: true },
  { id: 'ad-billboard', title: 'Billboard launch', kind: 'Film for La Liaison', line: 'La Liaison face repair cream on a city billboard: in stock soon, pre-order now.', audio: true },
  { id: 'site-mobile', title: 'La Liaison, mobile', kind: 'Web design for La Liaison', line: 'The luxury skincare storefront on a phone: full-bleed portraits, a bag and a dark mode.', audio: true },
  { id: 'site-desktop', title: 'La Liaison, desktop', kind: 'Web design for La Liaison', line: 'The same storefront on a laptop: “Skin worth looking closer at.”' },
];

function ReelCard({ c, active, onToggle }: { c: Clip; active: boolean; onToggle: (id: string) => void }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (v.current) v.current.muted = !active;
  }, [active]);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="w-[calc(min(50vh,520px)*0.5625)] shrink-0">
      <div className="relative h-[min(50vh,520px)] overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
        <video
          ref={v}
          src={`/assets/reel/${c.id}.mp4`}
          poster={`/assets/reel/${c.id}.jpg`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${c.title}: ${c.line}`}
          className="h-full w-full object-cover"
        />
        {c.audio && (
          <button
            type="button"
            onClick={() => onToggle(c.id)}
            aria-pressed={active}
            aria-label={`${active ? 'Mute' : 'Turn on sound for'} ${c.title}`}
            data-cursor="link"
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-bone ring-1 ring-white/25 backdrop-blur transition hover:bg-black/80"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M11 5 6 9H3v6h3l5 4V5z" />
              {active ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 5 6m0-6-5 6" />}
            </svg>
          </button>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/85 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">{c.kind}</p>
          <p className="font-display text-2xl leading-none tracking-wide text-bone">{c.title}</p>
        </figcaption>
      </div>
      <p className="mt-2 text-xs leading-snug text-mist sm:text-sm">{c.line}</p>
    </figure>
  );
}

export default function Reel() {
  const reduced = useReducedMotionPref();
  const [soundOn, setSoundOn] = useState<string | null>(null);
  const toggle = (id: string) => setSoundOn((cur) => (cur === id ? null : id));
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: sec, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const barW = useTransform(p, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const heading = (
    <div className="px-[var(--gutter)]">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.34em] text-crimson-2">
        <span className="h-px w-10 bg-crimson-2" /> The reel
      </p>
      <h2 className="font-display text-[clamp(2rem,4.6vw,3.8rem)] leading-[0.92] tracking-wide text-bone">Advertising films &amp; web design</h2>
      <p className="mt-2 max-w-xl text-sm text-mist sm:text-base">Product films, street promos and a luxury skincare storefront, made for my client La Liaison and for my own agency, T8 Advertising Agency. Tap the speaker on a film to hear it.</p>
    </div>
  );

  if (reduced) {
    return (
      <section aria-label="Reel" id="reel" className="py-16">
        {heading}
        <div className="mt-8 flex gap-5 overflow-x-auto px-[var(--gutter)] pb-4">
          {clips.map((c) => (
            <ReelCard key={c.id} c={c} active={soundOn === c.id} onToggle={toggle} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sec} aria-label="Reel" id="reel" className="relative bg-ink" style={{ height: `${Math.max(220, 120 + dist / 6)}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-6 overflow-hidden pb-8 pt-20">
        {heading}
        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 px-[var(--gutter)] will-change-transform">
          {clips.map((c) => (
            <ReelCard key={c.id} c={c} active={soundOn === c.id} onToggle={toggle} />
          ))}
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
          <motion.div className="h-full bg-crimson-2" style={{ width: barW }} />
        </div>
      </div>
    </section>
  );
}
