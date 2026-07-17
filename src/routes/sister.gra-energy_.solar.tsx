import { createFileRoute, Link } from "@tanstack/react-router";
import solarImg from "@/assets/solar.jpg";
import { Sun, Check, ArrowRight, Home, LayoutGrid } from "lucide-react";

export const Route = createFileRoute("/sister/gra-energy_/solar")({
  head: () => ({
    meta: [
      { title: "Solar Energy Systems — GRA Energy" },
      {
        name: "description",
        content:
          "On-grid, off-grid, and hybrid solar energy systems — solar plates, inverters, mounting structures, and balance of system — engineered for Pakistan.",
      },
      { property: "og:title", content: "Solar Energy Systems — GRA Energy" },
      {
        property: "og:description",
        content: "Complete solar solutions for homes, farms, and industry.",
      },
      { property: "og:url", content: "/sister/gra-energy/solar" },
    ],
    links: [{ rel: "canonical", href: "/sister/gra-energy/solar" }],
  }),
  component: SolarPage,
});

function SolarPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            GRA Energy — Product Line
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Solar Energy Systems
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Clean power, engineered for Pakistan — complete on-grid, off-grid, and hybrid solar
            solutions for homes, farms, and industry.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-flame px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              <Sun className="h-3.5 w-3.5" /> Solar Energy Systems
            </div>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Clean power, engineered for Pakistan.
            </h2>
            <p className="mt-4 text-muted-foreground">
              <strong>What it is:</strong> complete on-grid, off-grid, and hybrid solar solutions
              for homes, farms, and industry — from feasibility study and system design to
              installation, commissioning, and O&amp;M.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Key benefits:</strong> lower electricity bills, protection against grid
              outages, and a system sized precisely to your load profile using Tier-1 components
              engineered for Pakistan's climate.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Typical use case:</strong> tube-well and agri-processing units running on
              hybrid solar to cut diesel costs, plus rooftop residential and commercial
              installations offsetting grid demand.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { t: "Solar Plates", d: "Tier-1 mono/PERC modules for maximum yield." },
                { t: "Inverters", d: "On-grid, off-grid, and hybrid inverters." },
                { t: "Mounting Structures", d: "Galvanized rooftop & ground-mount frames." },
                { t: "Balance of System", d: "Cables, MC4s, DBs and protection gear." },
              ].map((f) => (
                <div key={f.t} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-brand-orange" />
                    <p className="font-bold">{f.t}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={solarImg}
              alt="Solar panel installation"
              width={1280}
              height={800}
              loading="lazy"
              className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
            />
            <div className="mt-4 grid grid-cols-2 gap-4">
              {[
                { i: Home, t: "Rooftop Installations" },
                { i: LayoutGrid, t: "Ground-Mounted Arrays" },
              ].map((g) => (
                <div
                  key={g.t}
                  className="rounded-2xl border border-border bg-gradient-to-br from-brand-orange/10 to-brand-flame/10 p-5 text-center"
                >
                  <g.i className="mx-auto h-6 w-6 text-brand-orange" />
                  <p className="mt-2 text-sm font-semibold">{g.t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Also from GRA Energy
            </p>
            <p className="mt-1 font-bold">HEIS – High-Efficiency Irrigation Systems</p>
          </div>
          <Link
            to="/sister/gra-energy/heis"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            View HEIS Irrigation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container-x pb-16 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          Request a Solar quote <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
