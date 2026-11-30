// Cifras de «Mi trayectoria en números», calculadas desde los datos del sitio:
// ninguna se escribe a mano.
import { SITES } from "../config/sites"
import { CERTS } from "./certificaciones"
import { EXPERIENCIA, mesesDe } from "./experiencia"
import { NEXUS } from "./nexus"

const periodo = (id) => EXPERIENCIA.find((e) => e.id === id)

export const CIFRAS = {
  // Suma de los periodos de experiencia del CV
  meses: EXPERIENCIA.reduce((total, e) => total + mesesDe(e), 0),
  mesesRoblox: mesesDe(periodo("roblox")),
  mesesAnimacion: mesesDe(periodo("animacion-3d")),
  // Proyectos en vivo en sergio-velandia.dev (cada uno con repo público)
  proyectos: Object.keys(SITES).length,
  // Cada tarjeta cuenta 1; el bloque de Google Cloud, con sus 5 cursos, cuenta 1
  certificados: CERTS.length + 1,
  // Moss Nexus
  flujos: NEXUS.cifras.plantillas,
  flujosProbados: NEXUS.cifras.probadas,
}
