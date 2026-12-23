import { motion } from 'framer-motion';
import { greetings, professionalProjects, projects } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];
// real screens from professional and personal projects, interleaved for variety
const pro = professionalProjects.flatMap((p) =>
  (p.images || []).map((im) => ({ src: im.src, alt: `${p.name}: ${im.label}`, name: p.name, kind: 'Professional project', href: '#work' })));
const personal = projects.map((p) => ({ src: p.image, alt: p.name, name: p.name, kind: 'Personal project', href: '#projects' }));
const tiles = Array.from({ length: Math.max(pro.length, personal.length) }, (_, i) => [pro[i], personal[i]])
  .flat()
  .filter(Boolean);

export default function Hero() {
  const words = greetings.title.split(' ');
  return (
    <section className="hero">
      <motion.p
        className="hero__role"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        {greetings.role}
      </motion.p>
      <h1 className="hero__title" aria-label={greetings.title}>
        {words.map((w, i) => (
          <span key={i} className="hero__word" aria-hidden="true">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.9, ease }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.p
        className="hero__lead"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9, ease }}
      >
        {greetings.description}
      </motion.p>
      <motion.div
        className="hero__actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.9, ease }}
      >
        <a className="btn btn--violet" href={greetings.resumeLink} target="_blank" rel="noopener noreferrer">
          View my resume
        </a>
        <a className="btn btn--ghost" href="#contact">Get in touch</a>
      </motion.div>

      <motion.div
        className="tiles"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 1.1, ease }}
      >
        <div className="tiles__track">
          {[...tiles, ...tiles].map((t, i) => {
            const copy = i >= tiles.length; // second half only makes the loop seamless
            return (
              <figure key={i} className="tile" aria-hidden={copy}>
                <img src={t.src} alt={copy ? '' : t.alt} loading={i < 6 ? 'eager' : 'lazy'} />
                {/* on hover the tile widens and reveals this caption, as on skysoft.dev */}
                <figcaption className="tile__cap">
                  <span className="tile__kind">{t.kind}</span>
                  <span className="tile__name">{t.name}</span>
                  <a className="tile__more" href={t.href} tabIndex={copy ? -1 : undefined}>
                    See more
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
