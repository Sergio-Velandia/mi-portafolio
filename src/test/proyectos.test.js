import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { SITES } from "../config/sites"
import { MOSS } from "../data/moss"
import { NEXUS } from "../data/nexus"
import { TASTE } from "../data/taste"
import { VITAE } from "../data/vitae"

const PROJECTS = { VITAE, MOSS, NEXUS, TASTE }

// Forma de un objeto: claves y longitud de los arreglos, sin los textos
function shape(value) {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])]))
  }
  return typeof value
}

const numbers = (value) => (JSON.stringify(value).match(/\d+(\.\d+)*/g) ?? []).sort()

describe.each(Object.entries(PROJECTS))("%s", (_, project) => {
  const { es, en } = project.text

  it("tiene los mismos campos en español e inglés", () => {
    expect(shape(en)).toEqual(shape(es))
  })

  it("dice las mismas cifras en los dos idiomas", () => {
    expect(numbers(en)).toEqual(numbers(es))
  })

  it("tiene una captura por cada texto alternativo", () => {
    expect(project.images).toHaveLength(es.capturas.length)
  })
})

describe("Vitae Tech", () => {
  const vitae = readFileSync(new URL("../data/vitae.js", import.meta.url), "utf8")

  it("está en desarrollo, v0.4.0, como trabajo de grado", () => {
    expect([VITAE.text.es.status, VITAE.text.es.label]).toEqual(["En desarrollo · v0.4.0", "Trabajo de grado"])
    expect([VITAE.text.en.status, VITAE.text.en.label]).toEqual(["In development · v0.4.0", "Degree project"])
  })

  it("no tiene sitio en vivo: solo enlaza el código y no cuenta como sitio publicado", () => {
    expect(VITAE.liveUrl).toBeUndefined()
    expect(VITAE.text.es.live).toBeUndefined()
    expect(VITAE.repoUrl).toBe("https://github.com/Sergio-Velandia/Vitae-Tech")
    expect(Object.values(SITES).join(" ")).not.toMatch(/vitae/i)
  })

  it("dice «más de 550 pruebas» y deja la fuente de la cifra", () => {
    expect(VITAE.text.es.pilares.map((p) => p.nombre)).toContain("Más de 550 pruebas")
    expect(VITAE.text.en.pilares.map((p) => p.nombre)).toContain("Over 550 tests")
    expect(vitae).toContain("docs/guia-de-estudio.md, sección 8")
    expect(301 + 245 + 13).toBe(559)
  })

  it("la primera captura es la hoja de vida del equipo y no menciona una licencia", () => {
    expect(VITAE.text.es.capturas[0].label).toBe("Hoja de vida")
    expect(JSON.stringify(VITAE.text)).not.toMatch(/licencia|license|MIT/i)
  })
})

describe("Moss Nexus", () => {
  it("usa las cifras de la v1.2.0: 13 plantillas, 9 probadas", () => {
    const text = JSON.stringify(NEXUS.text)
    expect(text).not.toMatch(/\b14\b/)
    expect(NEXUS.text.es.status).toBe("Estable · v1.2.0")
    expect(NEXUS.text.es.p2.join("")).toMatch(/9 de las 13 plantillas/)
    expect(NEXUS.text.en.p2.join("")).toMatch(/9 of the 13 templates/)
  })
})

describe("Moss", () => {
  it("es estable (v1.22.0) y presenta sus 10 rutas de aprendizaje", () => {
    expect(MOSS.text.es.status).toBe("Estable · v1.22.0")
    expect(MOSS.text.es.intro).toMatch(/10 rutas de aprendizaje/)
    expect(MOSS.text.es.pilares.map((p) => p.nombre)).toContain("Rutas")
  })
})

describe("Moss Taste", () => {
  it("usa las cifras de la v1.1.1: 6 recetas, 391 y 63 pruebas", () => {
    expect(TASTE.text.es.status).toBe("Estable · v1.1.1")
    expect(TASTE.text.es.p2.join("")).toMatch(/6 recetas, 391 pruebas de la aplicación y 63 de las reglas/)
    expect(TASTE.text.en.p2.join("")).toMatch(/6 recipes, 391 application tests and 63 Firestore/)
  })

  it("avisa en los textos alternativos que las ilustraciones son generadas con IA", () => {
    expect(TASTE.text.es.capturas[0].alt).toMatch(/generadas con IA/)
    expect(TASTE.text.en.capturas[0].alt).toMatch(/AI-generated/)
  })
})

describe("certificaciones", () => {
  it("marcan el idioma real de cada título para los lectores de pantalla", () => {
    const source = readFileSync(new URL("../components/Certificaciones.jsx", import.meta.url), "utf8")
    expect(source).toContain('<h3 lang={cert.lang ?? "en"}>')
    const data = readFileSync(new URL("../data/certificaciones.js", import.meta.url), "utf8")
    expect(data.match(/lang: "es"/g)).toHaveLength(3)
  })
})
