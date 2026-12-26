# Changelog

Todos los cambios visibles de este proyecto se registran aquí.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [Sin publicar]

## [1.12.0] - 2026-12-25

### Añadido
- Sección **«Open source»** («Aportes a otros proyectos»), entre Experiencia y Proyectos, con su enlace en el menú. Muestra los aportes revisados e integrados por el autor de cada proyecto, del más reciente al más antiguo, en tarjetas horizontales: repositorio, fecha y estado «Integrado»; qué hice y las tecnologías; y los enlaces. En celular, todo en una columna.
- Primer aporte: el ejemplo para ASP.NET Core y .NET 10 de agents-md-pack, con el enlace al pull request y a la entrada de la bitácora de Moss que cuenta cómo fue.

### Cambiado
- `src/data/contribucion.js` es ahora una lista: sumar un aporte es añadir un objeto.

### Corregido
- El menú abierto en celular tiene fondo sólido: con la transparencia anterior se veía el texto del inicio detrás de los enlaces.
- En pantallas de 401 a 575 px (muchos celulares de 412 a 430 px), las tarjetas de «Mi trayectoria en números» iban en dos columnas demasiado estrechas y desbordaban la página: el navegador alejaba la vista y el botón del menú quedaba fuera de la pantalla. Ahora solo van en dos columnas si caben.

### Eliminado
- La tarjeta de la contribución al final de los proyectos (1.11.0): la reemplaza la nueva sección.

## [1.11.0] - 2026-12-25

### Añadido
- **Contribución open source: agents-md-pack.** Una tarjeta compacta después de los proyectos, en español e inglés, con el ejemplo de guía para ASP.NET Core y .NET 10 que escribí para esa librería pública de archivos AGENTS.md (diciembre de 2026) y el enlace al pull request integrado. No se presenta como proyecto propio ni cuenta en «Proyectos publicados».

### Cambiado
- El CV del botón «Descargar CV» es la versión del 25 de diciembre de 2026, que suma esa contribución. Sigue sin teléfono, con el correo del dominio.

## [1.10.1] - 2026-12-24

### Corregido
- «Hola, bienvenido» ya no se monta sobre el logo «SV» en celulares y tabletas, ni sobre «Portafolio 2026» en pantallas de unos 630 px de alto: el saludo va arriba del hero, bajo la barra, y si la pantalla es baja el hero crece en lugar de encimar el contenido.

## [1.10.0] - 2026-12-24

### Añadido
- **Vitae Tech**, mi trabajo de grado (en desarrollo, v0.4.0), como primer proyecto destacado: cuatro capturas con datos ficticios, empezando por la hoja de vida del equipo, y sus ideas principales (cada empresa ve solo lo suyo, historial que no se borra, más de 550 pruebas, PDF y QR). Solo enlaza al código: aún no tiene sitio en vivo. El enlace «Proyectos» del menú lleva a esta sección.
- Habilidades **xUnit** y **Playwright**, y EF Core en el detalle de «C# y .NET», respaldadas por Vitae Tech.

### Cambiado
- Hero, «Sobre mí», título, descripción y vista previa (Open Graph y Twitter) en español e inglés: desarrollador full-stack con C#, ASP.NET Core, PostgreSQL, React y TypeScript; después, automatización con n8n y datos con Power BI. La imagen de vista previa usa el nombre completo y muestra Vitae Tech y Moss Nexus.
- Moss Nexus v1.2.0, Moss v1.22.0 (10 rutas) y Moss Taste v1.1.1 (391 pruebas de la aplicación), al día con sus repositorios.
- El texto girado del hero se ancla arriba de la columna derecha para no montarse sobre «Ubicación», y en pantallas de hasta 400 px el subtítulo del hero es un poco más pequeño para que cada frase quepa en una línea.

### Eliminado
- El botón al repositorio Test-N8N, que ya no es público.

## [1.9.3] - 2026-12-23

### Cambiado
- El CV del botón «Descargar CV» es la versión del 23 de diciembre de 2026: desarrollador full-stack con .NET y React, estudiante de último semestre, con Vitae Tech como primer proyecto. Sigue sin teléfono, con el correo del dominio.

## [1.9.2] - 2026-12-12

### Eliminado
- Los íconos flotantes de fondo de «Habilidades»: tras la corrección de 1.9.1 se veían como siluetas detrás de las tarjetas y repetían el ícono de cada una. Se mantienen el relieve con el color de marca al pasar el cursor y la entrada escalonada.

## [1.9.1] - 2026-12-12

