import { motion } from 'framer-motion';
import { greetings, professionalProjects, projects } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];
// real screens from professional and personal projects, interleaved for variety
const pro = professionalProjects.flatMap((p) => (p.images || []).map((im) => [im.src, `${p.name}: ${im.label}`]));
const personal = projects.map((p) => [p.image, p.name]);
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
          {[...tiles, ...tiles].map(([src, alt], i) => (
            <figure key={i} className="tile" aria-hidden={i >= tiles.length}>
              <img src={src} alt={i >= tiles.length ? '' : alt} loading={i < 6 ? 'eager' : 'lazy'} />
            </figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
