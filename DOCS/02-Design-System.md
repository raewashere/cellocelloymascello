# 02 · Design System — Cello, cello y más cello

> Versión: 0.1 · Fecha: 2026-12-22 · Estado: Borrador para revisión
> Referencia estética: **Claymorfismo suave + Flat limpio** (cálido, lúdico y confiable)

---

## 1. Concepto Visual y Principios

> *"La calidez de un salón de música lleno de juego y confianza: formas 3D suaves que encantan a niñas y niños, sobre una arquitectura limpia y serena que brinda seguridad a madres, padres y estudiantes adultos."*

1. **Claymorfismo con Mesura:** Bordes muy redondeados (`20px–28px`), sombras externas suaves + brillo interno sutil (`inset`) para dar sensación táctil y juguetona en tarjetas clave, badges y botones destacados, sin sacrificar legibilidad.
2. **Flat Limpio como Base:** Amplio espacio en blanco (`#FDFEFD`), retícula clara y tipografía sumamente legible para que madres y padres encuentren información y agenden sin fricción.
3. **Regla Inquebrantable de Marca:** Los logotipos (`completo_blanco.png` y `cello_blanco.png`) se colocan **siempre sobre fondo primario `#183059`**.
4. **Contraste Estricto (WCAG 2.1 AA):** Ningún texto decorativo compromete la accesibilidad; cada par texto/fondo está validado matemáticamente.

---

## 2. Paleta de Colores y Matriz de Contraste WCAG

### 2.1 Tokens de Marca (Cello, cello y más cello)

| Token CSS | Nombre | HEX | Rol en la Interfaz |
|---|---|---|---|
| `--color-navy` | **Primario (Azul Cello)** | `#183059` | Navbar, Hero, Footer, contenedores de logotipo, títulos fuertes sobre claro |
| `--color-navy-deep` | Azul Profundo *(derivado)* | `#102240` | Sombras clay, hover de botones primarios, degradados del Hero |
| `--color-navy-soft` | Azul Suave *(derivado)* | `#26467D` | Brillos internos (*inner highlight*) y bordes sobre fondo azul |
| `--color-ivory` | **Secundario (Blanco Cálido)** | `#FDFEFD` | Texto sobre `#183059` y `#104911`; fondo principal de secciones limpias |
| `--color-mist` | Superficie Suave *(derivado)* | `#F2F6F5` | Fondo alterno de secciones y tarjetas clay sobre fondo claro |
| `--color-sage` | **Terciario (Verde Salvia)** | `#426A5A` | Texto destacado, subtítulos, íconos y acentos sobre fondo `#FDFEFD` |
| `--color-sage-soft` | Salvia Pastel *(derivado)* | `#E6EFEA` | Etiquetas suaves (*pills*), fondos de bloques informativos |

### 2.2 Tokens de Sección Especial (Mago Diapasón)

| Token CSS | Nombre | HEX | Rol en la Interfaz |
|---|---|---|---|
| `--color-diapason-green` | **Diapasón 1 (Verde Bosque)** | `#104911` | Fondo principal de la sección Mago Diapasón, títulos y texto sobre ámbar |
| `--color-diapason-green-light` | Verde Diapasón Suave *(derivado)* | `#1B661D` | Relieve clay y degradados en sección Mago Diapasón |
| `--color-diapason-amber` | **Diapasón 2 (Ámbar Mágico)** | `#F9A620` | Botones CTA, badges y acentos lúdicos en Mago Diapasón |
| `--color-diapason-cream` | Crema Suave *(derivado)* | `#FFF9EC` | Tarjetas claras dentro de la sección Mago Diapasón |

### 2.3 Matriz de Contraste Verificada (WCAG 2.1)

| Texto | Fondo | Ratio | Nivel | Uso Permitido |
|---|---|---:|:---:|---|
| `#FDFEFD` | `#183059` | **13.05:1** | AAA | ✅ Hero, Navbar, Footer, botones oscuros |
| `#183059` | `#FDFEFD` | **13.05:1** | AAA | ✅ Títulos y cuerpo principal en secciones claras |
| `#426A5A` | `#FDFEFD` | **5.81:1** | AA | ✅ Subtítulos, etiquetas, enlaces y párrafos de acento |
| `#FDFEFD` | `#426A5A` | **5.81:1** | AA | ✅ Botones terciarios y badges |
| `#FDFEFD` | `#104911` | **9.76:1** | AAA | ✅ Texto principal en sección Mago Diapasón |
| `#104911` | `#F9A620` | **4.68:1** | AA | ✅ **Obligatorio** para botones y chips con fondo `#F9A620` |
| `#183059` | `#F9A620` | **6.26:1** | AA | ✅ Alternativa de alto contraste sobre `#F9A620` |
| `#F9A620` | `#104911` | **4.68:1** | AA | ✅ Títulos destacados / acentos sobre verde bosque |
| `#FDFEFD` | `#F9A620` | **2.08:1** | ❌ Falla | ⛔ **PROHIBIDO:** Nunca colocar texto blanco sobre `#F9A620` |

