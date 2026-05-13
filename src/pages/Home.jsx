import styles from './Home.module.css'

// Composición con children: Card recibe contenido arbitrario para demostrar
// transmisión de datos mediante props y composición declarativa con JSX.
function Card({ title, children }) {
  return (
    <article className={styles.card}>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  )
}

export default function Home() {
  const features = [
    { id: 'routing', title: 'Routing SPA', desc: 'BrowserRouter + NavLink con feedback visual.' },
    { id: 'api', title: 'Consumo de API', desc: 'axios + async/await + AbortController.' },
    { id: 'forms', title: 'Formularios', desc: 'Inputs controlados con useState y validación.' },
    { id: 'csr', title: 'CSR validado', desc: 'Render del lado del cliente, sin recargas.' },
  ]

  return (
    <section className={styles.hero}>
      <h1>SPA con React + Vite</h1>
      <p>
        Aplicación de una sola página (SPA) construida para la Guía Práctica Semana 06.
        Demuestra routing client-side, consumo de APIs con axios y formularios controlados.
      </p>
      <div className={styles.grid}>
        {features.map((f) => (
          <Card key={f.id} title={f.title}>{f.desc}</Card>
        ))}
      </div>
    </section>
  )
}
