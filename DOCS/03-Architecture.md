# 03 · Arquitectura — Cello, cello y más cello

> Versión: 0.1 · Fecha: 2026-12-22 · Estado: Borrador técnico
> Documento de referencia para desarrollo, rendimiento y mantenimiento.

---

## 1. Stack Tecnológico

| Capa | Tecnología | Rol |
|---|---|---|
| **Framework** | Angular 19+ (Standalone, Signals, Control Flow, `@defer`) | Arquitectura modular y reactiva |
| **Generación Estática** | `@angular/ssr` con `outputMode: "static"` (SSG) | HTML prerenderizado para SEO y carga inmediata |
| **Estilos** | TailwindCSS v4 + `@theme` | Tokens sincronizados con `02-Design-System.md` |
| **Imágenes** | `NgOptimizedImage` + WebP | Optimización de LCP, CLS y peso |
| **Videos** | Fachada ligera (*Lite YouTube Embed*) | Carga bajo demanda del `<iframe>` al clic |
| **Hosting** | Cloudflare Pages / Vercel | CDN Edge, HTTPS y Deploy Previews |

---

## 2. Diagrama de Arquitectura

```mermaid
flowchart TD
    subgraph Browser["Cliente (HTML Prerenderizado SSG)"]
        APP[AppComponent] --> NAV[NavbarComponent + ScrollSpy]
        APP --> HOME[HomePage]
        APP --> FOOT[FooterComponent]
        APP --> WA[WhatsappFabComponent]

        HOME --> S1[HeroSection]
        HOME --> S2[AboutSection · Quién soy]
        HOME --> S3[MagoDiapasonSection]
        HOME --> S4[GallerySection · Carrusel 10 fotos + Videos]
        HOME --> S5[FaqSection · Acordeón 5 preguntas]
        HOME --> S6[LocationsSection · Tlaxcala y CDMX]
        HOME --> S7[ContactSection · WhatsApp e Instagram]
    end

    subgraph DataLayer["Capa de Datos Desacoplada"]
        D1[(site.data.ts)] --> CS[ContentService]
        D2[(about.data.ts)] --> CS
        D3[(gallery.data.ts)] --> CS
        D4[(faq.data.ts)] --> CS
        D5[(locations.data.ts)] --> CS
        CS -->|Readonly Signals| S1 & S2 & S3 & S4 & S5 & S6 & S7
    end
```

---

## 3. Estructura de Directorios (`web/`)

```text
web/
├── .nvmrc
├── vercel.json
├── public/
│   ├── brand/                # completo_blanco.png, cello_blanco.png
│   ├── images/
│   │   ├── teacher/          # Fotos de Lucila García
│   │   └── gallery/          # 10 fotos + thumbs/
│   ├── og-image.png          # 1200x630 PNG para WhatsApp/FB
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── styles.css            # @import "tailwindcss"; + @theme + utilidades clay
    └── app/
        ├── core/
        │   ├── models/       # Interfaces TypeScript (gallery, video, faq, location, site)
        │   ├── services/     # ContentService, ScrollSpyService, SeoService
        │   └── utils/        # reduced-motion.ts
        ├── data/             # Fuente de verdad editable (sin lógica)
        ├── layout/           # NavbarComponent, FooterComponent, WhatsappFabComponent
        ├── pages/            # HomePage, PrivacyPage, NotFoundPage
        ├── sections/         # Hero, About, MagoDiapason, Gallery, Faq, Locations, Contact
        └── shared/           # IconComponent, LightboxComponent, YoutubeFacadeComponent, SectionHeaderComponent
```

---

## 4. Modelos de Dominio (Interfaces TypeScript)

```typescript
export interface GalleryPhoto {
  id: string;
  src: string;
  thumbSrc: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  isPlaceholder?: boolean;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  category: 'alumnos' | 'maestra';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CampusLocation {
  id: 'tlaxcala' | 'cdmx';
  name: string;
  city: string;
  zone: string;
  description: string;
  mapsUrl: string;
  whatsappText: string;
}
```

---

## 5. Estrategia de Rendimiento, Seguridad y SEO

1. **Fachada de YouTube (`YoutubeFacadeComponent`):** Muestra la miniatura (`https://i.ytimg.com/vi/{id}/hqdefault.jpg`) y un botón clay accesible. Solo inserta el `<iframe>` de YouTube (`youtube-nocookie.com`) cuando el usuario hace clic, ahorrando ~1.5 MB de JavaScript de terceros en la carga inicial.
2. **Prerender SSG:** Rutas `/`, `/privacidad` y `/404` generadas como HTML estático; todo acceso a `window` / `IntersectionObserver` se protege con `isPlatformBrowser()` o `afterNextRender()`.
3. **Diferimiento:** Las secciones debajo del *fold* usan `@defer (on viewport)` con `@placeholder` de altura estable.
4. **SEO:** JSON-LD `MusicSchool` con las dos ubicaciones (CDMX Narvarte y Tlaxcala), perfiles de Instagram (`sameAs`) y `og:image` en PNG `1200×630`.
5. **Cabeceras de seguridad:** Configuradas en `vercel.json` (con `frame-src https://www.youtube.com https://www.youtube-nocookie.com` permitido únicamente para los embeds de video).
