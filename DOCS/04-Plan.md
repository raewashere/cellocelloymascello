# 04 · Plan de Trabajo — Cello, cello y más cello

> **Fecha de inicio:** 2026-12-22 · **Última actualización:** 2026-12-26 · **Versión:** 1.0 (En producción — `cellocelloymascello.com`)
> **Cliente:** Lucila García García · **Desarrollador:** Raymundo Torres Díaz

**Leyenda:** ✅ Completado · 🔄 En progreso · ⬜ Pendiente · ⛔ Bloqueado (requiere insumo del cliente)

---

## 1. Resumen de Fases

| Fase | Descripción del Hito | Estado |
|---|---|:---:|
| **Fase 0** | Descubrimiento, Brief y copia de logotipos | ✅ |
| **Fase 1** | Documentación (`01-PRD`, `02-Design-System`, `03-Architecture`, `04-Plan`) | ✅ |
| **Fase 2** | Setup de proyecto Angular + TailwindCSS v4 + SSG | ✅ |
| **Fase 3** | Design System en código (tokens, Claymorfismo + Flat, íconos) | ✅ |
| **Fase 4** | Layout y Navegación (Navbar, Footer, ScrollSpy, WhatsApp FAB) | ✅ |
| **Fase 5** | Secciones y Datos (Hero, Quién soy, Mago Diapasón, Galería, FAQ, Ubicación, Contacto) | ✅ |
| **Fase 6** | Interactividad y Animaciones (Carrusel 10 fotos, Lightbox, Fachada YouTube, Acordeón) | ✅ |
| **Fase 7** | Integración de Fotos Reales, IDs de YouTube y Semblanza Final | ✅ |
| **Fase 8** | Auditoría QA Pre-lanzamiento (Lighthouse ≥ 90, WCAG AA, OpenGraph PNG) | ✅ |
| **Fase 9** | Despliegue en producción y conexión DNS (`cellocelloymascello.com`) | ✅ |

---

## 2. Detalle de Tareas

### Fase 0 y 1 · Descubrimiento y Documentación
- ✅ Recopilar Brief completo de *Cello, cello y más cello*.
- ✅ Copiar logotipos oficiales (`completo_blanco.png` y `cello_blanco.png`) a `assets/brand/`.
- ✅ Redactar `Brief.md`, `DOCS/01-PRD.md`, `DOCS/02-Design-System.md`, `DOCS/03-Architecture.md` y `DOCS/04-Plan.md`.
- ✅ Revisión y visto bueno de documentación para iniciar Fase 2 (Setup Angular).

### Fase 2 · Setup del Proyecto Web
- ✅ Inicializar repositorio Git en la raíz y proyecto Angular en `web/` con `--routing --ssr`.
- ✅ Instalar y configurar TailwindCSS v4 (`@tailwindcss/postcss`).
- ✅ Configurar prerender estático (`outputMode: "static"`).
- ✅ Copiar logotipos a `web/public/brand/`.

### Fase 3 y 4 · Design System y Layout
- ✅ Configurar fuentes (`Fredoka` + `Nunito`) y tokens de color en `styles.css`.
- ✅ Implementar utilidades de Claymorfismo + Flat limpio y soporte `prefers-reduced-motion`.
- ✅ Construir `NavbarComponent` (sticky sobre `#183059`), `FooterComponent`, `WhatsappFabComponent` y `ScrollSpyService`.

### Fase 5 y 6 · Secciones e Interactividad
- ✅ `HeroSectionComponent`: Logo sobre `#183059`, propuesta de valor y CTA WhatsApp.
- ✅ `AboutSectionComponent`: Semblanza de Lucila García en bloques + frase resaltada en banner + espacio para retratos.
- ✅ `MagoDiapasonSectionComponent`: Bloque temático `#104911` / `#F9A620` + enlaces oficiales.
- ✅ `GallerySectionComponent`: Carrusel de 10 fotos + Lightbox + tabs de Videos (*Alumnos* [3] y *Tu maestra* [4]) con fachada YouTube.
- ✅ `FaqSectionComponent`: Acordeón accesible con 5 preguntas iniciales.
- ✅ `LocationsSectionComponent`: Sedes Tlaxcala y CDMX (Narvarte) con enlaces a Google Maps.
- ✅ `ContactSectionComponent`: WhatsApp, Instagram (`@cello_cello_y_mas_cello`, `@cello_cello_y_mago_diapason`) y Facebook.
- ✅ Páginas auxiliares: `PrivacyPage` y `NotFoundPage`.

