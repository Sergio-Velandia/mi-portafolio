import { useEffect, useRef } from "react"
import "../App.css"
import { useLang } from "../i18n"
import { CIFRAS } from "../data/cifras"

const TITLE = { es: "Mi trayectoria en números", en: "My track record in numbers" }

// Las cifras salen de src/data/cifras.js: ninguna se escribe a mano aquí
const stats = [
  {
    id: "stat-meses",
    valor: CIFRAS.meses,
    label: { es: "Meses de experiencia", en: "Months of experience" },
    desc: {
      es: `${CIFRAS.mesesRoblox} como desarrollador de videojuegos en Roblox Studio (2025) y ${CIFRAS.mesesAnimacion} como animador 3D en Blender (ene–jul 2026).`,
      en: `${CIFRAS.mesesRoblox} as a game developer in Roblox Studio (2025) and ${CIFRAS.mesesAnimacion} as a 3D animator in Blender (Jan–Jul 2026).`,
    },
  },
  {
    id: "stat-proyectos",
    valor: CIFRAS.proyectos,
    label: { es: "Proyectos publicados", en: "Published projects" },
    desc: {
      es: "Este portafolio, Moss, Moss Nexus y Moss Taste: en vivo en sergio-velandia.dev y con repositorio público.",
      en: "This portfolio, Moss, Moss Nexus and Moss Taste: live on sergio-velandia.dev, each with a public repository.",
    },
  },
  {
    id: "stat-certs",
    valor: CIFRAS.certificados,
    label: { es: "Certificados", en: "Certificates" },
    desc: {
      es: "De IBM, Google, Microsoft, Postman, el SENA y otros. Los cursos de Google Cloud cuentan como uno.",
      en: "From IBM, Google, Microsoft, Postman, SENA and others. The Google Cloud courses count as one.",
    },
  },
  {
    id: "stat-flujos",
    valor: CIFRAS.flujos,
    label: { es: "Flujos de n8n en Moss Nexus", en: "n8n workflows in Moss Nexus" },
    desc: {
      es: `${CIFRAS.flujosProbados} verificados en una instancia real sobre Docker.`,
      en: `${CIFRAS.flujosProbados} verified on a real instance running on Docker.`,
    },
  },
]

function animateCounter(el, to) {
  let start = null
  const duration = 1400
  function step(ts) {
    if (!start) start = ts
    const progress = Math.min((ts - start) / duration, 1)
    const eased = 1 - Math.pow(2, -10 * progress)
    el.textContent = Math.round(to * eased)
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default function Stats() {
  const { lang } = useLang()
  const sectionRef = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
          stats.forEach((s) => {
            const el = document.getElementById(s.id)
            if (!el) return
            if (reduced) el.textContent = s.valor
            else animateCounter(el, s.valor)
          })
        }
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-section" id="stats" ref={sectionRef}>
      <div className="stats-inner">
        <div className="stats-header reveal">
          <h2 className="section-title">{TITLE[lang]}</h2>
        </div>

        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.id} className="stat-card">
              <div className="stat-top">
                <span className="stat-number" id={s.id}>0</span>
                <span className="stat-label">{s.label[lang]}</span>
              </div>
              <p className="stat-desc">{s.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
