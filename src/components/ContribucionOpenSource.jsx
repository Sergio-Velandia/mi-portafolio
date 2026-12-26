import "../App.css"
import { CONTRIBUCION } from "../data/contribucion"
import { formatMonth, useLang } from "../i18n"

// Tarjeta compacta, con los estilos de los proyectos (moss-card, tec y
// btn-proyecto), pero sin capturas ni pilares: es una contribución a un
// repositorio ajeno, no un proyecto propio.
export default function ContribucionOpenSource() {
  const { lang } = useLang()
  const t = CONTRIBUCION.text[lang]

  return (
    <section className="contribucion" id={CONTRIBUCION.id} aria-labelledby="contribucion-titulo">
      <div className="contribucion-inner">
        <article className="moss-card contribucion-card">
          <h2 id="contribucion-titulo">
            {t.title[0]}<span translate="no">{t.title[1]}</span>
          </h2>
          <p className="tec">
            <time dateTime={CONTRIBUCION.fecha}>{formatMonth(CONTRIBUCION.fecha, lang)}</time>
          </p>
          <p className="contribucion-texto">{t.desc}</p>
          <a href={CONTRIBUCION.url} target="_blank" rel="noopener noreferrer" className="btn-proyecto">
            {t.link}
          </a>
        </article>
      </div>
    </section>
  )
}
