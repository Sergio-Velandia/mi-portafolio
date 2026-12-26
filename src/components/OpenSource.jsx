import "../App.css"
import { CONTRIBUCIONES } from "../data/contribucion"
import { formatMonth, useLang } from "../i18n"

// Aportes a proyectos ajenos: no son proyectos propios, así que no usan la
// plantilla de proyectos. Una tarjeta horizontal por aporte (repositorio,
// fecha y estado · qué hice y tecnologías · enlaces); en celular, una columna.
const TEXT = {
  es: {
    label: "Open source",
    title: "Aportes a otros proyectos",
    intro: "Contribuciones revisadas e integradas por los autores de cada proyecto.",
    estado: "Integrado",
    pr: "Ver el pull request",
    historia: "Leer cómo fue",
    stack: "Tecnologías",
  },
  en: {
    label: "Open source",
    title: "Contributions to other projects",
    intro: "Contributions reviewed and merged by each project's author.",
    estado: "Merged",
    pr: "View the pull request",
    historia: "Read the story (in Spanish)",
    stack: "Technologies",
  },
}

export default function OpenSource() {
  const { lang } = useLang()
  const t = TEXT[lang]

  return (
    <section className="os" id="open-source" aria-labelledby="os-titulo">
      <div className="os-inner">

        <div className="os-header reveal">
          <span className="section-label" translate="no">{t.label}</span>
          <h2 className="section-title" id="os-titulo">{t.title}</h2>
          <p className="moss-intro">{t.intro}</p>
        </div>

        <ul className="os-lista">
          {CONTRIBUCIONES.map((c) => (
            <li key={c.id} className="os-aporte">
              <div className="os-id">
                <h3 translate="no">{c.repo}</h3>
                <p className="os-meta">
                  <time dateTime={c.fecha}>{formatMonth(c.fecha, lang)}</time>
                  <span className="os-estado">{t.estado}</span>
                </p>
              </div>

              <div className="os-cuerpo">
                <p className="os-desc">{c.text[lang]}</p>
                <ul className="chips" aria-label={t.stack}>
                  {c.stack.map((s) => <li key={s} translate="no">{s}</li>)}
                </ul>
              </div>

              <div className="os-links">
                <a href={c.pr} target="_blank" rel="noopener noreferrer" className="btn-proyecto"
                  aria-label={`${t.pr}: ${c.repo}`}>
                  {t.pr}
                </a>
                {c.historia && (
                  <a href={c.historia} target="_blank" rel="noopener noreferrer" className="btn-proyecto"
                    hrefLang="es" aria-label={`${t.historia}: ${c.repo}`}>
                    {t.historia}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}
