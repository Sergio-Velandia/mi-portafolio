import { useEffect, useRef, useState } from "react"
import "../App.css"
import { useLang } from "../i18n"
import { CIFRAS } from "../data/cifras"

const TEXT = {
  es: {
    title: "Mi trayectoria en números",
    meses: "Meses de experiencia",
    proyectos: "Proyectos publicados",
    certs: "Certificados",
    flujos: "Flujos de n8n en Moss Nexus",
    periodos: { roblox: "Roblox Studio", "animacion-3d": "Blender" },
    sitios: { portfolio: "Portafolio", moss: "Moss", mossNexus: "Moss Nexus", mossTaste: "Moss Taste" },
    enVivo: "en vivo",
    notaProyectos: "En vivo en sergio-velandia.dev, cada uno con repositorio público.",
    otros: "Otros",
    notaCerts: "Cada programa o grupo de cursos cuenta como uno; los que están en curso no cuentan.",
    probados: "verificados en una instancia real sobre Docker",
    sinProbar: "sin probar",
    abre: "se abre en otra pestaña",
  },
  en: {
    title: "My track record in numbers",
    meses: "Months of experience",
    proyectos: "Published projects",
    certs: "Certificates",
    flujos: "n8n workflows in Moss Nexus",
    periodos: { roblox: "Roblox Studio", "animacion-3d": "Blender" },
    sitios: { portfolio: "Portfolio", moss: "Moss", mossNexus: "Moss Nexus", mossTaste: "Moss Taste" },
    enVivo: "live",
    notaProyectos: "Live on sergio-velandia.dev, each with a public repository.",
    otros: "Others",
    notaCerts: "Each program or group of courses counts as one; those in progress don't count.",
    probados: "verified on a real instance running on Docker",
    sinProbar: "untested",
    abre: "opens in a new tab",
  },
}

// Las cifras salen de src/data/cifras.js: ninguna se escribe a mano aquí
const COUNTERS = [
  { id: "stat-meses", valor: CIFRAS.meses },
  { id: "stat-proyectos", valor: CIFRAS.proyectos },
  { id: "stat-certs", valor: CIFRAS.certificados },
  { id: "stat-flujos", valor: CIFRAS.flujos },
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

// n cuadros; --i ordena su entrada escalonada dentro de la tarjeta
function Unidades({ n, desde = 0, clase = "" }) {
  return Array.from({ length: n }, (_, k) => (
    <span key={k} className={`stat-unit ${clase}`} style={{ "--i": desde + k }} />
  ))
}

export default function Stats() {
  const { lang } = useLang()
  const t = TEXT[lang]
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setVisible(true)
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        COUNTERS.forEach(({ id, valor }) => {
          const el = document.getElementById(id)
          if (!el) return
          if (reduced) el.textContent = valor
          else animateCounter(el, valor)
        })
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Posición acumulada de cada grupo, para que la entrada escalonada siga de corrido
  const conDesde = (lista) => {
    let acumulado = 0
    return lista.map((g) => {
      const desde = acumulado
      acumulado += g.n
      return { ...g, desde }
    })
  }
  const periodos = conDesde(CIFRAS.periodos.map((p) => ({ ...p, n: p.meses })))
  const grupos = conDesde(CIFRAS.certsPorEmisor)

  return (
    <section className={`stats-section${visible ? " is-visible" : ""}`} id="stats" ref={sectionRef}>
      <div className="stats-inner">
        <div className="stats-header reveal">
          <h2 className="section-title">{t.title}</h2>
        </div>

        <div className="stats-grid">
          {/* Meses: un cuadro por mes, una fila por periodo del CV */}
          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-number" id="stat-meses">0</span>
              <span className="stat-label">{t.meses}</span>
            </div>
            <ul className="stat-legend">
              {periodos.map((p) => (
                <li key={p.id} className="stat-row">
                  <span className="stat-units" aria-hidden="true">
                    <Unidades n={p.meses} desde={p.desde} />
                  </span>
                  <span className="stat-row-label">{t.periodos[p.id]} ({p.anio}) <b>{p.meses}</b></span>
                </li>
              ))}
            </ul>
          </div>

          {/* Proyectos: cada sitio en vivo, con su enlace */}
          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-number" id="stat-proyectos">0</span>
              <span className="stat-label">{t.proyectos}</span>
            </div>
            <ul className="stat-sites">
              {CIFRAS.sitios.map((s, k) => (
                <li key={s.id} style={{ "--i": k * 2 }}>
                  {s.id === "portfolio" ? (
                    <span className="stat-site">
                      <span className="live-dot" aria-hidden="true" /> {t.sitios[s.id]}
                    </span>
                  ) : (
                    <a
                      className="stat-site"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.sitios[s.id]}, ${t.enVivo} (${t.abre})`}
                    >
                      <span className="live-dot" aria-hidden="true" /> {t.sitios[s.id]}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="stat-desc">{t.notaProyectos}</p>
          </div>

          {/* Certificados: un cuadro por certificado, agrupados por emisor */}
          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-number" id="stat-certs">0</span>
              <span className="stat-label">{t.certs}</span>
            </div>
            <ul className="stat-legend stat-legend--grid">
              {grupos.map((g) => (
                <li key={g.grupo} className="stat-row">
                  <span className="stat-units" aria-hidden="true">
                    <Unidades n={g.n} desde={g.desde} />
                  </span>
                  <span className="stat-row-label">{g.grupo === "otros" ? t.otros : g.grupo} <b>{g.n}</b></span>
                </li>
              ))}
            </ul>
            <p className="stat-desc">{t.notaCerts}</p>
          </div>

          {/* Flujos: llenos los verificados, en contorno los que faltan */}
          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-number" id="stat-flujos">0</span>
              <span className="stat-label">{t.flujos}</span>
            </div>
            <span className="stat-units stat-units--wrap" aria-hidden="true">
              <Unidades n={CIFRAS.flujosProbados} clase="stat-unit--ok" />
              <Unidades n={CIFRAS.flujos - CIFRAS.flujosProbados} desde={CIFRAS.flujosProbados} clase="stat-unit--vacia" />
            </span>
            <ul className="stat-legend">
              <li className="stat-row-label"><span className="stat-unit stat-unit--ok stat-unit--muestra" aria-hidden="true" /> <b>{CIFRAS.flujosProbados}</b> {t.probados}</li>
              <li className="stat-row-label"><span className="stat-unit stat-unit--vacia stat-unit--muestra" aria-hidden="true" /> <b>{CIFRAS.flujos - CIFRAS.flujosProbados}</b> {t.sinProbar}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
