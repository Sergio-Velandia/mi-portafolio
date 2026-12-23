import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { VITAE } from "../data/vitae"

const source = readFileSync(new URL("../components/Habilidades.jsx", import.meta.url), "utf8")
const techs = [...source.matchAll(/tech: "(\w+)"/g)].map(([, t]) => t)

describe("habilidades", () => {
  it("cuatro columnas con las habilidades respaldadas por proyectos o certificados", () => {
    expect(techs).toEqual([
      "typescript", "javascript", "react", "tailwind",
      "nodejs", "dotnet", "firebase", "postgresql", "mysql", "sqlserver", "mongodb",
      "n8n", "agentesia", "apisrest", "postman",
      "googlecloud", "powerbi", "docker", "vitest", "xunit", "playwright", "jira", "git",
    ])
  })

  it("SQL Server y Jira salen de los certificados de diciembre; Power BI dice qué cubre", () => {
    expect(source).toContain('detalle: { es: "modelado en estrella, DAX y Power Query", en: "star schema modeling, DAX and Power Query" }')
    expect(source).toContain('{ es: "Jira y metodologías ágiles", en: "Jira & agile methods" }')
    expect(source).not.toMatch(/PL-300|Microsoft Certified/)
  })

  it("EF Core, xUnit y Playwright: respaldados por Vitae Tech, que los nombra", () => {
    expect(source).toContain('{ es: "APIs web, EF Core, Blazor, autenticación y despliegue", en: "web APIs, EF Core, Blazor, authentication and deployment" }')
    const vitae = JSON.stringify(VITAE.text)
    for (const nombre of ["EF Core", "xUnit", "Playwright"]) expect(vitae + VITAE.stack.join(" ")).toContain(nombre)
  })

  it("ya no lista HTML y CSS, Vite, Lua ni GitHub por separado", () => {
    expect(source).not.toMatch(/"HTML & CSS"|nombre: "Vite"|nombre: "Lua"|nombre: "GitHub"/)
    expect(source).toContain('{ es: "Git y GitHub", en: "Git & GitHub" }')
  })

  it("no lista GitHub Actions: no hay nada en el sitio que lo respalde", () => {
    expect(source).not.toMatch(/GitHub Actions|githubactions/i)
  })

  it("cada habilidad tiene ícono", () => {
    const icons = source.slice(source.indexOf("const TECH_ICONS = {"), source.indexOf("const skillCategories"))
    for (const t of techs) expect(icons, t).toMatch(new RegExp(`\\b${t}:`))
  })
})

describe("sin íconos flotantes de fondo", () => {
  const float = readFileSync(new URL("../skillsFloat.js", import.meta.url), "utf8")
  const css = readFileSync(new URL("../App.css", import.meta.url), "utf8")

  it("no quedan siluetas detrás de las tarjetas", () => {
    expect(source).not.toMatch(/floatIcons|habilidades-bg-column|skills-float-icon/)
    expect(float).not.toMatch(/skills-float-icon|fi-tooltip|parallax/i)
    expect(css).not.toMatch(/skills-float-icon|fi-tooltip/)
  })

  it("el relieve sigue tomando el color de marca al pasar sobre la tarjeta", () => {
    expect(float).toContain("card.style.setProperty('--tech-color', brandColor)")
  })
})
