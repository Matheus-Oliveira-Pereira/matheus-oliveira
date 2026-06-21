import { motion } from 'framer-motion'
import ScrollReveal from '../ScrollReveal/ScrollReveal'
import { projects } from '../../data/personalData'
import styles from './Projects.module.css'

const images = import.meta.glob('../../assets/*.{png,jpg,jpeg,webp}', { eager: true })

function getImage(key) {
  if (!key) return null
  const match = Object.entries(images).find(([path]) => path.includes(key))
  return match ? match[1].default : null
}

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects} aria-label="Projetos">
      <div className="container">
        <ScrollReveal>
          <h2 className={styles.title}>
            <span className={styles.titleNumber}>04.</span> Projetos
          </h2>
        </ScrollReveal>

        {projects.length === 0 ? (
          <ScrollReveal delay={0.1}>
            <div className={styles.empty}>
              <motion.div
                className={styles.emptyIcon}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <polyline points="13 2 13 9 20 9" />
                  <line x1="9" y1="13" x2="15" y2="13" />
                  <line x1="9" y1="17" x2="15" y2="17" />
                </svg>
              </motion.div>
              <p className={styles.emptyTitle}>Projetos em breve</p>
              <p className={styles.emptyText}>
                Estou organizando meus projetos para compartilhar aqui. Volte em breve!
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <div className={styles.grid}>
            {projects.map((project, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.article
                  className={styles.card}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {getImage(project.image) && (
                    <div className={styles.imageWrapper}>
                      <img src={getImage(project.image)} alt={`Preview de ${project.name}`} className={styles.image} loading="lazy" />
                    </div>
                  )}
                  <h3 className={styles.projectName}>{project.name}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>
                  {project.tech && (
                    <div className={styles.tech}>
                      {project.tech.map(t => (
                        <span key={t} className={styles.techTag}>{t}</span>
                      ))}
                    </div>
                  )}
                  <div className={styles.links}>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Código fonte de ${project.name}`}>
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo de ${project.name}`}>
                        Demo
                      </a>
                    )}
                  </div>
                </motion.article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
