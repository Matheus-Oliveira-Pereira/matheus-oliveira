import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>
          Desenvolvido por <strong>Matheus Oliveira Pereira</strong>
        </p>
        <p className={styles.tech}>React + Vite + Framer Motion</p>
      </div>
    </footer>
  )
}
