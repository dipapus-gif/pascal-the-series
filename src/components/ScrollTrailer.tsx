import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';

type Chapter = { tag: string; title: string; line: string; stat: string; statLabel: string; accent: string };

const chapters: Chapter[] = [
  { tag: 'Who', title: 'Pascal Anorue', line: 'Cybersecurity analyst, ethical hacker and AI security builder, working from Nigeria for teams anywhere.', stat: '36', statLabel: 'certifications and licenses on LinkedIn', accent: '#ff3d5a' },
  { tag: 'I break', title: 'Break it, with permission', line: 'A five-day black-box test of a hospital web application chained four weaknesses into a full data breach.', stat: '2', statLabel: 'critical findings in 6', accent: '#ff3d5a' },
  { tag: 'I defend', title: 'Watch it, detect it', line: 'Splunk and Wazuh labs that catch brute force, backdoor accounts and log clearing, mapped to MITRE ATT&CK.', stat: '3', statLabel: 'ATT&CK techniques detected in Splunk', accent: '#ffb547' },
  { tag: 'I automate', title: 'Alert to phone in seconds', line: 'A suspicious file triggers an alert, a VirusTotal lookup, an AI assessment, a ticket and a notification.', stat: 'n8n', statLabel: 'one workflow from alert to phone', accent: '#a78bfa' },
  { tag: 'I design', title: 'Designed to be used', line: 'UI/UX, full-stack web and app development, with the content and advertising to launch what I build.', stat: '5', statLabel: 'disciplines beyond security', accent: '#7cc4ff' },
  { tag: 'I build', title: 'SOC Sentinel', line: 'One platform for vulnerability scanning, threat detection and incident response, with Splunk, Wazuh and an AI co-pilot.', stat: 'Live', statLabel: 'on the web today', accent: '#2fe3a0' },
];

const N = chapters.length;

function ChapterCard({ c, i, progress }: { c: Chapter; i: number; progress: MotionValue<number> }) {
  const a = i / N;
  const b = (i + 1) / N;
  const span = b - a;
  const opacity = useTransform(progress, [a, a + span * 0.18, b - span * 0.18, b], i === N - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, [a, a + span * 0.2, b - span * 0.2, b], i === N - 1 ? [60, 0, 0, 0] : [60, 0, 0, -60]);
  const blur = useTransform(progress, [a, a + span * 0.2, b - span * 0.2, b], i === N - 1 ? [14, 0, 0, 0] : [14, 0, 0, 14]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);
  const stat = useTransform(progress, [a, a + span * 0.3], [0.7, 1]);
  return (
    <motion.div style={{ opacity, y, filter }} className="absolute inset-x-0 bottom-[16vh] px-[var(--gutter)] sm:bottom-[20vh] lg:max-w-[62%]">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.34em]" style={{ color: c.accent }}>
        <span className="h-px w-10" style={{ background: c.accent }} />
        {c.tag}
      </p>
      <h2 className="font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.86] tracking-wide text-bone">{c.title}</h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg">{c.line}</p>
      <motion.div style={{ scale: stat, transformOrigin: 'left center' }} className="mt-6 flex items-end gap-4">
        <span className="font-display text-6xl leading-none sm:text-7xl" style={{ color: c.accent }}>
          {c.stat}
        </span>
        <span className="pb-1.5 text-sm text-mist">{c.statLabel}</span>
      </motion.div>
    </motion.div>
  );
}

function pad(n: number) {
  return String(Math.floor(n)).padStart(2, '0');
}

export default function ScrollTrailer() {
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const [tc, setTc] = useState('00:00:00');

  useMotionValueEvent(progress, 'change', (v) => {
    const total = 94 * 24; // 94 seconds at 24 fps
    const f = Math.max(0, Math.min(1, v)) * total;
    setTc(`${pad(f / 24 / 60)}:${pad((f / 24) % 60)}:${pad(f % 24)}`);
  });

  const scale = useTransform(progress, [0, 1], [1.28, 1.0]);
  const x = useTransform(progress, [0, 1], ['6%', '-2%']);
  const bar = useTransform(progress, [0, 0.08, 0.92, 1], ['13vh', '7vh', '7vh', '13vh']);
  const wash = useTransform(progress, [0, 0.2, 0.4, 0.6, 0.8, 1], ['#3a0610', '#3a0610', '#3a2406', '#1b1040', '#06301f', '#06301f']);
  const hint = useTransform(progress, [0, 0.06], [1, 0]);
  const barW = useTransform(progress, [0, 1], ['0%', '100%']);

  if (reduced) {
    return (
      <section aria-label="Trailer" className="relative px-[var(--gutter)] py-20">
        <div className="mx-auto grid max-w-5xl gap-12">
          {chapters.map((c) => (
            <div key={c.tag}>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.34em]" style={{ color: c.accent }}>{c.tag}</p>
              <h2 className="font-display text-5xl leading-none text-bone sm:text-7xl">{c.title}</h2>
              <p className="mt-3 max-w-xl text-bone/80">{c.line}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="Trailer" className="relative bg-ink" style={{ height: `${N * 110 + 40}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ background: wash }} />
        <motion.img
          src={profile.portrait.src}
          srcSet={profile.portrait.srcSet}
          sizes="100vw"
          alt=""
          aria-hidden
          style={{ scale, x }}
          className="absolute bottom-0 right-0 h-[92%] w-auto max-w-none select-none object-contain object-bottom opacity-60 sm:opacity-90 lg:right-[2%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

        {chapters.map((c, i) => (
          <ChapterCard key={c.tag} c={c} i={i} progress={progress} />
        ))}

        <motion.div className="absolute inset-x-0 top-0 bg-black" style={{ height: bar }} />
        <motion.div className="absolute inset-x-0 bottom-0 bg-black" style={{ height: bar }} />

        <div className="absolute inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-10 flex items-center justify-between px-[var(--gutter)] font-mono text-[11px] tracking-[0.2em] text-bone/70">
          <span>THE TRAILER</span>
          <span className="tabular-nums">{tc}</span>
        </div>
        <motion.p style={{ opacity: hint }} className="absolute inset-x-0 bottom-[10vh] text-center text-[11px] uppercase tracking-[0.4em] text-mist">
          Scroll to play
        </motion.p>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
          <motion.div className="h-full bg-crimson-2" style={{ width: barW }} />
        </div>
      </div>
    </section>
  );
}
