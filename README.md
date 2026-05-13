# SPA Semana 06 — Desarrollo de Aplicaciones Web (IS093A)

Aplicación frontend de página única (SPA) construida con **React + Vite**, que cumple la Guía Práctica Semana 06 del Programa de Ingeniería de Sistemas (UNCP).

## Objetivo

Demostrar:

- Arquitectura basada en componentes con JSX
- Transmisión de datos mediante **props** y composición con **children**
- **Routing client-side** con `react-router-dom` (`BrowserRouter`, `Routes`, `Route`, `NavLink`)
- **Consumo de API** con `axios` + `async/await` + `AbortController` dentro de `useEffect`
- Manejo explícito de estados: `loading`, `data`, `error`
- **Renderizado iterativo** con `.map()` y `key` estable
- **Renderizado condicional** con `&&` y operador ternario
- **Formularios controlados** con `useState` y validación local
- Estilado con **CSS Modules**
- Validación de **Client-Side Rendering (CSR)**

## Stack

| Capa | Tecnología |
|---|---|
| Build tool | Vite 8 |
| UI | React 19 |
| Routing | react-router-dom 7 |
| HTTP | axios |
| Estilos | CSS Modules |
| API | https://dummyjson.com/products |

## Estructura

```
src/
├── components/   # Componentes presentacionales (NavBar)
├── hooks/        # Hooks personalizados (useProducts)
├── pages/        # Vistas por ruta (Home, ProductList, ProductForm, NotFound)
├── services/     # Cliente axios y servicios de dominio
├── App.jsx       # Definición de rutas
└── main.jsx      # Entry point, monta BrowserRouter
```

## Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | `Home` | Landing con tarjetas de features (composición con children) |
| `/productos` | `ProductList` | Lista con búsqueda, fetch a dummyjson, skeleton de carga |
| `/formulario` | `ProductForm` | Formulario controlado con validación |
| `*` | `NotFound` | Página 404 |

## Cómo correr

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Build de producción
npm run preview  # Previsualizar build
```

## Pasos cumplidos (según la guía)

1. **Configurar proyecto** — `npm create vite@latest`, instalación de `react-router-dom` y `axios`, estructura `src/{pages,components,services,hooks}`
2. **Enrutamiento** — `BrowserRouter` en `main.jsx`, `<Routes>/<Route>` en `App.jsx`, `<NavLink>` con clase `active`
3. **Consumo de API** — `axios` + `async/await` con `try/catch` en `useEffect`, `AbortController` para cleanup, sin `.then().catch()` anidados
4. **Renderizado iterativo/condicional + formulario** — `.map()` con `key` por `id`, `&&` y ternarios, inputs controlados con `useState`
5. **Integración + auditoría DevTools** — comentarios documentan cómo `useMemo` y `AbortController` evitan trabajo y renders innecesarios

## Notas técnicas

- **¿Por qué `BrowserRouter` y no `HashRouter`?** URLs limpias y soporte adecuado para SSR/SEO si se requiere a futuro. La guía indica preferir `BrowserRouter`.
- **¿Por qué `AbortController`?** En `StrictMode` de desarrollo, los efectos se ejecutan dos veces. Sin cancelación habría peticiones duplicadas y posibles condiciones de carrera al setear estado tras desmontar.
- **¿Por qué `key={product.id}` y no `index`?** La lista puede mutar por filtros; usar `index` rompe la reconciliación de React y degrada UX.