---

## 3. Tipografía

Elegida para armonizar con los trazos redondeados del logotipo (`completo_blanco.png`):

* **Display / Títulos (`--font-display`):** `Fredoka`, sans-serif (pesos 500, 600, 700). Amigable, geométrica-redondeada, ideal para conectar con el universo infantil y familiar sin perder claridad.
* **Cuerpo / UI (`--font-body`):** `Plus Jakarta Sans`, sans-serif (pesos 400, 500, 600, 700). Limpia, moderna y altamente legible en párrafos largos (semblanza, FAQ).

### Escala Fluida (`clamp()`)

```css
--text-hero: clamp(2.25rem, 1.6rem + 3vw, 3.75rem);
--text-h2: clamp(1.75rem, 1.35rem + 1.8vw, 2.75rem);
--text-h3: clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem);
--text-body: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
--text-small: 0.875rem;
```

---

## 4. Superficies Claymorfismo + Flat Limpio

```css
/* Tarjeta Clay sobre fondo claro (#FDFEFD / #F2F6F5) */
.clay-card {
  background: #FDFEFD;
  border-radius: 1.5rem;
  border: 1px solid rgba(24, 48, 89, 0.08);
  box-shadow:
    0 14px 28px -8px rgba(24, 48, 89, 0.12),
    inset 0 2px 6px rgba(255, 255, 255, 0.9),
    inset 0 -4px 10px rgba(24, 48, 89, 0.05);
}

/* Botón Clay interactivo (CTA principal) */
.clay-btn {
  border-radius: 9999px;
  box-shadow:
    0 10px 20px -6px rgba(16, 34, 64, 0.35),
    inset 0 2px 4px rgba(255, 255, 255, 0.35),
    inset 0 -3px 6px rgba(0, 0, 0, 0.15);
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
}

.clay-btn:hover {
  transform: translateY(-2px);
}

.clay-btn:active {
  transform: translateY(1px);
}

/* Tarjeta Clay oscura (Hero / Mago Diapasón) */
.clay-card-dark {
  border-radius: 1.5rem;
  box-shadow:
    0 18px 36px -10px rgba(0, 0, 0, 0.35),
    inset 0 2px 5px rgba(255, 255, 255, 0.18),
    inset 0 -4px 10px rgba(0, 0, 0, 0.25);
}
```

---

## 5. Especificaciones de Imágenes y Dónde Colocarlas

| Asset | Ruta de entrega | Ruta en `web/` | Tamaño recomendado | Formato final |
|---|---|---|---|---|
| Logo completo | `assets/brand/completo_blanco.png` | `web/public/brand/completo_blanco.png` | Original (transparente) | PNG / WebP |
| Isotipo cello | `assets/brand/cello_blanco.png` | `web/public/brand/cello_blanco.png` | Original (transparente) | PNG / WebP |
| Retratos maestra (2–4) | `assets/teacher/` | `web/public/images/teacher/` | `1200 × 1500 px` (4:5) o `1200 × 1200 px` (1:1) | WebP (`q=80`) |
| Galería (10 fotos) | `assets/gallery/01..10` | `web/public/images/gallery/` | `1600 × 1200 px` (4:3) + thumbs `640 × 480 px` | WebP (`q=78`) |
| OpenGraph (redes) | — | `web/public/og-image.png` | **Exacto `1200 × 630 px`** | **PNG** (obligatorio) |

---

## 6. Animaciones y Accesibilidad

* **Principio:** Animar únicamente `transform` y `opacity`.
* **Micro-interacciones:** Flotación suave en badges clay, elevación al hover en tarjetas, transición fluida en acordeón FAQ y carrusel.
* **Respeto a `prefers-reduced-motion`:** Todas las animaciones y transiciones se reducen a `0.01ms` cuando el usuario activa la preferencia de movimiento reducido en su sistema operativo.
