"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const features = [
  {
    eyebrow: "Signal graph",
    title: "Map messy data into a governed automation layer.",
    copy: "Connect product, finance, sales, and support sources into lineage-aware pipelines that explain what changed before they act.",
    metric: "42 sources",
  },
  {
    eyebrow: "Agent controls",
    title: "Ship AI workers with review gates, budgets, and rollback.",
    copy: "Every workflow gets approval routing, drift thresholds, and replayable decisions so teams can automate without losing control.",
    metric: "99.97% SLA",
  },
  {
    eyebrow: "Ops cockpit",
    title: "Watch revenue-impacting jobs in one live command center.",
    copy: "Priority queues, anomaly lanes, and incident summaries give operators the context to fix bad data before customers feel it.",
    metric: "18 min MTTR",
  },
  {
    eyebrow: "Model memory",
    title: "Turn institutional knowledge into reusable playbooks.",
    copy: "Codify analyst steps, edge cases, and escalation paths into workflows that improve every time your team intervenes.",
    metric: "6.4x faster",
  },
];

const tiers = [
  {
    name: "Launch",
    base: 2999,
    summary: "For Indian teams proving automation ROI.",
    perks: ["8 live workflows", "2 seats included", "GST-ready invoices"],
  },
  {
    name: "Scale",
    base: 8999,
    summary: "For operators running critical pipelines across teams.",
    perks: ["Unlimited workflows", "10 seats included", "SLA monitoring"],
    featured: true,
  },
  {
    name: "Enterprise",
    base: 21999,
    summary: "For regulated, multi-region automation in production.",
    perks: ["Private workspaces", "SSO and RBAC", "Dedicated success pod"],
  },
];

const pricingMatrix = {
  monthly: { multiplier: 1, label: "mo" },
  annual: { multiplier: 12 * 0.8, label: "yr" },
} as const;

const regionalTariffs = {
  INR: { rate: 1, tariff: 1, prefix: "₹", locale: "en-IN" },
  USD: { rate: 0.012, tariff: 1.03, prefix: "$", locale: "en-US" },
  EUR: { rate: 0.011, tariff: 1.07, prefix: "€", locale: "de-DE" },
} as const;

type BillingCycle = keyof typeof pricingMatrix;
type Currency = keyof typeof regionalTariffs;

function formatPrice(base: number, billing: BillingCycle, currency: Currency) {
  const cycle = pricingMatrix[billing];
  const region = regionalTariffs[currency];
  const value = Math.round(base * cycle.multiplier * region.rate * region.tariff);

  return `${region.prefix}${value.toLocaleString(region.locale)}/${cycle.label}`;
}

