import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { professionalProjects } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];
// headline figures, only where the project data states them
const stats = {
  'DayGate · Buoy Data Readiness Engine': [['7 to 8 h', 'sooner data readiness'], ['106', 'automated tests']],
};
const icons = ['globe', 'wave', 'chart', 'phone'];

const Icon = ({ name }) => {
  const d = {
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z',
    wave: 'M2 12c2.2 0 2.2-4 4.4-4s2.2 8 4.4 8 2.2-10 4.4-10 2.2 12 4.4 12c1.1 0 1.7-1 2.4-2',
    chart: 'M4 20V10m6 10V4m6 16v-7m6 7H2',
    phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2',
  }[name];
  return (
    <svg viewBox="0 0 24 24" width="56" height="56" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Card = ({ p, i, n, progress, onMedia }) => {
  // as later cards slide over, earlier ones settle back a little
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - i - 1) * 0.04]);
  const img = p.images?.[0];
  const slot = useRef(null);

  // Sticky offset: near the header when the card fits the screen; when it is taller
  // (phones), stick only once its bottom edge reaches the bottom of the screen, so the
  // whole card can be read before the next one slides over it.
  useEffect(() => {
    const el = slot.current;
    const card = el.firstElementChild;
    const place = () => {
      const hdr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 0;
      const fitTop = hdr + 16 + i * 16;
      el.style.top = `${Math.min(fitTop, window.innerHeight - card.offsetHeight - 12)}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(card);
    window.addEventListener('resize', place);
    return () => { ro.disconnect(); window.removeEventListener('resize', place); };
  }, [i]);

  return (
    <div className="case__slot" style={{ '--i': i }} ref={slot}>
      <motion.article className="case" style={{ scale }}>
        <div className="case__media">
          {p.video ? (
            <button className="case__play" onClick={() => onMedia({ video: p.video.src, poster: p.video.poster })} aria-label={`Play ${p.name} walkthrough video`}>
              <img src={img?.src || p.video.poster} alt="" />
              <span className="case__playIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </span>
            </button>
          ) : img ? (
            <button className="case__zoom" onClick={() => onMedia({ image: img.src, alt: `${p.name} screenshot` })} aria-label={`Expand ${p.name} image to full size`}>
              <img src={img.src} alt="" />
              <span className="case__playIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          ) : null}
        </div>
        <div className="case__body">
          {p.company && <span className="tag">{p.company}</span>}
          <h3 className="case__title">{p.name}</h3>
          <p className="case__desc">{p.desc}</p>
          {p.highlights && (
            <ul className="case__points">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          )}
          {p.stack?.length > 0 && (
            <ul className="case__stack" aria-label={`${p.name} stack`}>
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          )}
          <div className="case__foot">
            {stats[p.name] ? (
              <dl className="case__stats">
                {stats[p.name].map(([v, l]) => (
                  <div key={l}><dt>{v}</dt><dd>{l}</dd></div>
                ))}
              </dl>
            ) : <span />}
            {p.link && (
              <a className="btn btn--violet btn--sm" href={p.link} target="_blank" rel="noopener noreferrer">Open live app</a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export default function Work({ onMedia }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const featured = professionalProjects.filter((p) => p.featured);
  const rest = professionalProjects.filter((p) => !p.featured);

  return (
    <section id="work" className="work">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
      >
        Professional projects
      </motion.h2>
      <p className="section-sub">Systems I build and run in production</p>

      <div className="cases" ref={ref}>
        {featured.map((p, i) => (
          <Card key={p.name} p={p} i={i} n={featured.length} progress={scrollYProgress} onMedia={onMedia} />
        ))}
      </div>

      <ul className="minis">
        {rest.map((p, i) => (
          <motion.li
            key={p.name}
            className="mini"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease }}
          >
            <span className="mini__icon"><Icon name={icons[i % icons.length]} /></span>
            <div>
              <h3 className="mini__title">{p.name}</h3>
              <p className="mini__desc">{p.desc}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
