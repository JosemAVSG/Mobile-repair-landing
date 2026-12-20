# Fixtri · Landing

Sitio de marketing de **Fixtri**, software para talleres de servicio técnico de celulares, computadores, consolas y tablets. Es un sitio estático (Astro) que se sirve con nginx; el registro y la app viven en otro dominio (`https://repair.jglabs.tech`).

## Stack

Astro 7 · React 19 (islas) · Tailwind CSS 4 · GSAP (ScrollTrigger en `Ticket` y `RecibeCobra`) · `motion` · QR generado en build (`qrcode`) · `@astrojs/sitemap` (solo con `SITE_URL`). Pruebas unitarias en `src/lib/*.test.ts` (no hay script `test` en `package.json`; por confirmar el runner).

## Requisitos y comandos

Node >= 22.12 (`nvm use`).

```sh
npm install
npm run dev       # localhost:4321
npm run build     # genera ./dist
npm run preview   # sirve ./dist
```

## Variables de entorno

Se leen en tiempo de build (quedan incrustadas en el HTML):

| Variable | Uso | Valor por defecto |
|---|---|---|
| `SITE_URL` | `astro.config.mjs`: habilita sitemap, canonical y `og:url` | vacío (build válido, sin esas etiquetas) |
| `PUBLIC_API_URL` | `src/data/plans.ts`: backend de `GET /api/billing/planes` | `https://reparaciones-api.onrender.com` |

## Páginas

| Ruta | Archivo | Indexable |
|---|---|---|
| `/` | `src/pages/index.astro` | sí |
| `/promotores` | `src/pages/promotores.astro` | no (`noindex`, excluida del sitemap y de `robots.txt`) |
| `/privacidad` | `src/pages/privacidad.astro` | sí |
| `/robots.txt` | `src/pages/robots.txt.ts` | endpoint dinámico |

## Estructura

```
src/
  pages/        rutas
  layouts/      Layout.astro (SEO, captura de ?ref=, animaciones de entrada)
  components/   secciones .astro; islands/ (React: carrusel de módulos, visor);
                arc/ (componentes React: tabla de planes, switch, segmented control)
  data/         site.ts (marca, links, contenido), plans.ts, affiliates.ts, privacy.ts
  lib/          geo.ts, referral.ts, billing.ts (+ tests)
public/         favicons, fuentes, brand, video del hero, videos de módulos
docker/         nginx.conf
```

## Contenido editable

- Marca, links, contacto, textos de secciones y planes de respaldo: `src/data/site.ts`.
- Niveles y reglas del programa de promotores: `src/data/affiliates.ts`.
- Aviso de privacidad: `src/data/privacy.ts`.
- Capturas de la app (opcional): `src/assets/screenshots/*.{png,jpg,jpeg,webp}`; la sección `Screenshots` aparece solo si hay archivos.
- Video de fondo del hero: `site.heroVideo` (`public/video/hero.mp4`); solo se descarga en escritorio con movimiento permitido.
- Sistema de diseño: `.ulpi/design/DESIGN.md` y `.ulpi/design/landing.md` (carpeta local, por confirmar si está versionada).

## Documentación

- [Arquitectura y estructura del sitio](docs/arquitectura.md)
- [Referidos, geolocalización y moneda](docs/referidos-y-geolocalizacion.md)
- [Build, despliegue y SEO](docs/despliegue.md)

> `CLAUDE.md` y `AGENTS.md` contienen solo guías genéricas de Astro para agentes; no describen el proyecto.
