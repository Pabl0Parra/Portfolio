import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];
// the core of the stack, as named across the portfolio data
const words = ['React', 'Next.js', 'Python', 'Node.js', 'TypeScript', 'MySQL', 'React Native', 'Vue'];

export default function Stack() {
  return (
    <section className="stack">
      <p className="stack__lead">The stack behind the work</p>
      <motion.ul
        className="stack__words"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.07 }}
      >
        {words.map((w) => (
          <motion.li
            key={w}
            variants={{ hidden: { opacity: 0, y: 40, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
            transition={{ duration: 0.8, ease }}
          >
            {w}
          </motion.li>
        ))}
      </motion.ul>
      <a className="btn btn--violet" href="#work">See the work</a>
    </section>
  );
}
