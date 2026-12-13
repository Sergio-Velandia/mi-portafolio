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
      if (c.status === "completo") expect(c.date, en(c)).toMatch(/^\d{4}-\d{2}$/)
    }
  })

  it("un completo se prueba con verificación, PDF o sus cursos", () => {
    for (const c of CERTS.filter((x) => x.status === "completo")) {
      expect(Boolean(c.verify || c.file || c.courses), en(c)).toBe(true)
    }
  })

  it("no hay certificados repetidos (ni sueltos que ya estén dentro de un programa)", () => {
    const titulos = CERTS.map(en)
    expect(new Set(titulos).size).toBe(titulos.length)
    const cursos = new Set(CERTS.flatMap((c) => (c.courses ?? []).map((k) => k.title)))
    expect(titulos.filter((x) => cursos.has(x))).toEqual([])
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

describe("orden y grupos (diciembre 2026)", () => {
  const find = (title) => CERTS.find((c) => en(c) === title)

  it("destacados, en curso, programas agrupados, cursos sueltos y SENA", () => {
    expect(visibles.map(en)).toEqual([
      "Microsoft Full-Stack Developer",
      "Microsoft Back-End Developer",
      "Microsoft Power BI Data Analyst",
      "IBM Full-Stack JavaScript Developer",
      "AI Automation Engineer",
      "Microsoft Data Analysis with SQL, Excel & Power BI",
      "Google AI Essentials",
      "Google Cloud: cloud databases",
      "Postman: API testing and automation",
      "Agile with Atlassian Jira",
      "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
      "Build MCP Automation Projects with n8n: Connect AI Clients",
      "Construcción de Bases de Datos con MySQL",
      "Análisis Exploratorio de Datos en Python",
      "Aplicaciones con Interfaz Gráfica en Java",
    ])
    expect(visibles.filter((c) => c.isDestacada).map(en)).toEqual(visibles.slice(0, 5).map(en))
  })

  it("Power BI Data Analyst: 8 cursos y el último es solo la preparación del examen", () => {
    const pbi = find("Microsoft Power BI Data Analyst")
    expect(pbi.verify).toBe("https://coursera.org/verify/professional-cert/F3AYT8PXPHI0")
    expect(pbi.courses).toHaveLength(8)
    expect(pbi.courses.at(-1).title).toBe("Microsoft PL-300 Exam Preparation and Practice")
  })

  it("nunca dice que tengo el PL-300 ni que soy Microsoft Certified", () => {
    const pl300 = source.match(/PL-300/g) ?? []
    expect(pl300.length).toBe(data.match(/PL-300 Exam Preparation and Practice"/g).length + 1) // +1: el comentario que lo advierte
    expect(source).not.toMatch(/Microsoft Certified|certificado PL-300|PL-300 certified|Data Analyst Associate/i)
  })

  it("IBM Full-Stack absorbe la especialización de JavaScript con su PDF", () => {
    const ibm = find("IBM Full-Stack JavaScript Developer")
    expect(ibm.includes.file).toBe("JavaScript Programming with React, Node & MongoDB.pdf")
    expect(existsSync(new URL(`../../public/${ibm.includes.file}`, import.meta.url))).toBe(true)
  })

  it("Back-End completo (dic 2026): destacado, con su verificación y los 8 cursos", () => {
    const be = find("Microsoft Back-End Developer")
    expect([be.status, be.isDestacada]).toEqual(["completo", true])
    expect(be.verify).toBe("https://coursera.org/verify/professional-cert/4QCQBW8KCE8H")
    expect(be.courses).toHaveLength(8)
    expect(be.courses.every((c) => c.done !== false)).toBe(true)
    expect(jsx).toContain("c.done !== false")
  })

  it("Full-Stack completo (dic 2026): primero en destacados, con su verificación y los 12 cursos", () => {
    const fs = find("Microsoft Full-Stack Developer")
    expect([fs.status, fs.isDestacada, fs.visible]).toEqual(["completo", true, true])
    expect(fs.verify).toBe("https://coursera.org/verify/professional-cert/8ZJJTIQY6VRG")
    expect(fs.courses).toHaveLength(12)
    expect(visibles[0]).toBe(fs)
    expect(CERTS.some((c) => c.status === "en-curso")).toBe(false)
  })

  it("los cursos sueltos que ahora están en un programa ya no tienen tarjeta propia", () => {
    for (const t of ["Stay Ahead of the AI Curve", "Data Analysis and Visualization with Power BI",
      "Advanced Data Analysis & Visualization with Copilot in Excel", "JavaScript Programming with React, Node"]) {
      expect(CERTS.some((c) => en(c) === t), t).toBe(false)
    }
  })

  it("los de diciembre llevan la etiqueta «Nuevo», traducida", () => {
    expect(CERTS.filter((c) => c.isNew).map(en)).toEqual([
      "Microsoft Full-Stack Developer",
      "Microsoft Back-End Developer",
      "Microsoft Power BI Data Analyst",
      "Microsoft Data Analysis with SQL, Excel & Power BI",
      "Agile with Atlassian Jira",
    ])
    expect(jsx).toContain('isNew: "Nuevo"')
    expect(jsx).toContain('isNew: "New"')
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
