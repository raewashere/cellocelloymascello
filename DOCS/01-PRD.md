# 01 · PRD — Cello, cello y más cello

> **Product Requirements Document**
> Versión: 0.1 · Fecha: 2026-12-22 · Estado: Borrador para revisión
> Cliente: Lucila García García · Desarrollador: Raymundo Torres Díaz

---

## 1. Resumen Ejecutivo

**Cello, cello y más cello** es una escuela de música enfocada en dos pilares educativos con presencia en **Ciudad de México (zona Narvarte)** y **Tlaxcala, Tlaxcala**:
1. Enseñanza especializada de **violonchelo** (iniciación, nivel intermedio/avanzado, preparación para escuelas profesionales y clases recreativas para adultos y adultos mayores).
2. **Educación musical temprana** mediante el método **Mago Diapasón** (desde 1 año para estimulación auditiva y desde 3 años para lectura de partituras).

El objetivo es construir una landing page de alto rendimiento (SSG), visualmente cálida y confiable (**Claymorfismo + Flat limpio**), que posicione digitalmente a la academia, muestre la trayectoria de Lucila García García y convierta visitantes en prospectos mediante **WhatsApp**.

---

## 2. Objetivos y Métricas de Éxito

| # | Objetivo de Negocio | Métrica de Evaluación (KPI) |
|---|---|---|
| O1 | Generar cotizaciones y agendamiento de clases | Clics en CTA de WhatsApp (`wa.me/525561135670`) |
| O2 | Posicionar ambos programas (Violonchelo y Mago Diapasón) | Navegación y permanencia en secciones clave (> 1:30 min) |
| O3 | Transmitir confianza mediante evidencia real | Interacción con carrusel de fotos y reproducción de videos |
| O4 | Impulsar comunidad en redes sociales | Clics hacia `@cello_cello_y_mas_cello` y `@cello_cello_y_mago_diapason` |
| O5 | Claridad de sedes geográficas | Clics en enlaces de Google Maps (CDMX y Tlaxcala) |

---

## 3. Público Objetivo

* **Segmento Principal (Mago Diapasón / Iniciación infantil):** Madres y padres primerizos en CDMX (Narvarte y alrededores) y Tlaxcala, con interés en educación temprana de calidad para bebés y niños pequeños (1 a 6+ años).
* **Segmento Secundario (Violonchelo):** Niñas, niños y jóvenes que desean aprender violonchelo o prepararse para escuelas profesionales de música.
* **Segmento Terciario (Recreativo):** Personas adultas y adultas mayores que buscan aprender música a su ritmo, sin presiones ni comparaciones.

---

## 4. Alcance

### 4.1 Dentro del Alcance (MVP)

Sitio web responsivo de una sola página con navegación fluida por anclas y páginas auxiliares:

1. **Navbar fija:** Logotipo blanco sobre fondo `#183059`, enlaces a secciones con *scroll spy* y CTA rápido de WhatsApp.
2. **Inicio / Hero:** Identidad de *Cello, cello y más cello*, propuesta de valor (Violonchelo + Mago Diapasón en CDMX y Tlaxcala), botones CTA a WhatsApp y exploración de programas.
3. **Quién soy (Lucila García García):** Semblanza estructurada en 3 bloques claros (*Presentación*, *Formación y trayectoria artística*, *Enseñanza y proyecto educativo*), galería/retratos de la profesora y **cita destacada** sobre su filosofía de enseñanza.
4. **Mago Diapasón:** Sección diferenciada con identidad cromática propia (`#104911` y `#F9A620`) explicando el método creado por Paqui Castro (desde 1 año estimulación auditiva, desde 3 años lectura de partituras) y enlaces oficiales externos al método y al perfil docente de Lucila.
5. **Galería (Fotos y Videos):**
   - **Fotos:** Carrusel responsive preparado para **10 fotografías** con controles, indicadores y modal **Lightbox** accesible.
   - **Videos:** Pestañas o bloques diferenciados para **Alumnos** (3 videos de YouTube) y **Tu maestra** (4 videos de YouTube), cargados mediante fachada ligera (*click-to-play*) para preservar el rendimiento.
6. **Preguntas Frecuentes (FAQ):** Acordeón interactivo con 5 preguntas iniciales (placeholder editable por la clienta).
7. **Ubicación:** Tarjetas diferenciadas para **Sede Tlaxcala** y **Sede CDMX (colonia Narvarte)** con botón directo a Google Maps.
8. **Contacto y Footer:** Acceso directo a WhatsApp, ambos perfiles de Instagram (`@cello_cello_y_mas_cello` y `@cello_cello_y_mago_diapason`), navegación rápida y enlace al Aviso de Privacidad.
9. **Botón flotante de WhatsApp** (discreto, accesible y con mensaje precargado).
10. **Páginas auxiliares:** Página `404` personalizada y `Aviso de Privacidad`.

### 4.2 Fuera del Alcance (Fase Futura / Exclusiones)

