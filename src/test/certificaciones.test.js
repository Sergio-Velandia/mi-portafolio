import { existsSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

// Los datos viven en src/data/certificaciones.js y el marcado en el componente
const source =
  readFileSync(new URL("../data/certificaciones.js", import.meta.url), "utf8") + "\n" +
  readFileSync(new URL("../components/Certificaciones.jsx", import.meta.url), "utf8")
const at = (text) => {
  const i = source.indexOf(text)
  expect(i, `no aparece: ${text}`).toBeGreaterThan(0)
  return i
}

describe("certificaciones de Coursera", () => {
  it("se prueban con su enlace de verificación, no con un PDF en el repositorio", () => {
    const verify = source.match(/verify: "https:\/\/coursera\.org\/verify\/[A-Z0-9]+"/g) ?? []
    expect(verify.length).toBeGreaterThanOrEqual(4)
    for (const name of ["Power BI", "Copilot in Excel", "Docker", "MCP"]) {
      expect(existsSync(new URL(`../../public/${name}.pdf`, import.meta.url))).toBe(false)
    }
  })

  it("el enlace de verificación abre en otra pestaña de forma segura", () => {
    expect(source).toMatch(/href=\{cert\.verify\}\s+target="_blank"\s+rel="noopener noreferrer"/)
  })

  it("orden: lo que ya estaba, Microsoft, Docker y MCP, y el SENA al final", () => {
    const order = [
      "Stay Ahead of the AI Curve",
      "Data Analysis and Visualization with Power BI",
      "Advanced Data Analysis & Visualization with Copilot in Excel",
      "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
      "Build MCP Automation Projects with n8n: Connect AI Clients",
      "Construcción de Bases de Datos con MySQL",
    ].map(at)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })
})

describe("bloque de Google Cloud", () => {
  const block = source.slice(source.indexOf("const GOOGLE_CLOUD = ["), source.indexOf("];", source.indexOf("const GOOGLE_CLOUD = [")))

  it("tiene los 5 cursos, cada uno con su verificación en Coursera", () => {
    expect(block.match(/verify: "https:\/\/coursera\.org\/verify\/[A-Z0-9]+"/g)).toHaveLength(5)
  })

  it("no dice que tengo la certificación de Database Engineer", () => {
    expect(source).toContain("Google Cloud: bases de datos en la nube")
    expect(source).toContain("Google Cloud: cloud databases")
    expect(source).not.toMatch(/gcTitle: "[^"]*Engineer|Database Engineer"|Ingenier/)
  })

  it("es un <details> cerrado por defecto, con el título en el <summary>", () => {
    expect(source).toMatch(/<details className="cert-card cert-bloque[^"]*">/)
    expect(source).not.toMatch(/<details[^>]*\bopen\b/)
    expect(source).toMatch(/<summary[^>]*>[\s\S]*?<h3>\{t\.gcTitle\}<\/h3>/)
  })

  it("va después de Docker y MCP, y antes del SENA", () => {
    const render = source.slice(source.indexOf("cert-grid-cursos\">"))
    const cursos = render.indexOf("cursos.map(renderCard)")
    const bloque = render.indexOf("<GoogleCloudBlock")
    const sena = render.indexOf("sena.map(renderCard)")
    expect(cursos).toBeGreaterThan(0)
    expect(cursos < bloque && bloque < sena).toBe(true)
  })
})
