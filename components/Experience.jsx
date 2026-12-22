import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { experience, educationInfo } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];

const tabs = {
  Experience: experience.map((e) => ({
    title: `${e.role}, ${e.company}`,
    date: e.date,
    desc: e.desc,
    bullets: e.descBullets,
  })),
  Education: educationInfo.map((e) => ({
    // "Google IT Support Professional Certificate, Google" would repeat the issuer
    title: e.subHeader.includes(e.schoolName) ? e.subHeader : `${e.subHeader}, ${e.schoolName}`,
    date: e.duration,
    desc: e.desc,
    bullets: e.descBullets,
  })),
};

export default function Experience() {
  const [tab, setTab] = useState('Experience');
  const [open, setOpen] = useState(0);
  const rows = tabs[tab];

  return (
    <section id="experience" className="exp">
      <h2 className="exp__title">Experience &amp; education</h2>
      <div className="exp__tabs" role="tablist">
        {Object.keys(tabs).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={`pill ${tab === t ? 'is-active' : ''}`}
            onClick={() => { setTab(t); setOpen(0); }}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="acc" role="tabpanel">
        {rows.map((r, i) => {
          const isOpen = open === i;
          return (
            <li key={`${tab}-${r.title}`} className={`acc__row ${isOpen ? 'is-open' : ''}`}>
              <button className="acc__head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="acc__q">{r.title}</span>
                <span className="acc__date">{r.date}</span>
                <span className="acc__plus" aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="acc__body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0, transition: { duration: 0.3, ease } }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <div className="acc__inner">
                      <p>{r.desc}</p>
                      {r.bullets?.length > 0 && (
                        <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
