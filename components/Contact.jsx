import { motion } from 'framer-motion';
import { greetings, socialLinks } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];

// seeded random so server and client render the same sky (no hydration mismatch)
const rand = (() => { let a = 1492553846; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const r = (min, max) => min + rand() * (max - min);

// faint static stars clustered around the heading, as in the original (881 x 478 field)
const dots = Array.from({ length: 70 }, () => [r(0, 881), r(0, 478), r(1.1, 1.9)]);
// shooting stars: 1px tail, glowing head, 22.6deg, decelerating to a stop then fading
const meteors = Array.from({ length: 17 }, () => ({
  '--x': `${r(-12, 62).toFixed(1)}%`,
  '--y': `${r(-4, 68).toFixed(1)}%`,
  '--s': r(0.83, 1.29).toFixed(2),
  '--d': `${Math.round(r(320, 640))}px`,
  '--dur': `${r(7, 11).toFixed(2)}s`,
  '--delay': `${(-r(0, 11)).toFixed(2)}s`,
}));

export default function Contact() {
  return (
    <footer id="contact" className="cta">
      <div className="cta__sky" aria-hidden="true">
        <svg className="cta__dots" viewBox="0 0 881 478">
          {dots.map(([x, y, rad], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={rad.toFixed(2)} />)}
        </svg>
        {meteors.map((m, i) => <span key={i} className="meteor" style={m} />)}
      </div>
      <motion.div
        className="cta__inner"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, ease }}
      >
        <svg className="cta__spark" viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">
          <defs>
            <linearGradient id="spark" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0" stopColor="rgb(165,54,220)" />
              <stop offset="1" stopColor="rgb(119,195,243)" />
            </linearGradient>
          </defs>
          <path d="M0 22C13.984 22 22 13.984 22 0c0 13.984 8.016 22 22 22-13.984 0-22 8.016-22 22 0-13.984-8.016-22-22-22Z" fill="url(#spark)" />
        </svg>
        <h2 className="cta__title">Have a project or a role in mind? Let&rsquo;s talk.</h2>
        <a className="btn btn--violet btn--xl" href={`mailto:${greetings.email}`}>Email me</a>
        <a className="cta__sub" href={greetings.resumeLink} target="_blank" rel="noopener noreferrer">or read my resume</a>
      </motion.div>

      <nav className="foot__nav" aria-label="Footer">
        <a href="#top">Home</a>
        <a href="#work">Projects</a>
        <a href="#experience">Experience</a>
        <a href={`mailto:${greetings.email}`}>Contact</a>
      </nav>
      <div className="foot__bar">
        <span>{greetings.name} &copy; {new Date().getFullYear()}. Barcelona, Spain</span>
        <span className="foot__social">
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.43h-4v-4.8c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.85 1.25-1.85 2.54v4.88h-4v-11Z" /></svg>
          </a>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
          </a>
        </span>
      </div>
    </footer>
  );
}
