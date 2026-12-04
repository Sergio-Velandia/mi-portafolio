import { existsSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { CERTS, visibles } from "../data/certificaciones"

// Los datos viven en src/data/certificaciones.js y el marcado en el componente
const data = readFileSync(new URL("../data/certificaciones.js", import.meta.url), "utf8")
const jsx = readFileSync(new URL("../components/Certificaciones.jsx", import.meta.url), "utf8")
const source = data + "\n" + jsx
const en = (c) => (typeof c.title === "string" ? c.title : c.title.en)
const TIPOS = ["programa", "especializacion", "curso", "proyecto", "sena"]

describe("modelo de datos", () => {
  it("cada certificado tiene los campos del modelo", () => {
    for (const c of CERTS) {
      expect(TIPOS, en(c)).toContain(c.type)
      expect(["completo", "en-curso"], en(c)).toContain(c.status)
      expect(typeof c.isNew).toBe("boolean")
      expect(typeof c.isDestacada).toBe("boolean")
      expect(typeof c.visible).toBe("boolean")
      expect(c.date).toMatch(/^\d{4}-\d{2}$/)
    }
  })

  it("un completo se prueba con verificación, PDF o sus cursos", () => {
    for (const c of CERTS.filter((x) => x.status === "completo")) {
      expect(Boolean(c.verify || c.file || c.courses), en(c)).toBe(true)
    }
  })

  it("no hay certificados repetidos (ni sueltos dentro de un bloque)", () => {
    const titulos = CERTS.flatMap((c) => [en(c), ...(c.courses ?? []).map((k) => k.title)])
    expect(new Set(titulos).size).toBe(titulos.length)
    const enlaces = CERTS.flatMap((c) => [c.verify, c.file, ...(c.courses ?? []).flatMap((k) => [k.verify, k.file])]).filter(Boolean)
    expect(new Set(enlaces).size).toBe(enlaces.length)
  })
})

describe("certificaciones de Coursera", () => {
  it("se prueban con su enlace de verificación, no con un PDF en el repositorio", () => {
    const verify = data.match(/verify: "https:\/\/coursera\.org\/verify\/[A-Z0-9]+"/g) ?? []
    expect(verify.length).toBeGreaterThanOrEqual(4)
    for (const name of ["Power BI", "Copilot in Excel", "Docker", "MCP"]) {
      expect(existsSync(new URL(`../../public/${name}.pdf`, import.meta.url))).toBe(false)
    }
  })

  it("todo enlace externo abre en otra pestaña de forma segura", () => {
    expect(jsx).toMatch(/href=\{item\.verify\}\s+target="_blank"\s+rel="noopener noreferrer"/)
    expect(jsx.match(/target="_blank"/g).length).toBe(jsx.match(/rel="noopener noreferrer"/g).length)
  })

  it("el SENA va al final", () => {
    const ultimos = visibles.slice(-3)
    expect(ultimos.every((c) => c.type === "sena")).toBe(true)
  })
})

describe("bloques desplegables", () => {
  const gc = CERTS.find((c) => c.iconType === "googlecloud")

  it("Google Cloud tiene los 5 cursos, cada uno con su verificación en Coursera", () => {
    expect(gc.courses).toHaveLength(5)
    expect(gc.courses.every((c) => /^https:\/\/coursera\.org\/verify\/[A-Z0-9]+$/.test(c.verify))).toBe(true)
  })

  it("no dice que tengo la certificación de Database Engineer", () => {
    expect(gc.title).toEqual({ es: "Google Cloud: bases de datos en la nube", en: "Google Cloud: cloud databases" })
    expect(source).not.toMatch(/Database Engineer"|Ingeniero de bases/)
  })

  it("son <details> cerrados por defecto, con el título en el <summary>", () => {
    expect(jsx).toMatch(/<details className="cert-card cert-bloque[^"]*">/)
    expect(jsx).not.toMatch(/<details[^>]*\bopen\b/)
    expect(jsx).toMatch(/<summary className="cert-bloque-summary">[\s\S]*?<h3[^>]*>[\s\S]*?<\/h3>[\s\S]*?<\/summary>/)
  })
})
