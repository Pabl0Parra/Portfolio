import { motion } from 'framer-motion';
import { projects } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];

export default function Personal({ onMedia }) {
  return (
    <section id="projects" className="personal">
      <h2 className="section-title">Personal projects</h2>
      <p className="section-sub">Things I built to learn, test ideas and ship for fun.</p>
      <ul className="gallery">
        {projects.map((p, i) => (
          <motion.li
            key={p.name}
            className={`shot ${i % 5 === 0 ? 'shot--wide' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease }}
          >
            <div className="shot__img">
              <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
            </div>
            {p.link ? (
              // live projects: the centre button opens the site itself
              <a className="shot__expand shot__expand--live" href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} live site`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            ) : (
              <button className="shot__expand" onClick={() => onMedia({ image: p.image, alt: `${p.name} screenshot` })} aria-label={`Expand ${p.name} screenshot to full size`}>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            )}
            <div className="shot__body">
              <h3 className="shot__title">{p.name}</h3>
              <p className="shot__desc">{p.desc}</p>
              <div className="shot__links">
                {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">Live site</a>}
                {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">Code</a>}
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
