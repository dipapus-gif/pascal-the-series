import { useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { LOGOS, type Logo } from '../data/logos';
import { EASE } from './fx';
import { useReducedMotionPref } from '../hooks/useMedia';

/* ---------- which logo belongs to whom ---------- */

const ISSUER: [RegExp, string][] = [
  [/cisco/i, 'cisco'],
  [/fortinet/i, 'fortinet'],
  [/mastercard/i, 'mastercard'],
  [/^ibm/i, 'ibm'],
  [/microsoft/i, 'microsoft'],
  [/linkedin/i, 'linkedin'],
];
export const issuerLogo = (issuer: string): Logo | undefined => {
  const hit = ISSUER.find(([re]) => re.test(issuer));
  return hit ? LOGOS[hit[1]] : undefined;
};

/** Issuers whose mark is a bundled image rather than inline artwork. */
const ISSUER_IMG: [RegExp, string][] = [
  [/deloitte/i, 'deloitte.png'],
  [/uniathena/i, 'uniathena.webp'],
  [/ai security university/i, 'aisec.webp'],
  [/securiti/i, 'securiti.webp'],
  [/techcrush/i, 'techcrush.webp'],
  [/365 data/i, '365ds.webp'],
  [/365 financial/i, '365fa.webp'],
  [/hackviser/i, 'hackviser.webp'],
  [/simplilearn/i, 'simplilearn.webp'],
  [/opswat/i, 'opswat.webp'],
];
export const issuerImage = (issuer: string): string | undefined => {
  const hit = ISSUER_IMG.find(([re]) => re.test(issuer));
  return hit ? `/assets/logos/${hit[1]}` : undefined;
};

const TECH: [RegExp, string][] = [
  [/^c#/i, 'csharp'],
  [/\.net/i, 'dotnet'],
  [/powershell/i, 'powershell'],
  [/github actions/i, 'githubactions'],
  [/vercel/i, 'vercel'],
  [/netlify/i, 'netlify'],
  [/splunk/i, 'splunk'],
  [/kali/i, 'kalilinux'],
  [/^python/i, 'python'],
  [/typescript/i, 'typescript'],
  [/next\.js/i, 'nextdotjs'],
  [/postgres/i, 'postgresql'],
  [/drizzle/i, 'drizzle'],
  [/electron/i, 'electron'],
  [/fastapi/i, 'fastapi'],
  [/virtualbox/i, 'virtualbox'],
  [/ubuntu/i, 'ubuntu'],
  [/^n8n/i, 'n8n'],
  [/trello/i, 'trello'],
  [/virustotal/i, 'virustotal'],
  [/streamlit/i, 'streamlit'],
  [/scikit/i, 'scikitlearn'],
  [/pytest/i, 'pytest'],
  [/owasp/i, 'owasp'],
];
export const techLogo = (label: string): Logo | undefined => {
  const hit = TECH.find(([re]) => re.test(label));
  return hit ? LOGOS[hit[1]] : undefined;
};

/** Each project's own logo. Files come from his repos; SOC Sentinel's loads from his live site. */
type ProjectLogo = { src?: string; logo?: Logo; round?: boolean };
const PROJECT_LOGO: Record<string, ProjectLogo> = {
  'soc-sentinel': { src: 'https://socsentinelpca.netlify.app/logo.png' },
  winshield: { src: '/assets/logos/winshield.webp', round: true },
  techcrush: { src: '/assets/logos/winshield.webp', round: true },
  'naija-hub': { src: '/assets/logos/naija-hub.webp' },
  'log-anomaly-detector': { src: '/assets/logos/anomaly.webp' },
  anomaly: { src: '/assets/logos/anomaly.webp' },
  'splunk-siem': { logo: LOGOS.splunk },
  splunk: { logo: LOGOS.splunk },
};
export const projectLogo = (id: string) => PROJECT_LOGO[id];

/* ---------- the badge ---------- */

const initials = (s: string) =>
  s
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

const hue = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

function Glyph({ logo, className = '' }: { logo: Logo; className?: string }) {
  return <svg viewBox={logo.vb} className={className} aria-hidden dangerouslySetInnerHTML={{ __html: logo.body }} />;
}

/**
 * A logo badge that ignites as it scrolls in, then keeps a light sweep and a slight float tied to scroll position.
 * With no artwork it shows initials, so nothing is ever drawn as a brand it is not.
 */
export function BrandMark({
  label,
  logo,
  src,
  round,
  size = 52,
  glow = '#ff3d5a',
  delay = 0,
  className = '',
}: {
  label: string;
  logo?: Logo;
  src?: string;
  round?: boolean;
  size?: number;
  glow?: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const [broken, setBroken] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const sheen = useTransform(scrollYProgress, [0, 1], ['-130%', '230%']);
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [10, -10]);
  const rot = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-4, 4]);
  const showImg = src && !broken;
  const h = hue(label);

  return (
    <motion.div
      ref={ref}
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size, y, rotate: rot }}
      initial={reduced ? false : { opacity: 0, scale: 0.4, rotateY: -90, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      role="img"
      aria-label={`${label} logo`}
    >
      <span aria-hidden className="absolute -inset-3 -z-10 rounded-full opacity-60 blur-xl" style={{ background: `radial-gradient(circle, ${glow}55, transparent 70%)` }} />
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden ring-1 ring-white/20 backdrop-blur-sm ${round ? 'rounded-full' : 'rounded-[22%]'}`}
        style={{ background: showImg ? 'rgba(10,10,14,0.55)' : logo?.color ? 'linear-gradient(145deg,#fbf8f2,#e4dfd5)' : 'linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))' }}
      >
        {showImg ? (
          <img src={src} alt="" draggable={false} onError={() => setBroken(true)} className="h-full w-full object-contain" loading="lazy" />
        ) : logo ? (
          <Glyph logo={logo} className="h-[66%] w-[66%]" />
        ) : (
          <span
            className="font-display leading-none tracking-wider"
            style={{ fontSize: size * 0.42, color: `hsl(${h} 80% 78%)`, textShadow: `0 0 18px hsl(${h} 90% 60% / 0.5)` }}
          >
            {initials(label)}
          </span>
        )}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          style={{ left: sheen }}
        />
      </div>
    </motion.div>
  );
}

/** Small inline tech logo for stack chips. Renders nothing if there is no artwork. */
export function TechIcon({ label, className = 'h-3.5 w-3.5' }: { label: string; className?: string }) {
  const l = techLogo(label);
  return l ? <Glyph logo={l} className={`${className} shrink-0`} /> : null;
}

/* ---------- issuer marquee: drifts on its own, speeds up while the page scrolls ---------- */

export function IssuerMarquee({ issuers }: { issuers: string[] }) {
  const reduced = useReducedMotionPref();
  const x = useMotionValue(0);
  const row = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { stiffness: 90, damping: 30 });

  useAnimationFrame((_, dt) => {
    if (reduced || !row.current) return;
    const half = row.current.scrollWidth / 2;
    const speed = 36 + Math.min(Math.abs(vel.get()) * 0.12, 420);
    let next = x.get() - (speed * dt) / 1000;
    if (next <= -half) next += half;
    x.set(next);
  });

  const items = [...issuers, ...issuers];
  return (
    <div className="relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label={`Issuers: ${issuers.join(', ')}`}>
      <motion.div ref={row} style={{ x }} className="flex w-max items-center gap-8 pr-8">
        {items.map((name, i) => (
          <div key={name + i} className="flex items-center gap-3" aria-hidden={i >= issuers.length}>
            <BrandMark label={name} logo={issuerLogo(name)} src={issuerImage(name)} size={40} delay={0} />
            <span className="whitespace-nowrap text-sm font-medium text-mist">{name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
