"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import SegmentedControl from "../../segmented-control/segmented-control";
import { Switch } from "../../switch/switch";
import { motionTokens } from "../../lib/motion-tokens";
import { COMPARISON_GROUPS } from "@/components/islands/constants";
import { CURRENCY_OPTIONS } from "@/components/islands/constants";
import type { Billing, CellValue, PlanComparisonProps, PlanSummary } from "@/components/islands/types";
import { ANNUAL_MONTHS_CHARGED, freeMonthsLabel, MONTHS_PER_YEAR, yearlyPrice } from "@/lib/billing";
import { CURRENCY_KEY, detectCurrency, type Currency } from "@/lib/geo";
import styles from "./plan-comparison.module.css";

const cop = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const usd = (n: number) => `US$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

const BILLING_OPTIONS = [
  { value: "monthly", label: "Mensual" },
  { value: "yearly", label: "Anual" },
];

function Value({ value, plan }: { value: CellValue; plan: string }) {
  if (typeof value === "string") return <span className={styles.text}>{value}</span>;
  if (value) {
    return (
      <span className={styles.included}>
        <Check size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className={styles.srOnly}>Incluido en {plan}</span>
      </span>
    );
  }
  return (
    <span className={styles.unavailable}>
      <span aria-hidden="true">—</span>
      <span className={styles.srOnly}>No incluido en {plan}</span>
    </span>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);

  useEffect(() => {
    if (reduce) {
      previousValue.current = value;
      return;
    }
    const controls = animate(previousValue.current, value, {
      duration: motionTokens.duration.standard,
      ease: [...motionTokens.ease.enter],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    previousValue.current = value;
    return () => controls.stop();
  }, [reduce, value]);

  return <>{reduce ? value : displayValue}</>;
}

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

export function PlanComparison({ plans, signupUrl }: PlanComparisonProps) {
  const id = useId();
  const reduce = useReducedMotion();
  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<Currency>("cop");
  const [differencesOnly, setDifferencesOnly] = useState(false);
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

  const basico = plans.find((p) => p.id === "basico");
  const pro = plans.find((p) => p.id === "pro");
  if (!basico || !pro) return null;
  const hasUsd = plans.every((p) => p.priceUsd > 0);
  const activeCurrency: Currency = hasUsd ? currency : "cop";
  const columns = [
    { key: "basico", plan: basico },
    { key: "pro", plan: pro },
  ] as const;

  const total = COMPARISON_GROUPS.reduce((n, g) => n + g.rows.length, 0);
  const groups = COMPARISON_GROUPS.map((g) => ({
    ...g,
    rows: differencesOnly ? g.rows.filter((r) => r.basico !== r.pro) : g.rows,
  })).filter((g) => g.rows.length > 0);
  const visibleCount = groups.reduce((n, g) => n + g.rows.length, 0);

  return (
    <section ref={rootRef} className={styles.comparison} data-size={size} aria-labelledby={`${id}-title`}>
      <div className={styles.intro}>
        <div>
          <h3 id={`${id}-title`}>Básico vs Pro, función por función</h3>
          <p>Solo lo que cambia entre planes. Cambia el periodo para ver cuánto pagarías.</p>
        </div>
        <div className={styles.controls}>
          {hasUsd && <SegmentedControl label="Moneda de los precios" value={activeCurrency} onValueChange={chooseCurrency} options={CURRENCY_OPTIONS} />}
          <div className={styles.billing}>
            <SegmentedControl label="Periodo de cobro" value={billing} onValueChange={(value) => setBilling(value as Billing)} options={BILLING_OPTIONS} />
            <small>{billing === "yearly" ? `Pago anual: ${freeMonthsLabel()}` : "Cobro mes a mes"}</small>
          </div>
        </div>
      </div>

      <div className={styles.filter}>
        <div>
          <span className={styles.filterTitle}>Comparar planes</span>
          <span className={styles.featureCount} aria-live="polite">
            <AnimatedNumber value={visibleCount} /> de {total} funciones
          </span>
        </div>
        <Switch checked={differencesOnly} onCheckedChange={setDifferencesOnly} label="Mostrar solo diferencias" />
      </div>

      <div className={styles.matrix} role="table" aria-label="Comparación de funciones entre el plan Básico y el plan Pro">
        <div className={styles.planHeader} role="row">
          <div className={styles.featureHeader} role="columnheader">Función</div>
          {columns.map(({ key, plan }) => (
            <div key={key} className={`${styles.planCell} ${key === "pro" ? styles.planFeatured : ""}`} role="columnheader" aria-label={`Plan ${plan.name}`}>
              <div className={styles.planTop}>
                <h4>{plan.name}{plan.highlighted && <span className={styles.badge}>Más elegido</span>}</h4>
                <span>{plan.tagline}</span>
              </div>
              <Price plan={plan} billing={billing} currency={activeCurrency} />
              <a
                className={`${styles.cta} ${key === "pro" ? styles.ctaPrimary : ""}`}
                data-signup-plan={plan.id}
                href={`${signupUrl}?plan=${plan.id}`}
              >
                Empezar prueba gratis
              </a>
            </div>
          ))}
        </div>

        {groups.map((group) => (
          <div key={group.title} className={styles.group} role="rowgroup">
            <div className={styles.groupTitle} role="row"><span role="columnheader">{group.title}</span></div>
            <AnimatePresence initial={false}>
              {group.rows.map((row) => (
                <motion.div key={row.label} className={styles.featureRow} role="row" initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0, transition: { height: motionTokens.spring.smooth, opacity: { duration: motionTokens.duration.fast } } }} transition={reduce ? { duration: 0 } : { height: motionTokens.spring.smooth, opacity: { duration: motionTokens.duration.standard, ease: [...motionTokens.ease.enter], delay: .04 } }}>
                  <div className={styles.featureName} role="rowheader">
                    {row.label}
                    {row.hint && <small>{row.hint}</small>}
                  </div>
                  {columns.map(({ key, plan }) => (
                    <div key={key} className={`${styles.featureValue} ${key === "pro" ? styles.valueFeatured : ""}`} role="cell">
                      <span className={styles.mobilePlan} aria-hidden="true">{plan.name}</span>
                      <Value value={row[key]} plan={plan.name} />
                    </div>
                  ))}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <span>
          {billing === "yearly"
            ? `Pago anual: lo pagas una vez al año y equivale a ${ANNUAL_MONTHS_CHARGED} meses de los ${MONTHS_PER_YEAR} que usas (${freeMonthsLabel()}). Precios por taller.`
            : "Precios por taller, cobro mensual."}
        </span>
      </div>
    </section>
  );
}

export default PlanComparison;