### Corregido
- Los íconos de fondo de «Habilidades»: el parallax los sacaba de su columna (quedaban ocultos) y el de JavaScript aparecía suelto bajo la lista de «Frontend». Ahora cada uno queda en su columna, detrás de las tarjetas.

## [1.9.0] - 2026-12-12

### Añadido
- **Microsoft Full-Stack Developer** (certificado profesional, 12 cursos) completo: primero en Destacados y a toda la fila, con su verificación en Coursera y la lista de cursos desplegable.

### Cambiado
- Con un número impar de destacados, el primero ocupa toda la fila.
- La habilidad C# y .NET menciona Blazor, respaldado por el curso del programa.
- «Mi trayectoria en números»: 15 certificados (Microsoft, 4).

## [1.8.0] - 2026-12-06

### Añadido
- **Microsoft Back-End Developer** (certificado profesional, 8 cursos) completo: pasa de «En curso» a Destacados, con su verificación en Coursera y la lista de cursos desplegable.
- Habilidad **C# y .NET** (APIs web, autenticación y despliegue), respaldada por ese certificado.

### Cambiado
- Destacados en dos columnas, para que los cuatro queden parejos.
- «Mi trayectoria en números»: 14 certificados (Microsoft, 3).

## [1.7.0] - 2026-12-03

Certificaciones reorganizadas con lo de diciembre.

### Añadido
- **Microsoft Power BI Data Analyst** (certificado profesional, 8 cursos) en Destacados, con la lista de cursos desplegable. El último curso es la preparación del examen PL-300: el sitio no dice que se tenga esa certificación.
- **Microsoft Data Analysis with SQL, Excel & Power BI** (especialización, 5 cursos) y **Agile with Atlassian Jira**, con su verificación en Coursera.
- **En curso:** Microsoft Back-End Developer, 1 de 8 cursos (Database Integration and Management), con barra de avance calculada desde los cursos y enlace al programa. Microsoft Full-Stack Developer queda en los datos, oculto hasta tener cursos.
- Etiqueta «Nuevo» en lo de diciembre, en español e inglés.
- Habilidades: SQL Server y Jira y metodologías ágiles. Power BI indica «modelado en estrella, DAX y Power Query».

### Cambiado
- La sección va en este orden: destacados, en curso, programas agrupados (desplegables, cerrados por defecto), cursos sueltos y SENA.
- Los cursos sueltos de Power BI y Excel pasan a su especialización; «Stay Ahead of the AI Curve», a Google AI Essentials; los dos de Postman, a un bloque; la especialización de JavaScript, a IBM Full-Stack. Ninguno se repite.
- Cada certificado se describe con tipo, estado, destacado, nuevo y visible en `src/data/certificaciones.js`; el componente pinta bloques y programas en curso desde ahí.
- «Mi trayectoria en números»: 13 certificados (antes 15). Cada programa o grupo de cursos cuenta como uno y lo que está en curso no cuenta.

### Corregido
- El título «Certificaciones» ya no se parte en pantallas de 375 px.

## [1.6.0] - 2026-11-29

### Añadido
- «Mi trayectoria en números» con gráficos de unidades (un cuadro por cada cosa contada), calculados desde los datos y armados uno a uno al llegar a la sección: los meses por periodo (Roblox Studio 2025 y Blender 2026), los cuatro sitios en vivo con su enlace, los certificados agrupados por emisor y los flujos de Moss Nexus, verificados frente a sin probar. Con movimiento reducido aparecen ya armados.

### Corregido
- El relieve de las tarjetas de habilidades al pasar el cursor: el grosor apilaba tres capas del color de marca y con el amarillo de JavaScript se veía desfasado. Ahora es una sola sombra en un tono atenuado.
- Pasar sobre una habilidad ya no muestra el tooltip del ícono de fondo, que quedaba cortado.

## [1.5.0] - 2026-11-29

Portafolio más directo: menos secciones y cifras calculadas.

### Eliminado
- Las secciones «Stack de trabajo» (repetía «Habilidades»), «Lo que estoy aprendiendo y experimentando ahora» y «Otros proyectos». Los repositorios no se tocan.
- La tarjeta «12+ Habilidades» y las barras de progreso de las estadísticas, que no medían nada.

### Cambiado
- «Mi trayectoria en números» se calcula desde los datos del sitio: 14 meses de experiencia (desde los periodos del CV), 4 proyectos publicados (antes «8+»), 15 certificados (el bloque de Google Cloud cuenta como uno; antes 19) y 13 flujos de n8n en Moss Nexus, 9 verificados.
- Habilidades en cuatro columnas: Frontend; Backend y bases de datos; Automatización e IA; Datos, nube y calidad. Se quitan HTML y CSS, Vite y Lua; Git y GitHub se unen; se suman TypeScript, Tailwind CSS, MySQL, Google Cloud, Power BI y Vitest.
- Los certificados pasan a `src/data/certificaciones.js`.

