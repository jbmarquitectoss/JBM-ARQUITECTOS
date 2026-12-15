# CLAUDE.md — JBM ARQUITECTOS

Instrucciones permanentes para trabajar en este repositorio. Todo el contenido del sitio y la comunicación con el cliente se escriben en **español de México**.

## Proyecto

- **Empresa:** JBM ARQUITECTOS — despacho de arquitectura residencial (diseño, proyecto ejecutivo, interiorismo, construcción, supervisión, visualización, remodelaciones, trámites).
- **Fundador:** Jesús Bryan Vargas Martínez (nombre profesional: Bryan Vargas), ingeniero arquitecto. La sección «El estudio» se dejó intencionalmente **sin foto ni identidad personal** (ver historial, noviembre de 2026); no reintroducirla sin autorización.
- **Sitio:** https://jbmarquitectos.mx (GitHub Pages, dominio personalizado configurado en *Settings → Pages*; no hay archivo `CNAME`, no crear uno ni cambiar el dominio).
- **Contacto oficial:** WhatsApp +52 442 321 8552 · oficina (419) 193 2836 · jbm.arquitectoss@gmail.com · Instagram @jbmarquitectos.mx · Facebook JBM ARQUITECTOS · San José Iturbide, Guanajuato.
- **Agenda:** https://calendar.app.google/h7XwWw9xizAmMNz38
- **Google Analytics 4:** `G-P9FECXB3LV` (etiqueta en cada HTML + eventos en `assets/js/analytics.js`).

## Cómo se publica (leer antes de tocar código)

El sitio publicado **no es** el `index.html` del repositorio tal cual. El workflow `.github/workflows/publicar-sitio.yml` (en cada push a `main`):

1. Copia el repositorio a `_site/` (excluye `.git`, `.github`, `_site`, `tools`, `CLAUDE.md`).
2. Ejecuta, en este orden, scripts que **reescriben `_site/index.html`**:
   1. `tools/apply_jbm_21.py` — añade CSS «JBM 2.1», enlaza `portfolio-editorial.css`, convierte «Proyectos» en «Portafolio». Su mapa y sus enlaces de pie de página ya **no se aplican** (sus marcadores no existen o la sección se borra después).
   2. `tools/apply_estimator.py` — **elimina** las secciones Preguntas frecuentes (`#preguntas`), Opiniones (`#opiniones`, que contiene el mapa de Google) y el Estimador, y los enlaces del menú «Opiniones» y «Estudio».
   3. `tools/apply_services.py` — hoy no hace nada (su texto objetivo ya no coincide).
   4. `tools/apply_refinement.py` — enlaza `refinement.css`, **reemplaza** el menú y la sección Servicios completa, elimina «Por qué JBM», `#construccion` y el CTA «Tu proyecto», renumera secciones.
   5. `tools/apply_founder.py` — enlaza `founder.css` y **reemplaza** la sección `#estudio` completa.
3. Un bloque Python en línea fija `<title>`, favicon, versiones de caché `?v=` y agrega `analytics.js` a todas las páginas.

**Consecuencias prácticas:**
- Editar en `index.html` el menú, Servicios o El estudio **no tiene efecto**: los scripts los sobrescriben. Hay que cambiar el script correspondiente (o retirar esa transformación y llevar el contenido final a `index.html`).
- Las secciones eliminadas por los scripts siguen en `index.html` como código fuente; no borrarlas sin autorización del cliente.
- `casa-gh.html`, `casa-baeza.html` y `404.html` solo reciben la etiqueta de `analytics.js`.

### Reproducir la compilación localmente (obligatorio antes de un PR)

```bash
rm -rf _site && mkdir _site
tar --exclude=.git --exclude=.github --exclude=_site --exclude=tools --exclude=CLAUDE.md -cf - . | tar -xf - -C _site
for s in apply_jbm_21 apply_estimator apply_services apply_refinement apply_founder; do python3 tools/$s.py; done
python3 -m http.server 8765 -d _site   # revisar en http://localhost:8765
```

(El workflow usa `rsync`; `tar` produce lo mismo cuando `rsync` no está instalado.) No subir `_site/` al repositorio.

### Pruebas mínimas antes de pedir publicación

No existe una suite de pruebas automatizada. Verificar sobre `_site/`:
- Todas las referencias locales (`src`, `href`, `poster`, `data-image`) existen.
- Sin errores de consola en `index.html`, `casa-gh.html`, `casa-baeza.html` (Playwright, iPhone 13 y 1440 px).
- Sin desbordamiento horizontal en iPhone (`scrollWidth == innerWidth`).
- Menú móvil, lightbox de galerías, formulario → WhatsApp, botones de agenda y WhatsApp funcionan.
- Los scripts de `tools/` siguen encontrando sus marcadores (si un `replace` deja de coincidir, falla en silencio).

