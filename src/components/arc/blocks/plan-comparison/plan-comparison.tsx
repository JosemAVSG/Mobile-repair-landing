"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import SegmentedControl from "../../segmented-control/segmented-control";
import { CURRENCY_OPTIONS, INCLUDED_GROUPS } from "@/components/islands/constants";
import type { Billing, PlanComparisonProps, PlanSummary } from "@/components/islands/types";
import { ANNUAL_MONTHS_CHARGED, freeMonthsLabel, MONTHS_PER_YEAR, yearlyPrice } from "@/lib/billing";
import { CURRENCY_KEY, detectCurrency, type Currency } from "@/lib/geo";
import styles from "./plan-comparison.module.css";

const cop = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const usd = (n: number) => `US$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

const BILLING_OPTIONS = [
  { value: "monthly", label: "Mensual" },
  { value: "yearly", label: "Anual" },
];

/** Price block for one plan, in the selected currency. SSR renders COP; the island switches after mount. */
function Price({ plan, billing, currency }: { plan: PlanSummary; billing: Billing; currency: Currency }) {
  const yearly = billing === "yearly";
  const isUsd = currency === "usd";
  const format = isUsd ? usd : (n: number) => cop.format(n);
  const monthly = isUsd ? plan.priceUsd : plan.price;
  const y = yearlyPrice(monthly, currency, isUsd ? plan.priceUsdAnnual : plan.priceAnnual);

  // Saving computed from the catalog: twelve monthly payments minus the annual price.
  const fullYear = monthly * MONTHS_PER_YEAR;
  const saving = Math.max(0, fullYear - y.total);

  return (
    <div className={styles.price}>
      <span className={styles.priceValue} aria-live="polite" aria-atomic="true">{format(yearly ? y.total : monthly)}</span>
      <span className={styles.pricePeriod}>{isUsd ? "USD" : "COP"} / {yearly ? "año" : "mes"}</span>
      <small className={styles.priceNote}>
        {yearly ? (
          <>
            12 × {format(monthly)} = {format(fullYear)}. Pagas {format(y.total)} y ahorras {format(saving)}{" · "}
            <strong>{freeMonthsLabel()}</strong>
          </>
        ) : (
          "Cobro mensual"
        )}
      </small>
    </div>
  );
}

export function PlanComparison({ plans, signupUrl, contactUrl }: PlanComparisonProps) {
  const id = useId();
  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<Currency>("cop");
  const rootRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState<"lg" | "md" | "sm" | "xs">("lg");
  useLayoutEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const measure = (width: number) => setSize(width <= 340 ? "xs" : width <= 540 ? "sm" : width <= 720 ? "md" : "lg");
    measure(node.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => { if (entry) measure(entry.contentRect.width); });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Initial currency by timezone / saved choice (same rule the page used before). Runs after mount so SSR stays COP.
  useEffect(() => {
    let saved: string | null = null;
    let tz: string | undefined;
    try { saved = localStorage.getItem(CURRENCY_KEY); } catch { /* no storage */ }
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* no Intl */ }
    setCurrency(detectCurrency(tz, saved));
  }, []);

  // The payment notes under the section are plain Astro markup: they follow <html data-currency>.
  useEffect(() => {
    document.documentElement.dataset.currency = currency;
  }, [currency]);

  const chooseCurrency = (value: string) => {
    const next = value === "usd" ? "usd" : "cop";
    setCurrency(next);
    try { localStorage.setItem(CURRENCY_KEY, next); } catch { /* valid for this visit only */ }
  };

  const plan = plans.find((p) => p.highlighted) ?? plans[0];
  if (!plan) return null;
  const hasUsd = plan.priceUsd > 0;
  const activeCurrency: Currency = hasUsd ? currency : "cop";

  return (
    <section ref={rootRef} className={styles.comparison} data-size={size} aria-labelledby={`${id}-title`}>
      <div className={styles.intro}>
        <div>
          <h3 id={`${id}-title`}>{plan.name}: todo Fixtri en un solo precio</h3>
          <p>Cambia el periodo para ver cuánto pagarías.</p>
        </div>
        <div className={styles.controls}>
          {hasUsd && <SegmentedControl label="Moneda de los precios" value={activeCurrency} onValueChange={chooseCurrency} options={CURRENCY_OPTIONS} />}
          <div className={styles.billing}>
            <SegmentedControl label="Periodo de cobro" value={billing} onValueChange={(value) => setBilling(value as Billing)} options={BILLING_OPTIONS} />
            <small>{billing === "yearly" ? `Pago anual: ${freeMonthsLabel()}` : "Cobro mes a mes"}</small>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.planCard}>
          <div className={styles.planTop}>
            <h4>{plan.name}</h4>
            <span>{plan.tagline}</span>
          </div>
          <Price plan={plan} billing={billing} currency={activeCurrency} />
          <a className={`${styles.cta} ${styles.ctaPrimary}`} data-signup-plan={plan.id} href={`${signupUrl}?plan=${plan.id}`}>
            Empezar prueba gratis
          </a>
        </div>

        <div className={styles.included} role="list" aria-label={`Qué incluye el ${plan.name}`}>
          {INCLUDED_GROUPS.map((group) => (
            <div key={group.title} className={styles.group} role="listitem">
              <h5 className={styles.groupTitle}>{group.title}</h5>
              <ul className={styles.featureList}>
                {group.rows.map((row) => (
                  <li key={row.label} className={styles.featureItem}>
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>
                      {row.label}
                      {row.value && <strong className={styles.text}>{`: ${row.value}`}</strong>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.enterprise}>
        <div>
          <strong>¿Más de 5 técnicos o varias sucursales?</strong>
          <span>Armamos una propuesta para tu taller; el precio se calcula por cada técnico adicional.</span>
        </div>
        <a className={styles.cta} href={contactUrl}>Escríbenos</a>
      </div>

      <div className={styles.footer}>
        <span>
          {billing === "yearly"
            ? `Pago anual: lo pagas una vez al año y equivale a ${ANNUAL_MONTHS_CHARGED} meses de los ${MONTHS_PER_YEAR} que usas (${freeMonthsLabel()}). Precio por taller.`
            : "Precio por taller, cobro mensual."}
        </span>
      </div>
    </section>
  );
}

export default PlanComparison;
