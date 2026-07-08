import { createFileRoute, Link } from "@tanstack/react-router";
import solarImg from "@/assets/solar.jpg";
import heisImg from "@/assets/heis.jpg";
import { Sun, Droplets, Check, ArrowRight, Home, LayoutGrid, Waves } from "lucide-react";

export const Route = createFileRoute("/sister/gra-energy")({
  head: () => ({
    meta: [
      { title: "GRA Energy — Solar & HEIS Irrigation | GRA Energy Group" },
      {
        name: "description",
        content:
          "GRA Energy delivers solar plates, inverters, mounting structures, and High-Efficiency Irrigation Systems (drip, sprinkler, PVC pipes) across Pakistan.",
      },
      { property: "og:title", content: "GRA Energy — Solar & Irrigation" },
      {
        property: "og:description",
        content: "Solar Energy Systems and High-Efficiency Irrigation Systems by GRA Energy.",
      },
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
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Sister Organization
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">GRA Energy</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Renewable power and precision irrigation — two product lines engineered to reduce
            operating costs and improve yields.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a
              href="#solar"
              className="rounded-full border border-white/25 bg-white/10 px-5 py-2 font-semibold backdrop-blur hover:bg-white/20"
            >
              Solar Energy Systems
            </a>
            <a
              href="#heis"
              className="rounded-full border border-white/25 bg-white/10 px-5 py-2 font-semibold backdrop-blur hover:bg-white/20"
            >
              HEIS Irrigation
            </a>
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

      {/* HEIS */}
      <section id="heis" className="scroll-mt-24 bg-secondary/40 py-20 md:py-28">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <img
                src={heisImg}
                alt="HEIS drip irrigation"
                width={1280}
                height={800}
                loading="lazy"
                className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
              />
              <div className="mt-4 grid grid-cols-2 gap-4">
                {[
                  { i: Droplets, t: "Drip in the Field" },
                  { i: Waves, t: "Sprinkler Close-up" },
                ].map((g) => (
                  <div
                    key={g.t}
                    className="rounded-2xl border border-border bg-gradient-to-br from-brand-blue/10 to-brand-teal/10 p-5 text-center"
                  >
                    <g.i className="mx-auto h-6 w-6 text-brand-teal" />
                    <p className="mt-2 text-sm font-semibold">{g.t}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-teal px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                <Droplets className="h-3.5 w-3.5" /> HEIS – High-Efficiency Irrigation
              </div>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
                Every drop, engineered.
              </h2>
              <p className="mt-4 text-muted-foreground">
                <strong>What it is:</strong> precision water-delivery systems — drip networks,
                sprinkler layouts, and pressurized pipe infrastructure — designed, supplied, and
                installed end-to-end.
              </p>
              <p className="mt-3 text-muted-foreground">
                <strong>Key benefits:</strong> up to 60% lower water consumption, improved crop
                yield and uniformity, and reduced labor for irrigation management.
              </p>
              <p className="mt-3 text-muted-foreground">
                <strong>Typical use case:</strong> orchards and row-crop farms in water-scarce
                regions switching from flood irrigation to metered drip or sprinkler systems to
                stretch every canal or tube-well share.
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
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          Request a Solar or HEIS quote <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