## Reglas de trabajo

1. Trabajar sobre el sitio existente; no crear un sitio nuevo sin autorización.
2. Nunca hacer commit ni push directo a `main`. Rama nueva por cambio (`claude/<tema>`), entrega por **pull request**. No fusionar ni publicar sin autorización explícita del cliente.
3. Conservar el historial de Git (sin `push --force` sobre ramas compartidas, sin reescribir `main`).
4. No cambiar dominio, hosting ni tecnología (HTML/CSS/JS estáticos + scripts Python) sin justificación técnica aprobada.
5. No inventar proyectos, testimonios, reseñas, precios, cifras ni datos de la empresa. Solo usar información proporcionada por el cliente.
6. No eliminar fotografías, videos ni recursos existentes. No eliminar funcionalidades (portafolio, páginas de proyecto, servicios, formulario, WhatsApp, agenda, mapa, opiniones, redes, Analytics, SEO) sin autorización.
7. No añadir dependencias, frameworks ni herramientas de compilación innecesarias.
8. Prioridad móvil, en especial iPhone/Safari (`svh`, `playsinline`, campos de formulario ≥ 16 px, zonas táctiles ≥ 44 px, áreas seguras).
9. Mantener el SEO existente: `title`, `description`, `canonical`, Open Graph, JSON-LD `Architect`, `sitemap.xml`, `robots.txt`. Actualizar `sitemap.xml` al añadir páginas.
10. Optimizar imágenes en WebP/AVIF, con `width`/`height` y `loading="lazy"` fuera del primer pantallazo.
11. Si se cambia un archivo CSS/JS enlazado, revisar que el bloque de versiones `?v=` del workflow lo cubra.
12. Explicar al cliente las cuestiones técnicas en español, de forma clara y directa. El cliente conserva el control creativo: proponer y esperar aprobación antes de rediseños.

## Dirección creativa

Despacho premium con imagen internacional: minimalismo arquitectónico, diseño editorial, fotografía a gran formato, tipografía refinada (actual: *Italiana* para titulares, *DM Sans* para texto), espacio negativo amplio, composiciones asimétricas cuando convenga, animaciones discretas, protagonismo de los proyectos.

- **Paleta:** negro mate (`--ink #11110f`), blanco cálido (`--paper #f3f0e9`), beige/arena (`--soft #ded8cc`), greige, gris piedra, nogal natural; acento actual `--accent #b99b67`.
- **Materialidad de referencia:** travertino, piedra natural, nogal americano, roble, concreto aparente, microcemento, acero negro mate, cristal extraclaro.
- Evitar: aspecto de plantilla genérica, de constructora convencional o de sitio generado automáticamente (gradientes llamativos, iconografía de stock, textos de relleno).

## Mapa del repositorio

| Ruta | Estado |
|---|---|
| `index.html` | Fuente de la portada (transformada al publicar, ver arriba). |
| `casa-gh.html`, `casa-baeza.html` | Páginas de proyecto con galería/lightbox. |
| `404.html` | Página de error (sin `analytics.js` en fuente; se añade al publicar). |
| `assets/css/site.css` | Estilos base. |
| `assets/css/portfolio-editorial.css`, `refinement.css`, `founder.css` | Capas inyectadas por los scripts. `refinement.css` aún contiene estilos de `.construction-feature`, sección que ya no se publica. |
| `assets/js/site.js` | Menú, revelado, parallax, lightbox, formulario → WhatsApp. |
| `assets/js/analytics.js` | Eventos GA4 (WhatsApp, agenda, proyectos, formulario, cómo llegar). |
| `assets/images/` | Imágenes WebP + logotipos PNG. |
| `tools/apply_*.py` | Transformaciones de publicación. |
| `sitemap.xml`, `robots.txt`, `site.webmanifest` | SEO / PWA (el manifiesto no tiene iconos y no está enlazado). |
| `.github/workflows/publicar-sitio.yml` | Publicación a GitHub Pages. |
| `.github/workflows/actualizar-identidad-navegador.yml` | Obsoleto: solo se dispara al editarse a sí mismo y sus cambios ya están en `index.html`. |
| `LEEME.txt`, `.DS_Store` | Restos; `LEEME.txt` se publica en el sitio. |

Ramas remotas pendientes: `casa-olivo` y `casa-olivo-20261211` contienen recursos de **CASA OLIVO** en base64, incompletos (subida «2/10»). No publicar ese proyecto sin que el cliente entregue el material completo y los datos verificados.
