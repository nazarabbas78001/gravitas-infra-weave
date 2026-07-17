import { createFileRoute, Link } from "@tanstack/react-router";
import pcpsImg from "@/assets/pcps.jpg";
import { Boxes, Check, ArrowRight, HardHat, Truck } from "lucide-react";

export const Route = createFileRoute("/sister/geo-resources_/pcps")({
  head: () => ({
    meta: [
      { title: "PCPS – Precast Concrete Parabolic Segments — Geo Resources Associates" },
      {
        name: "description",
        content:
          "Precast Concrete Parabolic Segments (2–7 ft) for canal linings and water conveyance projects, engineered for rapid on-site deployment.",
      },
      { property: "og:title", content: "PCPS Segments — Geo Resources Associates" },
      { property: "og:description", content: "Factory-cast parabolic segments for canal linings." },
      { property: "og:url", content: "/sister/geo-resources/pcps" },
    ],
    links: [{ rel: "canonical", href: "/sister/geo-resources/pcps" }],
  }),
  component: PcpsPage,
});

function PcpsPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Geo Resources Associates — Product Line
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            PCPS – Precast Concrete Parabolic Segments
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Precast quality, on-site speed — factory-cast segments engineered to standard sizes for
            rapid deployment.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-teal px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              <Boxes className="h-3.5 w-3.5" /> PCPS – Precast Concrete Parabolic Segments
            </div>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Precast quality. On-site speed.
            </h2>
            <p className="mt-4 text-muted-foreground">
              <strong>What it is:</strong> factory-cast parabolic concrete segments for canal
              linings and water conveyance projects, engineered to standard sizes and delivered
              ready for on-site installation — no in-field curing time required.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Key benefits:</strong> consistent factory-controlled strength, dramatically
              faster installation than cast-in-place lining, and reduced seepage for higher
              hydraulic efficiency.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Typical use case:</strong> irrigation department and on-farm water-course
              lining projects that need canals relined quickly, with minimal disruption to the
              irrigation schedule.
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-orange">
                Available Sizes
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["2 ft", "3 ft", "4 ft", "5 ft", "6 ft", "7 ft"].map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-bold text-primary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <ul className="mt-6 space-y-2">
              {[
                "Factory-controlled concrete mix for consistent strength",
                "Faster installation vs. cast-in-place",
                "Reduced seepage & higher hydraulic efficiency",
                "Custom sizes on request",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={pcpsImg}
              alt="Precast concrete parabolic segments"
              width={1280}
              height={800}
              loading="lazy"
              className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
            />
            <div className="mt-4 grid grid-cols-2 gap-4">
              {[
                { i: HardHat, t: "On-Site Placement" },
                { i: Truck, t: "Factory Casting Yard" },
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
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Also from Geo Resources Associates
            </p>
            <p className="mt-1 font-bold">Agriculture Machineries</p>
          </div>
          <Link
            to="/sister/geo-resources/laser"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            View Agriculture Machineries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container-x pb-16 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          Get pricing for PCPS <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