### Fase 7 · Contenido Final *(completada)*
- ✅ Integrar semblanza final de Lucila García (versión breve con viñetas del proyecto educativo) y frase filosófica destacada en banner.
- ✅ Integrar los 7 videos definitivos de YouTube (3 de *Alumnos* y 4 de *Tu maestra*) y activar reproducción en fachada (`isPlaceholder: false`).
- ✅ Confirmar enlaces de Google Maps para ambas sedes (CDMX Narvarte y Tlaxcala).
- ✅ Sustituir placeholders por fotos finales de la maestra (4 retratos en `assets/teacher/` → `web/public/images/teacher/lucila-1..4.webp`) y 6 fotos de galería (`assets/gallery/` → `web/public/images/gallery/01..06.webp` + miniaturas), cambiando `isPlaceholder` a `false`.
- ⬜ *(Opcional)* Actualizar títulos y descripciones específicos de los 7 videos de YouTube.

### Fase 8 y 9 · QA y Despliegue
- ✅ Generar `web/public/og-image.png` (`1200×630`) con logotipo oficial `completo_blanco.png` sobre `#183059`.
- ✅ Validar QA pre-lanzamiento: 0 placeholders activos, 0 enlaces rotos, 100% imágenes con `alt` y WebP, 100% enlaces externos con `rel="noopener noreferrer"`, contraste WCAG AA verificado (sin texto blanco sobre `#F9A620`), `prefers-reduced-motion`, SEO/OpenGraph/JSON-LD y prerender SSG de las 3 rutas (`/` [128 KB], `/privacidad`, `/404`).
- ✅ Dominio `cellocelloymascello.com` adquirido.
- ✅ Desplegado en producción (Vercel) con DNS conectado y visible públicamente en `https://cellocelloymascello.com/`.

---

## 3. Registro de Decisiones (ADR)

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-22 | Usar fachada ligera (*click-to-play*) para los 7 videos de YouTube | Cargar 7 iframes simultáneamente degradaría Lighthouse Mobile por debajo de 60; la fachada mantiene ≥ 90. |
| 2026-12-22 | Usar texto `#104911` o `#183059` sobre botones `#F9A620` (nunca blanco) | `#FDFEFD` sobre `#F9A620` da 2.08:1 (falla WCAG AA); con `#104911` da 4.68:1 y con `#183059` da 6.26:1. |
| 2026-12-24 | Tipografía `Fredoka` (Display) + `Nunito` (Body) | Sustituye a `Plus Jakarta Sans` para armonizar mejor con los trazos redondeados del logo y el estilo Claymorfismo + Flat limpio. |
| 2026-12-22 | Destacar frase filosófica de Lucila como banner de ancho completo | Requisito prioritario del cliente para dar máximo énfasis a su filosofía pedagógica al cierre de la semblanza. |

---

## 4. Decisiones Abiertas / Bloqueos

- ✅ **Enlace de Google Maps Sede CDMX (Narvarte):** Confirmado (`https://maps.app.goo.gl/FJjetqJv7r1UAxfC6`); Sede Tlaxcala actualizada a `https://maps.app.goo.gl/DvBz4bWcrprwQypZ8`.
- ✅ **Contraste sobre `#F9A620`:** Se usarán únicamente combinaciones validadas WCAG AA (`#104911` o `#183059` sobre `#F9A620`).
- ✅ **Semblanza final y 7 videos de YouTube:** Integrados y compilando correctamente.
- ✅ **Fotografías integradas:** 4 retratos de la maestra (`web/public/images/teacher/lucila-1..4.webp`) y 6 fotos de galería (`web/public/images/gallery/01..06.webp` + miniaturas) optimizadas en WebP.
- ✅ **OpenGraph y QA final:** `web/public/og-image.png` (`1200×630`) generado y verificado; auditoría estática de accesibilidad, contraste, SEO y SSG aprobada.
- ✅ **Dominio `cellocelloymascello.com`:** Adquirido, desplegado en producción y visible públicamente.
