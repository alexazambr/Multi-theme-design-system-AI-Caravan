"use client";

import { useBrand, type Brand } from "../src/lib/brand-provider";

const brands: { id: Brand; label: string; description: string }[] = [
  { id: "core",  label: "Core",  description: "Professional · minimal" },
  { id: "vibe",  label: "Vibe",  description: "Expressive · bold"      },
  { id: "night", label: "Night", description: "Dark · focused"         },
];

export default function Home() {
  const { brand, setBrand } = useBrand();

  return (
    <main className="min-h-screen bg-brand-subtle text-brand-foreground font-brand">
      <div className="mx-auto max-w-5xl px-6 py-16 flex flex-col gap-16">

        {/* Hero */}
        <section className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Multi-Brand Design System
          </span>
          <h1 className="text-5xl font-bold tracking-tight leading-tight">
            One system.<br />Three identities.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-brand-muted">
            Semantic tokens, shared component logic, and runtime brand
            switching — built to scale across teams and products.
          </p>
        </section>

        {/* Theme switcher */}
        <section className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">
            Active theme
          </p>
          <div className="flex gap-3 flex-wrap">
            {brands.map(({ id, label, description }) => (
              <button
                key={id}
                onClick={() => setBrand(id)}
                className={[
                  "rounded-[var(--radius-brand-button)] px-5 py-3 text-sm font-medium transition",
                  brand === id
                    ? "bg-brand-primary-subtle border border-brand-primary text-brand-foreground"
                    : "border border-brand-border bg-brand-surface text-brand-foreground hover:bg-brand-subtle",
                ].join(" ")}
              >
                {label}
                <span className={`ml-2 text-xs ${brand === id ? "opacity-70" : "text-brand-muted"}`}>
                  {description}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Token cards */}
        <section className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">
            Token preview
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Primary", note: "Main CTA and interactive",        swatch: "bg-brand-primary"                             },
              { label: "Subtle",  note: "Secondary surfaces",              swatch: "bg-brand-subtle border border-brand-border"   },
              { label: "Border",  note: "Consistent stroke across brands", swatch: "bg-brand-surface border-2 border-brand-border" },
            ].map(({ label, note, swatch }) => (
              <div key={label} className="rounded-[var(--radius-brand-card)] border border-brand-border bg-brand-surface p-5 flex flex-col gap-3 shadow-brand-sm">
                <div className={`h-12 rounded-[var(--radius-brand-card)] ${swatch}`} />
                <p className="font-medium text-sm">{label}</p>
                <p className="text-xs text-brand-muted">{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Component preview */}
        <section className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">
            Component preview
          </p>
          <div className="rounded-[var(--radius-brand-card)] border border-brand-border bg-brand-surface p-8 flex flex-col gap-6 shadow-brand-md">
            <div className="flex flex-wrap gap-3">
              <button className="rounded-[var(--radius-brand-button)] bg-brand-primary px-5 py-2.5 text-sm font-medium text-brand-on-primary transition hover:bg-brand-primary-hover">
                Primary
              </button>
              <button className="rounded-[var(--radius-brand-button)] border border-brand-border bg-brand-surface px-5 py-2.5 text-sm font-medium text-brand-foreground transition hover:bg-brand-subtle">
                Ghost
              </button>
              <button className="rounded-[var(--radius-brand-button)] bg-danger px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90">
                Danger
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Email address</label>
              <input
                placeholder="name@example.com"
                className="rounded-[var(--radius-brand-input)] border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-foreground outline-none transition placeholder:text-brand-muted focus:border-brand-primary"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {["Design System", "Semantic Tokens", "Multi-brand"].map((tag) => (
                <span key={tag} className="rounded-[var(--radius-brand-badge)] border border-brand-border bg-brand-subtle px-3 py-1 text-xs font-medium text-brand-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison section */}
        <section className="flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">
            Brand character
          </p>
          <div className="rounded-[var(--radius-brand-card)] border border-brand-border bg-brand-primary-subtle p-8 flex flex-col gap-8 shadow-brand-sm">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 shrink-0 rounded-[var(--radius-brand-card)] bg-brand-primary flex items-center justify-center text-brand-on-primary font-bold text-sm">
                {brand[0].toUpperCase()}
              </div>
              <div>
                <p className="font-semibold capitalize">{brand}</p>
                <p className="text-sm text-brand-muted">
                  {brand === "core"  && "Professional, trustworthy, minimal — built for enterprise tools."}
                  {brand === "vibe"  && "Expressive, playful, and bold — built for creative products."}
                  {brand === "night" && "Dark, focused, and precise — built for developer tools."}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Primary", cls: "bg-brand-primary"                                 },
                { label: "Surface", cls: "bg-brand-surface border border-brand-border"       },
                { label: "Subtle",  cls: "bg-brand-subtle"                                  },
                { label: "Border",  cls: "bg-brand-surface border-2 border-brand-border"     },
              ].map(({ label, cls }) => (
                <div key={label} className="flex flex-col gap-2">
                  <div className={`h-8 rounded-md ${cls}`} />
                  <p className="text-xs text-brand-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
