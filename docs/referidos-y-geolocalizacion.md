# Referidos, geolocalización y moneda

## Seguimiento de promotores (`src/lib/referral.ts`)

- Enlace de promotor: `?ref=CODIGO`. El código se normaliza a mayúsculas y debe cumplir `^[A-Z0-9_-]{3,30}$`.
- `Layout.astro` ejecuta `saveRef(window.location.search)` en todas las páginas: guarda `{code, at}` en `localStorage` bajo la clave `fx-ref`.
- Vigencia: 60 días. Un `?ref=` inválido no pisa el guardado. Si `localStorage` no está disponible, el enlace sigue funcionando para esa visita.
- `currentRef` prioriza el `?ref=` de la URL y, si no hay, usa el guardado.
- La regla de forma debe coincidir con el backend y con la app (`Mobile-repair-front`, `src/lib/referralIntent.ts`), según el comentario del código.
- La comisión y los pagos los gestiona el backend; la landing solo transporta el código.

## Geolocalización por zona horaria (`src/lib/geo.ts`)

- No usa IP ni servicios externos: deduce el país desde `Intl.DateTimeFormat().resolvedOptions().timeZone` (`guessCountry`).
- Es solo informativo. La moneda real de cobro la define el país elegido al registrarse en la app: Colombia = COP con tarjeta; el resto = USD con USDT.
- `detectCurrency`: elección guardada (`fx-currency`) > COP si la zona es `America/Bogota`, ambigua (UTC, GMT) o desconocida > USD para otras zonas.
- La tabla de zonas debe mantenerse alineada con `src/utils/paises.ts` de la app.
- `signupHref(base, planId, country, ref)` añade `plan`, `pais` y `ref` al enlace de registro.

## Flujo

```mermaid
sequenceDiagram
  actor U as Visitante
  participant L as Layout (script)
  participant LS as localStorage
  participant P as Pricing (script)
  participant I as PlanComparison (isla)
  participant A as App (/registro)
  U->>L: Abre /?ref=JANI10
  L->>LS: saveRef -> fx-ref {code, at}
  U->>P: Carga de la sección de precios
  P->>P: guessCountry(timeZone), currentRef
  P->>LS: lee fx-currency
  P->>P: detectCurrency -> data-currency
  I->>LS: guarda fx-currency si la persona cambia moneda
  U->>P: Clic en "Empezar prueba gratis"
  P->>A: signupHref -> ?plan=..&pais=..&ref=JANI10
```
