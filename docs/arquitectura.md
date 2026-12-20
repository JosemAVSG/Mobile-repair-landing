# Arquitectura

Sitio estático generado con Astro 7. La interactividad se limita a islas React y a scripts de cliente puntuales.

## Estructura de páginas

```mermaid
flowchart TD
  L[Layout.astro<br/>SEO, canonical, robots, saveRef, reveal] --> H["/ (index.astro)"]
  L --> P["/promotores"]
  L --> V["/privacidad"]
  H --> N[Navbar] --> S1[Hero] --> S2[Devices] --> S3[Comparison] --> S4[Features]
  S4 --> S5[Modules<br/>isla ModuleCarousel] --> S6[Evidence] --> S7[Flow] --> S8[Screenshots<br/>opcional]
  S8 --> S9[RecibeCobra] --> S10[Pricing<br/>isla PlanComparison] --> S11[Faq] --> S12[Promoters] --> S13[Cta] --> F[Footer]
  S12 -. enlace .-> P
  P --> HB[HeroBackground + calculadora + reglas]
```

Orden de secciones tomado de `src/pages/index.astro`.

## Datos

- `src/data/site.ts`: marca, URLs (`appUrl`, `signupUrl`, `privacyUrl`), `trialDays` (7), contacto y WhatsApp, contenido de secciones y planes de respaldo.
- `src/data/plans.ts`: `getPlans()` consulta `GET {PUBLIC_API_URL}/api/billing/planes` al compilar (timeout 8 s). Si falla, usa los planes de `site.ts`. Si falta el precio anual, aplica `annualFromMonthly` (mensual x 10, "2 meses gratis").
- `src/data/affiliates.ts`: niveles (20% de 1 a 9 talleres, 25% de 10 a 24, 30% desde 25), pasos, reglas y FAQ del programa.
- `src/data/privacy.ts`: contenido del aviso de privacidad.

## Islas y scripts de cliente

| Pieza | Mecanismo |
|---|---|
| `Modules` -> `ModuleCarousel` | React, `client:visible` |
| `Pricing` -> `PlanComparison` | React, `client:visible`; selector de moneda COP/USD |
| `Layout` | script: `saveRef` y `IntersectionObserver` (`.reveal-group`) |
| `Pricing` | script: país, moneda inicial y enlaces de registro |
| `Ticket` (en Hero), `RecibeCobra` | GSAP ScrollTrigger |
| `HeroBackground` | carga el video solo en >= 1024 px y sin `prefers-reduced-motion` |
| `Ticket` | QR generado en build con `qrcode` apuntando a `site.appUrl` |

## Modelo de datos del plan

`Plan`: `id`, `name`, `price` (COP/mes), `priceUsd`, `priceAnnual`, `priceUsdAnnual`, `tagline`, `features`, `highlighted`.
