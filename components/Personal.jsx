import { motion } from 'framer-motion';
import { projects } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];

export default function Personal() {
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
