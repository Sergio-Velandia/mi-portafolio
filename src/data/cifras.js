// Cifras de «Mi trayectoria en números», calculadas desde los datos del sitio:
// ninguna se escribe a mano. Los desgloses alimentan los gráficos de unidades
// de cada tarjeta (un cuadro = una cosa contada).
import { SITES } from "../config/sites"
import { completos } from "./certificaciones"
import { EXPERIENCIA, mesesDe } from "./experiencia"
import { NEXUS } from "./nexus"

const periodo = (id) => EXPERIENCIA.find((e) => e.id === id)

// Grupos de emisor que se muestran por nombre; el resto va a «otros»
const EMISORES = ["IBM", "Google", "Microsoft", "Postman", "SENA"]
const grupoDe = (issuer) => {
  // Primera palabra: «Google Cloud · Coursera» es Google, «IBM · Coursera» es IBM
  const nombre = (issuer ?? "").split(/[\s·]+/)[0]
  return EMISORES.includes(nombre) ? nombre : "otros"
}

// Cada certificado, programa o bloque cuenta 1 (sus cursos no se suman aparte);
// los programas en curso y los ocultos no cuentan
const gruposCerts = completos.map((c) => grupoDe(c.issuer))

export const CIFRAS = {
  // Suma de los periodos de experiencia del CV
  meses: EXPERIENCIA.reduce((total, e) => total + mesesDe(e), 0),
  mesesRoblox: mesesDe(periodo("roblox")),
  mesesAnimacion: mesesDe(periodo("animacion-3d")),
  periodos: EXPERIENCIA.map((e) => ({ id: e.id, anio: Number(e.inicio.slice(0, 4)), meses: mesesDe(e) })),

  // Proyectos en vivo en sergio-velandia.dev (cada uno con repo público)
  proyectos: Object.keys(SITES).length,
  sitios: Object.entries(SITES).map(([id, url]) => ({ id, url })),

  certificados: gruposCerts.length,
  certsPorEmisor: [...EMISORES, "otros"]
    .map((grupo) => ({ grupo, n: gruposCerts.filter((g) => g === grupo).length }))
    .filter((g) => g.n > 0),

  // Moss Nexus
  flujos: NEXUS.cifras.plantillas,
  flujosProbados: NEXUS.cifras.probadas,
}
