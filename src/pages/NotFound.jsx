import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './NotFound.module.css'

const REDIRECT_SECONDS = 8

export default function NotFound() {
  const navigate = useNavigate()
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS)

  // Cleanup del intervalo al desmontar evita un setState fantasma si el
  // usuario navega manualmente antes del countdown.
  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(id)
          navigate('/', { replace: true })
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [navigate])

  return (
    <section className={styles.wrap}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.msg}>La ruta solicitada no existe en esta SPA.</p>
      <p className={styles.timer}>
        Redirigiendo al inicio en <strong>{seconds}</strong>s…
      </p>
      <Link to="/"><button>Volver al inicio ahora</button></Link>
    </section>
  )
}