function PricingMatrix() {
  const priceRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const billingRef = useRef<BillingCycle>("monthly");
  const currencyRef = useRef<Currency>("INR");

  const updatePrices = () => {
    tiers.forEach((tier, index) => {
      const node = priceRefs.current[index];
      if (node) {
        node.textContent = formatPrice(
          tier.base,
          billingRef.current,
          currencyRef.current
        );
      }
    });
  };

  useEffect(updatePrices, []);

  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="section-kicker">Pricing engine</div>
      <div className="section-heading">
        <h2 id="pricing-title">Matrix-driven plans without surprise math.</h2>
        <form className="pricing-controls" aria-label="Pricing options">
          <label>
            <span>Billing</span>
            <select
              defaultValue="monthly"
              onChange={(event) => {
                billingRef.current = event.currentTarget.value as BillingCycle;
                updatePrices();
              }}
            >
              <option value="monthly">Monthly</option>
              <option value="annual">Annual -20%</option>
            </select>
          </label>
          <label>
            <span>Currency</span>
            <select
              defaultValue="INR"
              onChange={(event) => {
                currencyRef.current = event.currentTarget.value as Currency;
                updatePrices();
              }}
            >
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </label>
        </form>
      </div>

      <div className="pricing-grid">
        {tiers.map((tier, index) => (
          <article
            className={tier.featured ? "price-card featured" : "price-card"}
            key={tier.name}
          >
            <p>{tier.name}</p>
            <h3>
              <span
                ref={(node) => {
                  priceRefs.current[index] = node;
                }}
              >
                {formatPrice(tier.base, "monthly", "INR")}
              </span>
            </h3>
            <span>{tier.summary}</span>
            <ul>
              {tier.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <a href="#demo">{tier.featured ? "Start scaling" : "Choose plan"}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="section-kicker">Automation fabric</div>
      <div className="section-heading compact">
        <h2 id="features-title">From raw signals to accountable AI action.</h2>
        <p>
          Desktop users get a scanning bento surface. Mobile users get the same
          active context preserved inside an accordion.
        </p>
      </div>

      <div className="bento-grid" aria-label="Platform capabilities">
        {features.map((feature, index) => (
          <article
            className={activeIndex === index ? "bento-card active" : "bento-card"}
            key={feature.title}
            onFocus={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            tabIndex={0}
          >
            <span>{feature.eyebrow}</span>
            <strong>{feature.metric}</strong>
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
          </article>
        ))}
      </div>

      <div className="feature-accordion">
        {features.map((feature, index) => {
          const isOpen = activeIndex === index;

          return (
            <article className="accordion-item" key={feature.title}>
              <button
                aria-expanded={isOpen}
                aria-controls={`feature-panel-${index}`}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <span>{feature.eyebrow}</span>
                <strong>{feature.metric}</strong>
              </button>
              <div
                className="accordion-panel"
                id={`feature-panel-${index}`}
                hidden={!isOpen}
              >
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NeuroFlow home">
          <Image src="/globe.svg" alt="" aria-hidden="true" width={24} height={24} />
          NeuroFlow
        </a>
        <nav aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#proof">Proof</a>
        </nav>
        <a className="nav-action" href="#demo">
          Book demo
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">AI data automation platform</p>
            <h1 id="hero-title">
              Governed AI workflows for teams that cannot afford slow data.
            </h1>
            <p>
              NeuroFlow turns fragmented operational data into monitored,
              approval-ready automations for revenue, finance, and support
              teams.
            </p>
            <div className="hero-actions">
              <a href="#pricing">View pricing</a>
              <a href="#features">Explore platform</a>
            </div>
          </div>

          <aside className="hero-console" aria-label="Live automation snapshot">
            <div className="console-top">
              <span>Live run</span>
              <strong>472ms</strong>
            </div>
            <div className="signal-card wide">
              <Image
                src="/window.svg"
                alt=""
                aria-hidden="true"
                width={42}
                height={42}
              />
              <span>Revenue anomaly detected</span>
              <strong>Auto-triaged with 3 source checks</strong>
            </div>
            <div className="signal-row">
              <div className="signal-card">
                <span>Approvals</span>
                <strong>12 queued</strong>
              </div>
              <div className="signal-card">
                <span>Spend guard</span>
                <strong>91% under cap</strong>
              </div>
            </div>
            <div className="timeline" aria-label="Automation timeline">
              <span />
              <span />
              <span />
            </div>
          </aside>
        </section>

        <section className="logo-strip" aria-label="Trusted workflow types">
          <span>Forecasting</span>
          <span>Reconciliation</span>
          <span>Lead routing</span>
          <span>Incident summaries</span>
        </section>

        <FeatureShowcase />
        <PricingMatrix />

        <section className="proof" id="proof" aria-labelledby="proof-title">
          <div className="section-kicker">Social proof</div>
          <h2 id="proof-title">Built for operators, trusted by executives.</h2>
          <div className="proof-grid">
            <blockquote>
              NeuroFlow gave our finance team explainable automation without
              making engineering the bottleneck.
              <cite>Priya Raman, VP Finance</cite>
            </blockquote>
            <blockquote>
              The approval gates and replay history are why our compliance team
              signed off in week one.
              <cite>Marcus Lee, Head of Revenue Ops</cite>
            </blockquote>
            <article>
              <strong>31%</strong>
              <span>fewer manual escalations after the first month</span>
            </article>
          </div>
        </section>

        <section className="cta" id="demo" aria-labelledby="demo-title">
          <h2 id="demo-title">Launch your first governed automation sprint.</h2>
          <p>
            Bring one high-friction workflow. Leave with a mapped pipeline,
            approval model, and performance baseline.
          </p>
          <a href="mailto:hello@neuroflow.example">Schedule the sprint</a>
        </section>
      </main>

      <footer>
        <span>NeuroFlow AI</span>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
