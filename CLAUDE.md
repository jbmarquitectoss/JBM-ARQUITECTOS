# CLAUDE.md — JBM ARQUITECTOS

Instrucciones permanentes para trabajar en este repositorio. Todo el contenido del sitio y la comunicación con el cliente se escriben en **español de México**.

## Proyecto

- **Empresa:** JBM ARQUITECTOS — despacho de arquitectura residencial (diseño, proyecto ejecutivo, interiorismo, construcción, supervisión, visualización, remodelaciones, trámites).
- **Fundador:** Jesús Bryan Vargas Martínez (nombre profesional: Bryan Vargas), ingeniero arquitecto. La sección «El estudio» se dejó intencionalmente **sin foto ni identidad personal** (ver historial, noviembre de 2026); no reintroducirla sin autorización.
- **Sitio:** https://jbmarquitectos.mx (GitHub Pages, dominio personalizado configurado en *Settings → Pages*; no hay archivo `CNAME`, no crear uno ni cambiar el dominio).
- **Contacto oficial:** WhatsApp +52 442 321 8552 · oficina (419) 193 2836 · jbm.arquitectoss@gmail.com · Instagram @jbmarquitectos.mx · Facebook JBM ARQUITECTOS · San José Iturbide, Guanajuato.
- **Agenda:** https://calendar.app.google/h7XwWw9xizAmMNz38
- **Google Analytics 4:** `G-P9FECXB3LV` (etiqueta en cada HTML + eventos en `assets/js/analytics.js`).

## Cómo se publica

El sitio es HTML/CSS/JS estático: **lo que está en el repositorio es lo que se publica.** El workflow `.github/workflows/publicar-sitio.yml` (en cada push a `main`):

1. Copia el repositorio a `_site/` (excluye `.git`, `.github`, `.gitignore`, `.DS_Store`, `_site`, `CLAUDE.md`).
2. Añade `?v=<commit>` a `assets/css/site.css`, `assets/js/site.js` y `assets/js/analytics.js` en todas las páginas, para que los navegadores descarguen la versión nueva.
3. Publica `_site/` en GitHub Pages.

Hasta diciembre de 2026 existían scripts en `tools/apply_*.py` que reescribían la portada al publicar (eliminaban y reemplazaban secciones). Se retiraron al consolidar el contenido final en los HTML; siguen en el historial de Git. **No reintroducir transformaciones del HTML en el workflow.** Si una sección cambia, se edita directamente en su archivo.

Las partes comunes (encabezado, menú, pie, WhatsApp, barra móvil, visor) se repiten en `index.html`, `casa-gh.html`, `casa-baeza.html` y `casa-olivo.html`: al cambiar una, cambiarla en todas. `404.html` usa rutas absolutas (`/assets/...`) porque se sirve en cualquier URL.

### Reproducir la compilación localmente (obligatorio antes de un PR)

```bash
rm -rf _site && mkdir _site
tar --exclude=.git --exclude=.github --exclude=.gitignore --exclude=.DS_Store --exclude=_site --exclude=CLAUDE.md -cf - . | tar -xf - -C _site
python3 -m http.server 8765 -d _site   # revisar en http://localhost:8765
```

(El workflow usa `rsync`; `tar` produce lo mismo cuando no está instalado.) `_site/` está en `.gitignore`.

### Pruebas mínimas antes de pedir publicación

No existe una suite de pruebas automatizada. Verificar sobre `_site/` con Playwright (iPhone 13, 900 px y 1440 px):
- Todas las referencias locales (`src`, `href`, `data-image`) existen y todas las `<img>` tienen `width`/`height`.
- JSON-LD válido (`json.loads`).
- Sin errores de consola ni respuestas 4xx.
- Sin desbordamiento horizontal (`scrollWidth == innerWidth`).
- Menú móvil (abrir, navegar, cerrar), visor de galería (abrir, flechas, Escape), formulario → WhatsApp, enlaces de agenda, WhatsApp y redes.

## Reglas de trabajo

1. Trabajar sobre el sitio existente; no crear un sitio nuevo sin autorización.
2. Nunca hacer commit ni push directo a `main`. Rama nueva por cambio (`claude/<tema>`), entrega por **pull request**. No fusionar ni publicar sin autorización explícita del cliente.
3. Conservar el historial de Git (sin `push --force` sobre ramas compartidas, sin reescribir `main`).
4. No cambiar dominio, hosting ni tecnología (HTML/CSS/JS estáticos + scripts Python) sin justificación técnica aprobada.
5. No inventar proyectos, testimonios, reseñas, precios, cifras ni datos de la empresa. Solo usar información proporcionada por el cliente.
6. No eliminar fotografías, videos ni recursos existentes. No eliminar funcionalidades (portafolio, páginas de proyecto, servicios, formulario, WhatsApp, agenda, redes, Analytics, SEO) sin autorización. Opiniones, mapa de Google y preguntas frecuentes se retiraron por decisión del cliente (diciembre de 2026).
7. No añadir dependencias, frameworks ni herramientas de compilación innecesarias.
8. Prioridad móvil, en especial iPhone/Safari (`svh`, `playsinline`, campos de formulario ≥ 16 px, zonas táctiles ≥ 44 px, áreas seguras).
9. Mantener el SEO existente: `title`, `description`, `canonical`, Open Graph, JSON-LD `Architect`, `sitemap.xml`, `robots.txt`. Actualizar `sitemap.xml` al añadir páginas.
10. Optimizar imágenes en WebP/AVIF, con `width`/`height` y `loading="lazy"` fuera del primer pantallazo.
11. Si se cambia un archivo CSS/JS enlazado, revisar que el bloque de versiones `?v=` del workflow lo cubra.
12. Explicar al cliente las cuestiones técnicas en español, de forma clara y directa. El cliente conserva el control creativo: proponer y esperar aprobación antes de rediseños.

