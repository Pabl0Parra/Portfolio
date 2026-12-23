import { motion } from 'framer-motion';
import { projects } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];
// two rows, alternating projects between them; the rows glide in opposite directions
const rows = [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)];

const Shot = ({ p, copy, onMedia }) => {
  // the second copy of each row only makes the loop seamless: hide it from screen readers and the keyboard
  const tab = copy ? -1 : undefined;
  return (
    <li className="shot" aria-hidden={copy || undefined}>
      <div className="shot__img">
        <img src={p.image} alt={copy ? '' : `${p.name} screenshot`} loading="lazy" />
      </div>
      {p.link ? (
        // live projects: the centre button opens the site itself
        <a className="shot__expand shot__expand--live" href={p.link} target="_blank" rel="noopener noreferrer" tabIndex={tab} aria-label={`Open ${p.name} live site`}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      ) : (
        <button className="shot__expand" onClick={() => onMedia({ image: p.image, alt: `${p.name} screenshot` })} tabIndex={tab} aria-label={`Expand ${p.name} screenshot to full size`}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      )}
      <div className="shot__body">
        <h3 className="shot__title">{p.name}</h3>
        <p className="shot__desc">{p.desc}</p>
        <div className="shot__links">
          {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" tabIndex={tab}>Live site</a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" tabIndex={tab}>Code</a>}
        </div>
      </div>
    </li>
  );
};

export default function Personal({ onMedia }) {
  return (
    <section id="projects" className="personal">
      <h2 className="section-title">Personal projects</h2>
      <p className="section-sub">Things I built to learn, test ideas and ship for fun.</p>
      <motion.div
        className="reel"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease }}
      >
        {rows.map((row, r) => (
          <div key={r} className={`reel__row ${r % 2 ? 'reel__row--rev' : ''}`} style={{ '--dur': `${row.length * 9}s` }}>
            <ul className="reel__track">
              {[...row, ...row].map((p, i) => (
                <Shot key={`${p.name}-${i}`} p={p} copy={i >= row.length} onMedia={onMedia} />
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
