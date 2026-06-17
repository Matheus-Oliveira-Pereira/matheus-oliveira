import { motion } from 'framer-motion'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import { personalData, education } from '../../data/personalData'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="sobre" className={styles.about} aria-label="Sobre mim">
      <div className="container">
        <ScrollReveal>
          <h2 className={styles.title}>
            <span className={styles.titleNumber}>01.</span> Sobre mim
          </h2>
        </ScrollReveal>

        <div className={styles.grid}>
          <ScrollReveal delay={0.1}>
            <div className={styles.text}>
              <p>{personalData.bio}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className={styles.education}>
              <h3 className={styles.subtitle}>Formação</h3>
              <ul className={styles.eduList}>
                {education.map((item, i) => (
                  <motion.li
                    key={i}
                    className={styles.eduItem}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className={`${styles.eduDot} ${item.status === 'current' ? styles.eduDotActive : ''}`} />
                    <div>
                      <strong>{item.title}</strong>
                      {item.institution && (
                        <span className={styles.eduInstitution}>{item.institution}</span>
                      )}
                    </div>
                    {item.status === 'current' && (
                      <span className={styles.badge}>Em andamento</span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
