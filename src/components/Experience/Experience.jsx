import { motion } from 'framer-motion'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import { experience } from '../../data/personalData'
import styles from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experiencia" className={styles.experience} aria-label="Experiência profissional">
      <div className="container">
        <ScrollReveal>
          <h2 className={styles.title}>
            <span className={styles.titleNumber}>02.</span> Experiência
          </h2>
        </ScrollReveal>

        <div className={styles.timeline}>
          {experience.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <motion.article
                className={styles.card}
                whileHover={{ y: -4, boxShadow: '0 8px 30px var(--color-shadow-hover)' }}
                transition={{ duration: 0.2 }}
              >
                <div className={styles.timelineDot} />
                <span className={styles.period}>{item.period}</span>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.company}>{item.company}</p>
                <p className={styles.description}>{item.description}</p>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