## [1.4.0] - 2026-11-29

### Añadido
- Cuatro certificados de Coursera: Power BI y Copilot en Excel (Microsoft), contenedores con Docker, Kubernetes y OpenShift (IBM), y MCP con n8n (LearnKartS). Sin PDF en el repositorio: cada uno enlaza a su verificación en Coursera, en otra pestaña.
- Bloque desplegable **«Google Cloud: bases de datos en la nube»**, cerrado por defecto, con 5 cursos de Cloud SQL para PostgreSQL y Cloud Spanner y su verificación. No presenta la certificación de Database Engineer, que no se tiene.
- Pruebas del orden de la sección, de la verificación por enlace y del bloque.

### Cambiado
- Los certificados del SENA pasan al final de la sección.
- «Certificaciones» en las estadísticas pasa de 10 a 19, y una prueba exige que coincida con lo que muestra la sección.

## [1.3.0] - 2026-11-21

### Añadido
- **Animación 3D** como segunda experiencia profesional, después de Roblox: animador 3D independiente de enero a julio de 2026, con Blender, Python y MCP. Sin capturas, porque es trabajo para un cliente.

### Corregido
- Roblox fue **prestación de servicios, de enero a julio de 2025**, no un contrato de aprendizaje de 6 meses, como dice el CV.
- «Meses de experiencia» pasa de 6 a 14: 7 en Roblox y 7 en animación 3D.

## [1.2.4] - 2026-11-21

### Cambiado
- CV descargable desde el hero actualizado: suma Moss Taste, la experiencia como animador 3D y Firebase. Sigue sin teléfono ni correo personal.

## [1.2.3] - 2026-11-06

### Añadido
- **Página 404 propia** para `/mi-portafolio/*`, en español e inglés, con salida al inicio del portafolio, a la portada del dominio y a los otros tres proyectos. Reemplaza a la 404 genérica de GitHub.

## [1.2.2] - 2026-11-05

### Cambiado
- README más corto: queda qué es, cómo correrlo y las reglas que no se ven en el código. Lo demás vive en el sitio, el CHANGELOG, el ROADMAP o el propio código.

## [1.2.1] - 2026-11-04

### Cambiado
- Firebase reemplaza a Supabase en las secciones de habilidades y stack de trabajo.

## [1.2.0] - 2026-11-04

### Añadido
- **Moss Taste**, el recetario de la familia, como proyecto destacado después de Moss: capturas, textos en los dos idiomas y estado «Estable · v1.1.0». Los textos alternativos avisan que las ilustraciones son generadas con IA.
- **Pantalla de entrada**: una firma de 1,8 s con el nombre sobre una línea dorada. Sale solo al llegar de afuera, se salta con un toque o una tecla, y no aparece al recargar, al navegar dentro del sitio ni con movimiento reducido. No guarda nada en el navegador.
- Pruebas de la pantalla de entrada (cuándo aparece y cuándo se va, los 3 s, que solo anime `transform` y `opacity`) y de su contraste.

### Cambiado
- El hero dice **Sergio Velandia**, como el pie, el título y el dominio. En móvil el nombre es un poco más pequeño para que quepa.
- Si la pantalla de entrada está activa, el hero ya está armado cuando se desvanece, en lugar de repetir su animación detrás de ella.
- Proyectos completados: 8+.
- La fuente del nombre se precarga para que no salte durante la entrada.

## [1.1.1] - 2026-10-26

### Añadido
- Botón **«Descargar CV»** en el hero, entre «Contáctame» y «Ver mi GitHub» (en inglés, «Download CV (Spanish)», porque el CV está en español). El CV nuevo solo muestra `contacto@sergio-velandia.dev` y el dominio, sin teléfono ni correo personal.
- Prueba que comprueba que el botón apunta a un PDF que existe y que sus metadatos no traen correos ajenos al dominio ni teléfonos.

## [1.1.0] - 2026-10-23

**Cierre de ciclo** tras Moss estable y Moss Nexus v1.0.0: proyectos al día, datos personales fuera del sitio, fase legal, accesibilidad AA y pruebas.

