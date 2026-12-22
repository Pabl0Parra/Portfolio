import { skillsSection } from '../portfolio';

export default function Skills() {
  const rows = skillsSection.data.map((d) => d.softwareSkills.map((s) => s.skillName));
  return (
    <section className="skills">
      <h2 className="section-title">Skills</h2>
      <p className="section-sub">
        Front end, back end and data, with AI coding agents part of the everyday engineering loop.
      </p>
      <div className="marquees">
        {rows.map((names, r) => (
          <div key={r} className={`marquee ${r % 2 ? 'marquee--rev' : ''}`} style={{ '--dur': `${names.length * 3.2}s` }}>
            <ul className="marquee__track">
              {[...names, ...names].map((n, i) => (
                <li key={i} aria-hidden={i >= names.length}>{n}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
