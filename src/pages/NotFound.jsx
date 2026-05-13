import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.msg}>La ruta solicitada no existe en esta SPA.</p>
      <Link to="/"><button>Volver al inicio</button></Link>
    </section>
  )
}