### Añadido
- Páginas de **privacidad** y **términos**, bilingües, como HTML estáticos generados en el build (responden 200 y se indexan). La privacidad describe solo lo que el sitio hace y cómo ejercer los derechos de la Ley 1581 escribiendo a `contacto@sergio-velandia.dev`.
- Enlaces a privacidad, términos y licencia en el pie, con aviso de que las marcas mencionadas pertenecen a sus titulares, y aviso de uso de datos junto al botón del formulario.
- Licencia **MIT** para el código (`LICENSE`) y **derechos reservados** para el contenido (`LICENSE-CONTENT`).
- Formulario: campo trampa para bots y tope de 3 envíos por hora.
- Estado y versión de cada proyecto destacado (Moss Nexus «Estable · v1.0.0», Moss «Estable · v1.14.0»).
- Imagen de vista previa propia de 1200×630 (`og-image.png`) y etiquetas `og:site_name`, `og:image:*`, `twitter:image:alt` y `og:locale:alternate`.
- Pruebas con Vitest (41): idiomas, cifras de los proyectos, orden de secciones, datos personales, metadatos, páginas legales, contraste y tope de envíos. El CI corre lint y pruebas antes de publicar.
- `ROADMAP.md` con los pendientes.

### Cambiado
- Orden de los proyectos: el videojuego (experiencia profesional), Moss Nexus, Moss y el flujo de n8n. El enlace «Proyectos» del menú lleva a Moss Nexus.
- **Moss Nexus:** 13 plantillas, 9 con el sello «Probado» en n8n 2.43.5 y 4 «Sin probar», con capturas nuevas del sitio en vivo.
- **Moss:** presenta sus 5 rutas de aprendizaje y sus seis secciones, con capturas nuevas.
- La descripción del sitio menciona Moss Nexus y Moss en los dos idiomas.
- El botón principal del hero lleva al contacto.
- Fuentes autoalojadas con @fontsource (solo los pesos que se usan): el sitio ya no contacta a Google Fonts.
- ESLint pasa a oxlint, como en Moss y Moss Nexus.

### Corregido
- El portafolio decía 14 plantillas de Moss Nexus y las daba por no probadas.
- Contraste AA: el texto atenuado, la etiqueta girada del hero, los placeholders y las etiquetas de la galería; anillo de foco visible en los campos del formulario.
- El enlace de correo ya no abre una pestaña vacía.
- Los estilos del menú fijo se aplicaban a cualquier `<nav>`.
- Los títulos de los certificados declaran su idioma real para los lectores de pantalla.
- Vite actualizado a 7.3.7: `npm audit` sin avisos.

### Eliminado
- La tarjeta de WhatsApp con el teléfono personal.
- El CV, que mostraba el correo personal y el teléfono.
- El componente `Experiencia.jsx`, que no se usaba, con sus estilos y su animación.

### Seguridad
- Una prueba falla si vuelve a aparecer un teléfono, un enlace `wa.me` o un correo fuera del dominio propio en el código o en el README.

## [1.0.1] - 2026-10-16

### Añadido
- `<link rel="canonical">` hacia `https://sergio-velandia.dev/mi-portafolio/` para que los buscadores no indexen la versión antigua de `github.io` como duplicada.
- `sitemap.xml` con la URL del dominio propio.
- `src/config/sites.js`: las URLs del portafolio, Moss y Moss Nexus en un solo lugar.

### Cambiado
- El sitio y sus proyectos hermanos (Moss y Moss Nexus) se enlazan en el dominio propio `sergio-velandia.dev`; las URLs de `github.io` redirigen solas.
- Metadatos de Open Graph y Twitter (`og:url`, `og:image`, `twitter:image`) y `homepage` de `package.json` apuntan al dominio propio.
- Correo de contacto visible: `contacto@sergio-velandia.dev` en español y `contact@sergio-velandia.dev` en inglés, en lugar del correo personal.
- README: enlaces en vivo, correo y notas de despliegue con el dominio propio.

> Las versiones anteriores a 1.0.1 no se registraron en este archivo; su detalle está en el historial de commits del repositorio.

[Sin publicar]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.12.0...HEAD
[1.12.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.11.0...v1.12.0
[1.11.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.10.1...v1.11.0
[1.10.1]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.10.0...v1.10.1
[1.10.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.9.3...v1.10.0
[1.9.3]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.9.2...v1.9.3
[1.9.2]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.9.1...v1.9.2
[1.9.1]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.2.4...v1.3.0
[1.2.4]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.2.3...v1.2.4
[1.2.3]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.2.2...v1.2.3
[1.2.2]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/Sergio-Velandia/mi-portafolio/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/Sergio-Velandia/mi-portafolio/releases/tag/v1.0.1
