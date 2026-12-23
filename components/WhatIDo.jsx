import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsSection } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];
const clean = (s) => s.replace(/^⚡\s*/, '');
// one illustration per area, drawn for this section (not project screenshots, to avoid repeats)
const art = ['/img/do/frontend.svg', '/img/do/backend.svg', '/img/do/ai.svg'];
// the data subtitle is stored in capitals; show it in sentence case
const sentence = (s) => (s.charAt(0) + s.slice(1).toLowerCase()).replace(/\bapis\b/, 'APIs');

export default function WhatIDo() {
  const [active, setActive] = useState(0);
  const items = skillsSection.data;
  const go = (i) => document.getElementById(`do-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <section id="what-i-do" className="do">
      <div className="do__grid">
        {/* intro and list stay pinned together while the panels on the right scroll */}
        <div className="do__aside">
          <div className="do__intro">
            <h2 className="do__heading">{skillsSection.title}</h2>
            <p className="do__sub">{sentence(skillsSection.subTitle)}</p>
          </div>
          <ul className="do__list">
            {items.map((it, i) => (
              <li key={it.title}>
                <button className={`do__item ${active === i ? 'is-active' : ''}`} onClick={() => go(i)}>
                  {it.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="do__panels">
          {items.map((it, i) => (
            // Active tracking sits on an untransformed wrapper and fires when it crosses the
            // middle of the screen. Watching the animated panel itself fed back: its entrance
            // offset moved it out of view, which reset it, which moved it back in (flicker).
            <motion.div
              key={it.title}
              id={`do-${i}`}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: '-50% 0px -50% 0px' }}
            >
            <motion.article
              className="do__panel"
              initial={{ opacity: 0, y: 70, rotateX: 14 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease }}
            >
              <h3 className="do__title">{it.title}</h3>
              <img className="do__art" src={art[i % art.length]} alt="" width="800" height="450" loading="lazy" />
              <ul className="do__points">
                {it.skills.map((s) => <li key={s}>{clean(s)}</li>)}
              </ul>
              <ul className="do__tools" aria-label={`${it.title} tools`}>
                {it.softwareSkills.map((s) => <li key={s.skillName}>{s.skillName}</li>)}
              </ul>
            </motion.article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
