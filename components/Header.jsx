import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { greetings, socialLinks } from '../portfolio';

const ease = [0.22, 1, 0.36, 1];
const links = [
  ['Professional projects', '#work'],
  ['What I do', '#what-i-do'],
  ['Personal projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const k = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="hdr__logo" onClick={() => setOpen(false)}>
        <span className="hdr__mark" aria-hidden="true">P</span>
        {greetings.name}
      </a>
      <button className="hdr__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
        <span className="hdr__burger" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            initial={{ clipPath: 'circle(0% at 94% 5%)' }}
            animate={{ clipPath: 'circle(150% at 94% 5%)' }}
            exit={{ clipPath: 'circle(0% at 94% 5%)', transition: { duration: 0.4, ease } }}
            transition={{ duration: 0.7, ease }}
          >
            <ul>
              {links.map(([label, href], i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}
                >
                  <a href={href} onClick={() => setOpen(false)}>{label}</a>
                </motion.li>
              ))}
            </ul>
            <div className="menu__foot">
              <a href={`mailto:${greetings.email}`}>{greetings.email}</a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
