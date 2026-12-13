import { useEffect } from "react"
import {
  FaJs, FaReact, FaNodeJs, FaDocker
} from "react-icons/fa"
import {
  SiTypescript, SiTailwindcss, SiFirebase, SiPostgresql, SiMysql, SiMongodb,
  SiN8N, SiPostman, SiGooglecloud, SiVitest, SiGit, SiJira, SiDotnet
} from "react-icons/si"
import { TbApi, TbRobot, TbChartBar, TbDatabase } from "react-icons/tb"
import { initSkillsFloat, FLOAT_SIZES } from "../skillsFloat"
import "../App.css"
import { useLang } from "../i18n"

const TITLE = { es: "Habilidades", en: "Skills" }

// Nombre visible: texto fijo o { es, en } cuando se traduce
const label = (value, lang) => (typeof value === "string" ? value : value[lang])

// ── Mapa: tech key → componente de icono ──────────────────────
// Mismo set que el resto del sitio (react-icons). Power BI no tiene icono
// propio ahí: usa uno genérico de gráfico en lugar de un logo descargado;
// SQL Server, uno genérico de base de datos.
const TECH_ICONS = {
  typescript:  SiTypescript,
  javascript:  FaJs,
  react:       FaReact,
  tailwind:    SiTailwindcss,
  nodejs:      FaNodeJs,
  dotnet:      SiDotnet,
  firebase:    SiFirebase,
  postgresql:  SiPostgresql,
  mysql:       SiMysql,
  sqlserver:   TbDatabase,
  mongodb:     SiMongodb,
  n8n:         SiN8N,
  agentesia:   TbRobot,
  apisrest:    TbApi,
  postman:     SiPostman,
  googlecloud: SiGooglecloud,
  powerbi:     TbChartBar,
  jira:        SiJira,
  docker:      FaDocker,
  vitest:      SiVitest,
  git:         SiGit,
}

// ── Datos de skills ────────────────────────────────────────────
// Solo lo respaldado por un proyecto o un certificado del sitio.
const skillCategories = [
  {
    id: "frontend",
    categoria: { es: "Frontend", en: "Frontend" },
    skills: [
      { nombre: "TypeScript",   color: "#3178c6", tech: "typescript" },
      { nombre: "JavaScript",   color: "#f7df1e", tech: "javascript" },
      { nombre: "React",        color: "#61dafb", tech: "react"      },
      { nombre: "Tailwind CSS", color: "#38bdf8", tech: "tailwind"   },
    ],
    floatIcons: ["typescript", "javascript", "react", "tailwind"],
  },
  {
    id: "backend",
    categoria: { es: "Backend y bases de datos", en: "Backend & databases" },
    skills: [
      { nombre: "Node.js",    color: "#3c873a", tech: "nodejs" },
      {
        nombre: { es: "C# y .NET", en: "C# & .NET" }, color: "#512bd4", tech: "dotnet",
        detalle: { es: "APIs web, Blazor, autenticación y despliegue", en: "web APIs, Blazor, authentication and deployment" },
      },
      { nombre: { es: "Firebase (Auth y Firestore)", en: "Firebase (Auth & Firestore)" }, color: "#FFCA28", tech: "firebase" },
      { nombre: "PostgreSQL / Cloud SQL", color: "#336791", tech: "postgresql" },
      { nombre: "MySQL",      color: "#4479a1", tech: "mysql"   },
      { nombre: "SQL Server", color: "#cc2927", tech: "sqlserver" },
      { nombre: "MongoDB",    color: "#47A248", tech: "mongodb" },
    ],
    floatIcons: ["nodejs", "firebase", "postgresql", "mongodb"],
  },
  {
    id: "ia",
    categoria: { es: "Automatización e IA", en: "Automation & AI" },
    skills: [
      { nombre: "n8n", color: "#ff6a00", tech: "n8n" },
      { nombre: { es: "Agentes IA y MCP", en: "AI agents & MCP" }, color: "#7e22ce", tech: "agentesia" },
      { nombre: { es: "APIs REST y webhooks", en: "REST APIs & webhooks" }, color: "#00a2ff", tech: "apisrest" },
      { nombre: "Postman", color: "#FF6C37", tech: "postman" },
    ],
    floatIcons: ["n8n", "agentesia", "apisrest", "postman"],
  },
  {
    id: "datos",
    categoria: { es: "Datos, nube y calidad", en: "Data, cloud & quality" },
    skills: [
      { nombre: "Google Cloud", color: "#4285f4", tech: "googlecloud" },
      {
        nombre: "Power BI", color: "#f2c811", tech: "powerbi",
        detalle: { es: "modelado en estrella, DAX y Power Query", en: "star schema modeling, DAX and Power Query" },
      },
      { nombre: "Docker",       color: "#2496ED", tech: "docker"      },
      { nombre: "Vitest",       color: "#6e9f18", tech: "vitest"      },
      { nombre: { es: "Jira y metodologías ágiles", en: "Jira & agile methods" }, color: "#2684ff", tech: "jira" },
      { nombre: { es: "Git y GitHub", en: "Git & GitHub" }, color: "#f1502f", tech: "git" },
    ],
    floatIcons: ["googlecloud", "powerbi", "docker", "git"],
  },
]