## Dirección creativa

Despacho premium con imagen internacional: minimalismo arquitectónico, diseño editorial, fotografía a gran formato, tipografía refinada (ver «Diseño actual»), espacio negativo amplio, composiciones asimétricas cuando convenga, animaciones discretas, protagonismo de los proyectos.

- **Paleta:** negro mate `--ink #141412`, blanco cálido `--paper #f4f1ea`, arena `--sand #e8e1d4`, greige `--greige #cdc5b7`, gris piedra `--stone #7d786f`, nogal natural `--walnut #6e523c`.
- **Materialidad de referencia:** travertino, piedra natural, nogal americano, roble, concreto aparente, microcemento, acero negro mate, cristal extraclaro.
- Evitar: aspecto de plantilla genérica, de constructora convencional o de sitio generado automáticamente (gradientes llamativos, iconografía de stock, textos de relleno).

## Diseño actual

- **Tipografías** (autoalojadas en `assets/fonts/`, licencia SIL OFL): *Cormorant Garamond* 300–600 con itálica para titulares; *Manrope* 300–600 para texto, etiquetas y botones.
- **Composición:** retícula de 12 columnas, portada y páginas de proyecto en formato dividido (texto + foto vertical). **Todas las fotografías son verticales**: diseñar para formato vertical, nunca recortarlas a bandas horizontales.
- **Móvil:** menú a pantalla completa con redes; barra inferior WhatsApp/Agendar cita (aparece al desplazarse); el botón flotante de WhatsApp es solo para escritorio.
- Los colores están en variables CSS al inicio de `assets/css/site.css`.
- **Parallax:** `assets/js/parallax.js` usa GSAP + ScrollTrigger (autoalojados en `assets/js/vendor/`, versión en el nombre del archivo; licencia estándar gratuita de GSAP). Las fotos se expanden con `clip-path` al entrar y se desplazan dentro de su marco. Es mejora progresiva: sin GSAP o con «reducir movimiento» activado, el sitio se ve completo y estático. Al actualizar GSAP, cambiar el nombre del archivo y las etiquetas `<script>` de todas las páginas. La escala final de cada foto debe ser ≥ 1 + 2 × desplazamiento para no mostrar bordes.
- **«Del trazo a la obra»** (`#trazo` en la portada): sección fija con ScrollTrigger donde un boceto SVG de CASA GH se dibuja, aparece una retícula de proyecto y la fotografía real se revela. El boceto es un **trazo interpretativo hecho sobre `facade.webp`** (coordenadas de la foto, viewBox 1152×2048), no un dibujo original del despacho; si el cliente entrega sus bocetos reales, sustituirlo. `.trace-canvas` conserva la proporción exacta de la foto para que dibujo y foto coincidan.

## Mapa del repositorio

| Ruta | Contenido |
|---|---|
| `index.html` | Portada: inicio, enfoque, portafolio, estudio, servicios (9 en 3 grupos), proceso, cita, contacto. | La portada de CASA GH (tarjeta y página) es `casa-gh-07-escalera-perspectiva.webp`; `facade.webp` sigue en el recorrido y en «Del trazo a la obra». Alcance de CASA GH: proyecto ejecutivo, supervisión y ejecución de obra.
| `casa-gh.html`, `casa-baeza.html`, `casa-olivo.html` | Páginas de proyecto (orden del portafolio: 01 OLIVO, 02 GH, 03 BAEZA; cadena «Siguiente proyecto»: OLIVO → GH → BAEZA → OLIVO) con galería y visor; JSON-LD `BreadcrumbList` + `CreativeWork`. |
| `404.html` | Página de error con rutas absolutas. |
| `assets/css/site.css` | Hoja de estilos única, organizada por secciones numeradas. |
| `assets/js/site.js` | Encabezado, menú, aparición, visor, formulario → WhatsApp. |
| `assets/js/parallax.js`, `assets/js/vendor/` | Efecto parallax/expansión de imágenes (GSAP 3.15.1 + ScrollTrigger). |
| `assets/js/analytics.js` | Eventos GA4: WhatsApp, agenda, proyectos, redes, teléfono, correo, formulario. |
| `assets/fonts/` | Tipografías WOFF2 (subconjunto latino). |
| `assets/images/` | Fotografías WebP + logotipos PNG. Varios nombres no describen la foto (p. ej. `casa-baeza-18-fachada-noche.webp` es un muro de TV; `hero.webp` es la fachada nocturna de CASA BAEZA): fiarse del contenido, no del nombre. |
| `sitemap.xml`, `robots.txt`, `site.webmanifest` | SEO / PWA. |
| `.github/workflows/publicar-sitio.yml` | Publicación a GitHub Pages. |

**CASA OLIVO** (diciembre de 2026): datos entregados por el cliente — Residencial CALTAMI, San José Iturbide; 2026; 174 m² de construcción en terreno de 8 × 17 m; alcance del boceto a la obra (diseño arquitectónico, proyecto ejecutivo, supervisión y ejecución de obra); el nombre viene del olivo del acceso. Las ramas remotas antiguas `casa-olivo` y `casa-olivo-20261211` (recursos en base64 incompletos) quedaron superadas por `casa-olivo.html` y `assets/images/casa-olivo-*.webp`.
