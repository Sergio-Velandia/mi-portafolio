import "../App.css"
import { useLang } from "../i18n"

const TEXT = {
  es: {
    title: ["De la base de datos", "a la pantalla."],
    p1: "¡Hola! Soy Sergio, desarrollador Full-Stack junior y estudiante de último semestre de Tecnología en Desarrollo de Software. Desarrollo APIs con C#, ASP.NET Core y Entity Framework Core sobre PostgreSQL, y las aplicaciones web que las usan con React y TypeScript.",
    p2: ["Trabajo por fases, con pruebas y documentación. También automatizo procesos con ", " y analizo datos con SQL y Power BI."],
  },
  en: {
    title: ["From the database", "to the screen."],
    p1: "Hi! I'm Sergio, a junior Full-Stack developer and final-semester Software Development student. I build APIs with C#, ASP.NET Core and Entity Framework Core on PostgreSQL, and the React and TypeScript web apps that use them.",
    p2: ["I work in phases, with tests and documentation. I also automate processes with ", " and analyze data with SQL and Power BI."],
  },
}

export default function SobreMi() {
  const { lang } = useLang()
  const t = TEXT[lang]

  return (
    <section className="sobre-mi" id="sobre-mi">
      <div className="sobre-mi-inner">

        <div className="sobre-mi-heading reveal">
          <h2 className="section-title">
            {t.title[0]}<br />{t.title[1]}
          </h2>
        </div>

        <div className="sobre-mi-card">
          <p>{t.p1}</p>
          <br />
          <p>
            {t.p2[0]}<strong translate="no">n8n</strong>{t.p2[1]}
          </p>
        </div>

      </div>
    </section>
  )
}
