import styles from './Alert.module.css'

// Componente presentacional reutilizable. Variantes vía prop `tone`.
// Recibe contenido vía `children` (composición — objetivo de la guía).
export default function Alert({ tone = 'info', children, action }) {
  return (
    <div className={`${styles.alert} ${styles[tone]}`} role={tone === 'error' ? 'alert' : 'status'}>
      <span>{children}</span>
      {action && <span className={styles.action}>{action}</span>}
    </div>
  )
}
