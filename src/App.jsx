import { useEffect } from "react"
import Header from "./components/Header"
import SobreMi from "./components/SobreMi"
import Habilidades from "./components/Habilidades"
import RobloxProyecto from "./components/RobloxProyecto"
import Animacion3D from "./components/Animacion3D"
import Stats from "./components/Stats"
import N8nProyecto from "./components/N8nProyecto"
import VitaeTechProject from "./components/VitaeTechProject"
import MossProject from "./components/MossProject"
import MossNexusProject from "./components/MossNexusProject"
import MossTasteProject from "./components/MossTasteProject"
import ContribucionOpenSource from "./components/ContribucionOpenSource"
import Certificaciones from "./components/Certificaciones"
import Contacto from "./components/Contacto"
import Footer from "./components/Footer"
import FloatingIcons from "./components/FloatingIcons"
import { initAllAnimations } from "./animation"
import { initExtras, typeWriterLoop } from "./extras"
import { useLang } from "./i18n"
import "./App.css"

// Frases del typewriter del hero (ver Header.jsx id="hero-subtitle")
const HERO_PHRASES = {
  es: [
    "Desarrollador Full-Stack · .NET y React",
    "APIs con C#, ASP.NET Core y PostgreSQL",
    "Interfaces con React y TypeScript",
    "Automatización con n8n y datos con Power BI",
  ],
  en: [
    "Full-Stack Developer · .NET and React",
    "APIs with C#, ASP.NET Core and PostgreSQL",
    "Front ends with React and TypeScript",
    "Automation with n8n, data with Power BI",
  ],
}

export default function App() {
  const { lang } = useLang()

  useEffect(() => {
    initAllAnimations()
    initExtras()
  }, [])

  // Se reinicia con las frases del idioma activo
  useEffect(() => typeWriterLoop("hero-subtitle", HERO_PHRASES[lang], 75, 2200), [lang])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <FloatingIcons />
      <Header />
      <main>
        {/* 1. EL GANCHO: quién eres y en qué trabajas */}
        <SobreMi />
        
        {/* 2. LA AUTORIDAD: ¡Tus credenciales pesadas (IBM, Google, n8n)! 
            Esto genera confianza inmediata antes de ver tu código. */}
        <Certificaciones />
        
        {/* 3. EL ARSENAL: El panel de 4 columnas que armamos. 
            El reclutador hará "check" mental de los requisitos de la vacante. */}
        <Habilidades />
        
        {/* 4. EXPERIENCIA: videojuego en Roblox (prestación de servicios, ene–jul 2025)
            y animación 3D independiente (ene–jul 2026). */}
        <RobloxProyecto />
        <Animacion3D />
        
        {/* 5. PROYECTOS DESTACADOS: primero Vitae Tech (trabajo de grado, .NET y React),
            luego Moss Nexus, Moss, su proyecto hermano, Moss Taste y al final el flujo de n8n.
            Después, más pequeña, la contribución open source (no es un proyecto propio). */}
        <VitaeTechProject />
        <MossNexusProject />
        <MossProject />
        <MossTasteProject />
        <N8nProyecto />
        <ContribucionOpenSource />
        
        {/* 8. EXTRAS VISUALES: Para relajar la vista y mostrar constancia. */}
        <Stats />
        
        {/* 9. EL CIERRE: Llamado a la acción. ¡Contrátame! */}
        <Contacto />
      </main>
      <Footer />
    </>
  )
}