// Posiciones de los iconos flotantes dentro de cada columna (% relativo)
// size viene de FLOAT_SIZES exportado en skillsFloat.js
const FLOAT_POSITIONS = [
  { top: "10%", left: "68%", opacity: 0.12 },
  { top: "36%", left: "8%",  opacity: 0.10 },
  { top: "63%", left: "52%", opacity: 0.13 },
  { top: "80%", left: "20%", opacity: 0.10 },
]

export default function Habilidades() {
  const { lang } = useLang()
  useEffect(() => {
    const cleanup = initSkillsFloat()
    return () => {
      if (typeof cleanup === "function") cleanup()
    }
  }, [])

  return (
    <section className="habilidades" id="habilidades">
      <div className="habilidades-inner">

        <div className="habilidades-header reveal">

          <h2 className="section-title">{TITLE[lang]}</h2>
        </div>

        {/* Grid de 4 columnas */}
        <div
          className="habilidades-columns"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2rem",
            marginTop: "2rem",
          }}
        >
          {skillCategories.map((columna) => (
            <div
              key={columna.id}
              className="skill-column"
              style={{ position: "relative", overflow: "visible", alignSelf: "start" }}
            >
              {/* ── Capa de iconos flotantes de fondo ── */}
              <div
                className="habilidades-bg-column"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  zIndex: 0,
                  willChange: "transform",
                  overflow: "hidden",
                }}
              >
                {columna.floatIcons.map((tech, i) => {
                  const IconComp = TECH_ICONS[tech]
                  if (!IconComp) return null
                  const pos = FLOAT_POSITIONS[i] ?? FLOAT_POSITIONS[0]
                  const size = FLOAT_SIZES[i] ?? 48
                  return (
                    <div
                      key={tech}
                      className="skills-float-icon"
                      data-tech={tech}
                      style={{
                        position: "absolute",
                        top: pos.top,
                        left: pos.left,
                        opacity: pos.opacity,
                        color: "var(--text-secondary)",
                        // position:relative necesario para el tooltip hijo absoluto
                        // (se combina con el absolute del contenedor vía inset:0)
                        transition:
                          "opacity 0.25s ease, color 0.25s ease",
                        transformOrigin: "top left",
                      }}
                    >
                      {/* El svg no debe bloquear pointer-events del wrapper */}
                      <IconComp size={size} style={{ pointerEvents: "none", display: "block" }} />
                    </div>
                  )
                })}
              </div>

              {/* ── Título de la columna ── */}
              <h3
                style={{
                  position: "relative",
                  zIndex: 1,
                  color: "#a1a1aa",
                  fontSize: "1.1rem",
                  marginBottom: "1.2rem",
                  borderBottom: "1px solid #333",
                  paddingBottom: "0.5rem",
                }}
              >
                {label(columna.categoria, lang)}
              </h3>

              {/* ── Cards apiladas ── */}
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {columna.skills.map((skill) => (
                  <div
                    key={skill.tech}
                    className="habilidad-card stagger-hidden"
                    data-tech={skill.tech}
                    style={{ "--card-accent": skill.color }}
                  >
                    {/* Icono de la tecnología + dot de color */}
                    <span className="skill-icon-wrap" aria-hidden="true">
                      {(() => {
                        const I = TECH_ICONS[skill.tech]
                        return I ? (
                          <I
                            className="skill-tech-icon"
                            size={16}
                            style={{ color: "var(--text-muted)" }}
                          />
                        ) : (
                          <span
                            className="skill-dot"
                            style={{ background: skill.color }}
                          />
                        )
                      })()}
                    </span>
                    <span className="skill-name">
                      {label(skill.nombre, lang)}
                      {skill.detalle && <small className="skill-detalle">{label(skill.detalle, lang)}</small>}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}