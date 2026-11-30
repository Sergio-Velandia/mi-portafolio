import { useEffect, useRef } from "react"
import "../App.css"
import { useLang } from "../i18n"

const TITLE = { es: "Mi trayectoria en números", en: "My track record in numbers" }

const stats = [
  {
    id: "stat-meses",
    label: { es: "Meses de experiencia", en: "Months of experience" },
    valor: 14,
    sufijo: "",
    porcentaje: 100,
    desc: { es: "7 como desarrollador de videojuegos en Roblox Studio (2025) y 7 como animador 3D en Blender (2026).", en: "7 as a game developer in Roblox Studio (2025) and 7 as a 3D animator in Blender (2026)." },
  },
  {
    id: "stat-proyectos",
    label: { es: "Proyectos completados", en: "Projects completed" },
    valor: 8,
    sufijo: "+",
    porcentaje: 85,
    desc: { es: "Aplicaciones web, automatizaciones con n8n, un videojuego, Moss, Moss Nexus, Moss Taste y este portafolio.", en: "Web apps, n8n automations, a video game, Moss, Moss Nexus, Moss Taste and this portfolio." },
  },
  {
    id: "stat-certs",
    label: { es: "Certificaciones", en: "Certifications" },
    valor: 19,
    sufijo: "",
    porcentaje: 100,
    desc: { es: "n8n, JavaScript, React, bases de datos en la nube, Docker, Power BI e IA.", en: "n8n, JavaScript, React, cloud databases, Docker, Power BI and AI." },
  },
  {
    id: "stat-flujs",
    label: { es: "Habilidades", en: "Skills" },
    valor: 12,
    sufijo: "+",
    porcentaje: 100,
    desc: { es: "Habilidades técnicas y herramientas que domino, como React, Node.js e IA.", en: "Technical skills and tools I master, such as React, Node.js and AI." },
  },
]

function animateCounter(el, to, suffix) {
  let start = null
  const duration = 1400
  function step(ts) {
    if (!start) start = ts
    const progress = Math.min((ts - start) / duration, 1)
    const eased = 1 - Math.pow(2, -10 * progress)
    el.textContent = Math.round(to * eased) + suffix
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
            // counter
            const el = document.getElementById(s.id)
            if (el) {
              if (reduced) el.textContent = s.valor + s.sufijo
              else animateCounter(el, s.valor, s.sufijo)
            }
            // barra (scaleX: no recalcula layout mientras se llena)
            const bar = document.getElementById(s.id + "-bar")
            if (bar) {
              setTimeout(() => {
                bar.style.transform = `scaleX(${s.porcentaje / 100})`
              }, reduced ? 0 : 200)
            }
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
                <span className="stat-number" id={s.id}>0{s.sufijo}</span>
                <span className="stat-label">{s.label[lang]}</span>
              </div>
              <div className="stat-bar-track">
                <div className="stat-bar-fill" id={s.id + "-bar"} />
              </div>
              <p className="stat-desc">{s.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}