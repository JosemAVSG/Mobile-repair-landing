# Build, despliegue y SEO

## Pipeline

```mermaid
flowchart LR
  A[Código] --> B[docker build<br/>ARG SITE_URL, PUBLIC_API_URL]
  B --> C[Etapa builder<br/>node:22-alpine<br/>npm ci + npm run build]
  C -->|fetch planes, 8 s| D[(API /api/billing/planes)]
  D -.->|falla| E[Respaldo site.ts]
  C --> F[dist/]
  F --> G[Etapa runtime<br/>nginx:alpine]
  H[docker/nginx.conf] --> G
  G --> I[Puerto 80 + HEALTHCHECK]
```

## Docker

`Dockerfile` en dos etapas. `SITE_URL` y `PUBLIC_API_URL` son `ARG` de build (se incrustan al compilar, no en runtime):

```sh
docker build --build-arg SITE_URL=https://fixtri.jglabs.tech \
             --build-arg PUBLIC_API_URL=<url-del-api> -t fixtri-landing .
docker run -p 8080:80 fixtri-landing
```

Los precios quedan fijos al momento del build: para reflejar cambios del catálogo hay que reconstruir.

## nginx (`docker/nginx.conf`)

- `try_files $uri $uri/ =404` (Astro genera una carpeta por ruta).
- `/_astro/` con `expires 1y`.
- gzip activo; cabeceras `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN` y `Referrer-Policy`.
- `HEALTHCHECK` con `wget` cada 30 s.

## SEO

- `Layout.astro`: title, description, Open Graph, Twitter card, `robots` (`index, follow` o `noindex, nofollow`), preload de fuentes. Con `SITE_URL`: canonical, `og:url`, `og:image` y enlace al sitemap.
- Sitemap (`@astrojs/sitemap`) solo si hay `SITE_URL`; excluye `/promotores`.
- `robots.txt` (`src/pages/robots.txt.ts`): `Allow: /`, `Disallow: /promotores` y, con `SITE_URL`, la línea `Sitemap`.
- `/promotores` es `noindex`: piloto cerrado.

## Por confirmar

- Plataforma de hosting y proceso de CI/CD (no hay workflows en el repositorio).
- Dominio de producción: el código cita `fixtri.jglabs.tech` como ejemplo y en `privacyUrl`.