* Pasarela de pagos en línea o cobro de colegiaturas dentro del sitio.
* Sistema de reservas con calendario sincronizado o login de alumnos.
* Panel CMS autogestionable (el contenido vive en `web/src/app/data/*.data.ts`).
* Blog o versión multi-idioma (versión inicial en español).

---

## 5. Requerimientos Funcionales (RF)

* **RF-01 · Navegación y Scroll Spy:** Barra superior fija sobre `#183059` con salto suave a `#inicio`, `#quien-soy`, `#mago-diapason`, `#galeria`, `#faq`, `#ubicacion`, `#contacto`. Menú hamburguesa accesible en móvil.
* **RF-02 · Semblanza Modular:** La sección *Quién soy* divide la biografía en bloques legibles con tarjetas claymórficas/flat y destaca visualmente la cita principal de Lucila García.
* **RF-03 · Sección Mago Diapasón:** Incluye botones externos con `target="_blank" rel="noopener noreferrer"` hacia:
  - `https://www.magodiapason.com/metodo-musical-mago-diapason/`
  - `https://www.magodiapason.com/profesores/lucila-garcia-tlaxcala/`
* **RF-04 · Carrusel de Fotos + Lightbox:** Carrusel con soporte para 10 fotos (navegación anterior/siguiente, indicadores, swipe/teclado) y apertura en modal Lightbox con cierre por `Escape` y bloqueo de scroll.
* **RF-05 · Galería de Videos Optimizada:** Los 7 videos de YouTube (3 de Alumnos, 4 de Tu maestra) se muestran con miniatura y botón de reproducción; el `<iframe>` se inyecta al hacer clic para evitar penalizaciones de Lighthouse.
* **RF-06 · Acordeón de FAQ:** 5 preguntas con apertura/cierre accesible (`aria-expanded`, `aria-controls`).
* **RF-07 · Contacto Directo:** Botones de WhatsApp hacia `https://wa.me/525561135670` con mensajes precargados contextuales (ej. consulta general, clases de violonchelo, clases Mago Diapasón). Enlaces verificados a ambos perfiles de Instagram.
* **RF-08 · Ubicaciones:** Tarjetas de Sede Tlaxcala y Sede CDMX (zona Narvarte) con enlaces a Google Maps.

---

## 6. Requerimientos No Funcionales (RNF)

| ID | Área | Requerimiento Técnico |
|---|---|---|
| RNF-01 | **Rendimiento** | Lighthouse Mobile ≥ 90; videos YouTube con fachada *lazy* para evitar carga anticipada de scripts externos. |
| RNF-02 | **Accesibilidad** | WCAG 2.1 AA; contraste verificado en todos los pares de color (especialmente sobre `#F9A620`); soporte `prefers-reduced-motion`. |
| RNF-03 | **SEO Técnico** | Metadatos completos, OpenGraph PNG `1200×630`, `sitemap.xml`, `robots.txt` y Schema.org (`MusicSchool` / `EducationalOrganization`). |
| RNF-04 | **Responsividad** | Mobile-first desde `360px` hasta pantallas de escritorio `1440px+`. |
| RNF-05 | **Arquitectura** | Angular 19+ con prerender estático (SSG), componentes Standalone, `OnPush` y contenido desacoplado vía `ContentService` + Signals. |

---

## 7. Insumos y Contenido del Cliente

- [x] Logotipos oficiales en blanco (`completo_blanco.png`, `cello_blanco.png`) — *ya en `assets/brand/`*.
- [x] Semblanza completa de Lucila García García y frase destacada.
- [x] 7 enlaces de videos de YouTube (3 alumnos + 4 maestra).
- [x] Enlaces oficiales de Mago Diapasón, WhatsApp, Instagram y Facebook.
- [x] Enlaces de Google Maps confirmados: Sede Tlaxcala (`https://maps.app.goo.gl/DvBz4bWcrprwQypZ8`) y Sede CDMX Narvarte (`https://maps.app.goo.gl/FJjetqJv7r1UAxfC6`).
- [x] 4 fotografías de la maestra (`assets/teacher/` → `web/public/images/teacher/lucila-1..4.webp`).
- [x] 6 fotografías para el carrusel de galería (`assets/gallery/` → `web/public/images/gallery/01..06.webp`).
- [ ] **Pendiente:** Validación de las 5 Preguntas Frecuentes definitivas.
- [ ] **Pendiente:** Adquisición del dominio `cellocelloymascello.com`.

---

## 8. Criterios de Aceptación

- [x] El logotipo blanco se presenta siempre sobre fondo `#183059` (nunca sobre fondos claros).
- [x] Todas las combinaciones de color cumplen WCAG 2.1 AA.
- [x] El carrusel soporta fotos reales optimizadas en WebP y abre correctamente el Lightbox con teclado y tacto.
- [x] Los 7 videos reproducen correctamente agrupados en *Alumnos* y *Tu maestra*.
- [x] Los botones de WhatsApp, Instagram, Facebook, Mago Diapasón y Google Maps abren los destinos correctos.
- [x] Build SSG limpio (`npm run build`) y auditoría estática QA aprobada.
