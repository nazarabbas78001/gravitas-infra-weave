import { createFileRoute, Link } from "@tanstack/react-router";
import solarImg from "@/assets/solar.jpg";
import heisImg from "@/assets/heis.jpg";
import { Sun, Droplets, Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/sister/gra-energy")({
  head: () => ({
    meta: [
      { title: "GRA Energy — Solar & HEIS Irrigation | GRA Energy Group" },
      { name: "description", content: "GRA Energy delivers solar plates, inverters, mounting structures, and High-Efficiency Irrigation Systems (drip, sprinkler, PVC pipes) across Pakistan." },
      { property: "og:title", content: "GRA Energy — Solar & Irrigation" },
      { property: "og:description", content: "Solar Energy Systems and High-Efficiency Irrigation Systems by GRA Energy." },
      { property: "og:url", content: "/sister/gra-energy" },
    ],
    links: [{ rel: "canonical", href: "/sister/gra-energy" }],
  }),
  component: GraEnergyPage,
});

function GraEnergyPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x py-20 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">Sister Organization</p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">GRA Energy</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Renewable power and precision irrigation — two product lines engineered
            to reduce operating costs and improve yields.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a href="#solar" className="rounded-full border border-white/25 bg-white/10 px-5 py-2 font-semibold backdrop-blur hover:bg-white/20">Solar Energy Systems</a>
            <a href="#heis" className="rounded-full border border-white/25 bg-white/10 px-5 py-2 font-semibold backdrop-blur hover:bg-white/20">HEIS Irrigation</a>
          </div>
        </div>
      </section>

      {/* SOLAR */}
      <section id="solar" className="container-x scroll-mt-24 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-flame px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              <Sun className="h-3.5 w-3.5" /> Solar Energy Systems
            </div>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Clean power, engineered for Pakistan.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Complete on-grid, off-grid, and hybrid solar solutions for homes,
              farms, and industry — from feasibility to installation and O&amp;M.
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
          <img src={solarImg} alt="Solar panel installation" width={1280} height={800} loading="lazy" className="order-1 rounded-3xl object-cover shadow-[var(--shadow-elegant)] lg:order-2" />
        </div>
      </section>

      {/* HEIS */}
      <section id="heis" className="scroll-mt-24 bg-secondary/40 py-20 md:py-28">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <img src={heisImg} alt="HEIS drip irrigation" width={1280} height={800} loading="lazy" className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]" />
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-teal px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                <Droplets className="h-3.5 w-3.5" /> HEIS – High-Efficiency Irrigation
              </div>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
                Every drop, engineered.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Precision water-delivery systems reduce consumption up to 60% while
                improving crop yield — designed, supplied, and installed end-to-end.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { t: "Drip Systems", d: "Row-crop and orchard drip networks." },
                  { t: "Sprinkler Systems", d: "Fixed and portable sprinkler layouts." },
                  { t: "PVC Pipes", d: "Pressure-rated mainlines & sub-mains." },
                  { t: "Fittings & Filters", d: "Complete filtration and control heads." },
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
          </div>
        </div>
      </section>

      <section className="container-x py-16 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]">
          Request a Solar or HEIS quote <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
