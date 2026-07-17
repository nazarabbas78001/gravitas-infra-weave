import { createFileRoute, Link } from "@tanstack/react-router";
import heisImg from "@/assets/heis.jpg";
import { Droplets, Check, ArrowRight, Waves } from "lucide-react";

export const Route = createFileRoute("/sister/gra-energy_/heis")({
  head: () => ({
    meta: [
      { title: "HEIS – High-Efficiency Irrigation Systems — GRA Energy" },
      {
        name: "description",
        content:
          "High-Efficiency Irrigation Systems — drip networks, sprinkler layouts, PVC pipes, and filtration — reducing water consumption up to 60%.",
      },
      { property: "og:title", content: "HEIS Irrigation — GRA Energy" },
      {
        property: "og:description",
        content: "Precision water-delivery systems for farms across Pakistan.",
      },
      { property: "og:url", content: "/sister/gra-energy/heis" },
    ],
    links: [{ rel: "canonical", href: "/sister/gra-energy/heis" }],
  }),
  component: HeisPage,
});

function HeisPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            GRA Energy — Product Line
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            HEIS – High-Efficiency Irrigation
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Every drop, engineered — precision water-delivery systems that reduce consumption up to
            60% while improving crop yield.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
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
              <strong>Key benefits:</strong> up to 60% lower water consumption, improved crop yield
              and uniformity, and reduced labor for irrigation management.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Typical use case:</strong> orchards and row-crop farms in water-scarce regions
              switching from flood irrigation to metered drip or sprinkler systems to stretch every
              canal or tube-well share.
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
      </section>

      <section className="container-x pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Also from GRA Energy
            </p>
            <p className="mt-1 font-bold">Solar Energy Systems</p>
          </div>
          <Link
            to="/sister/gra-energy/solar"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            View Solar Energy Systems <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container-x pb-16 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          Request a HEIS quote <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
