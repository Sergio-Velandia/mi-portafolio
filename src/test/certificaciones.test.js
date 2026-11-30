import { existsSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

const source = readFileSync(new URL("../components/Certificaciones.jsx", import.meta.url), "utf8")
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
