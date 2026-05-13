import styles from './Spinner.module.css'

export default function Spinner({ label = 'Cargando…' }) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <span className={styles.spin} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  )
}
