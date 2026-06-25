import { motion } from 'framer-motion'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import { skills } from '../../data/personalData'
import styles from './Skills.module.css'

const categoryLabels = {
  frontend: 'Front-end',
  mobile: 'Mobile',
  backend: 'Back-end',
  tools: 'Ferramentas',
}

export default function Skills() {
  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  return (
    <section id="skills" className={styles.skills} aria-label="Habilidades técnicas">
      <div className="container">
        <ScrollReveal>
          <h2 className={styles.title}>
            <span className={styles.titleNumber}>03.</span> Skills
          </h2>
        </ScrollReveal>

        {Object.entries(grouped).map(([category, items], catIndex) => (
          <ScrollReveal key={category} delay={catIndex * 0.1}>
            <div className={styles.category}>
              <h3 className={styles.categoryTitle}>{categoryLabels[category] || category}</h3>
              <div className={styles.grid}>
                {items.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className={styles.card}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    whileHover={{ y: -4, scale: 1.03 }}
                  >
                    <span className={styles.skillName}>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
