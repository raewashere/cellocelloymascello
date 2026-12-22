# Cello, cello y más cello

> Sitio web oficial de la escuela de violonchelo y educación musical temprana **Cello, cello y más cello**, dirigida por **Lucila García García**.
> - **Dominio previsto:** `https://cellocelloymascello.com` *(pendiente de compra)*
> - **Sedes:** Ciudad de México (zona Narvarte) y Tlaxcala, Tlaxcala.

---

## 🛠️ Tecnologías y Requisitos

* **Entorno de Ejecución:** Node.js 22 LTS (ver `web/.nvmrc`)
* **Framework:** Angular 19+ (Standalone Components, Signals, SSR / Prerender estático SSG)
* **Estilos:** TailwindCSS v4 (Tokens de Claymorfismo + Flat limpio)
* **Hosting previsto:** Cloudflare Pages / Vercel

---

## 📁 Estructura del Repositorio

```text
celloymago/
├── Brief.md                    # Descubrimiento inicial y alcance acordado
├── README.md                   # Este archivo
├── DOCS/                       # Especificaciones formales del proyecto
│   ├── 01-PRD.md               # Requisitos de producto y criterios de aceptación
│   ├── 02-Design-System.md     # Paleta, contrastes WCAG, tipografía y estilo Claymorfismo + Flat
│   ├── 03-Architecture.md      # Stack, modelos TypeScript, flujo de datos y rendimiento
│   └── 04-Plan.md              # Plan por fases, checklist y bitácora de decisiones
├── assets/                     # Insumos originales entregados por el cliente
│   ├── brand/                  # Logotipos oficiales (completo_blanco.png, cello_blanco.png)
│   ├── teacher/                # Fotos de la maestra Lucila García (para "Quién soy")
│   └── gallery/                # Las 10 fotos originales para el carrusel de galería
└── web/                        # Aplicación Angular (SSG)
```

---

## 📸 Guía Rápida: Dónde colocar las fotografías

Cuando tengas las fotografías listas, colócalas en estas carpetas (nosotros las optimizaremos a WebP/AVIF y generaremos miniaturas automáticamente):

| Destino | Carpeta | Cantidad | Dimensiones recomendadas | Relación de aspecto |
|---|---|---:|---|---|
| **Logotipos** | `assets/brand/` | 2 *(ya copiados)* | PNG transparente alta resolución | Horizontal y cuadrado |
| **Quién soy (Maestra)** | `assets/teacher/` | 2–4 fotos | Mín. `1200 × 1500 px` (retrato) o `1200 × 1200 px` | `4:5` o `1:1` |
| **Galería (Carrusel)** | `assets/gallery/` | 10 fotos (`01.jpg` … `10.jpg`) | Mín. `1600 × 1200 px` (horizontal) | `4:3` o `16:10` |
| **OpenGraph (Redes)** | `web/public/og-image.png` | 1 imagen | Exacto `1200 × 630 px` (PNG/JPG) | `1.91:1` |

---

## 🚀 Desarrollo Local *(una vez inicializado `web/`)*

```bash
cd web
nvm use
npm ci
npm start          # http://localhost:4200
npm run build      # Compilación estática (SSG)
```
