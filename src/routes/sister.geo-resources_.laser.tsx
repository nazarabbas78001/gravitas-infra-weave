import { createFileRoute, Link } from "@tanstack/react-router";
import laserImg from "@/assets/laser-leveller.jpg";
import { Ruler, Check, ArrowRight, Radio, Crosshair } from "lucide-react";

export const Route = createFileRoute("/sister/geo-resources_/laser")({
  head: () => ({
    meta: [
      { title: "Agriculture Machineries — Geo Resources Associates" },
      {
        name: "description",
        content:
          "Tractor-mounted laser land levellers with transmitter and receiver units, delivering sub-centimetre accuracy and up to 30% water savings.",
      },
      { property: "og:title", content: "Agriculture Machineries — Geo Resources Associates" },
      {
        property: "og:description",
        content: "Precision land-levelling equipment for modern farms.",
      },
      { property: "og:url", content: "/sister/geo-resources/laser" },
    ],
    links: [{ rel: "canonical", href: "/sister/geo-resources/laser" }],
  }),
  component: LaserPage,
});

function LaserPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Geo Resources Associates — Product Line
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Agriculture Machineries
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Perfectly flat, precisely levelled — sub-centimetre accuracy that saves water and
            improves yields on every acre.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <img
              src={laserImg}
              alt="Laser land leveller tractor"
              width={1280}
              height={800}
              loading="lazy"
              className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
            />
            <div className="mt-4 grid grid-cols-2 gap-4">
              {[
                { i: Radio, t: "Transmitter in Field" },
                { i: Crosshair, t: "Receiver Close-up" },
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
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-flame px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              <Ruler className="h-3.5 w-3.5" /> Agriculture Machineries
            </div>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Perfectly flat, precisely levelled.
            </h2>
            <p className="mt-4 text-muted-foreground">
              <strong>What it is:</strong> tractor-mounted laser land levellers that grade fields to
              sub-centimetre accuracy, using a rotating transmitter and a mast-mounted receiver for
              automatic blade control.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Key benefits:</strong> up to 30% water savings, uniform germination and yield,
              and reduced fuel and labor per acre compared to traditional levelling methods.
            </p>
            <p className="mt-3 text-muted-foreground">
              <strong>Typical use case:</strong> pre-sowing land preparation for rice, wheat, and
              orchard fields where even water distribution directly drives yield and input savings.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="font-bold">Transmitter</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Rotating laser beacon defines the reference plane across the field.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="font-bold">Receiver</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Mast-mounted receiver signals hydraulic control for automatic blade adjustment.
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-2">
              {[
                "Up to 30% water saving",
                "Uniform germination and yield",
                "Compatible with standard tractors",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Also from Geo Resources Associates
            </p>
            <p className="mt-1 font-bold">PCPS – Precast Concrete Parabolic Segments</p>
          </div>
          <Link
            to="/sister/geo-resources/pcps"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            View PCPS Segments <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container-x pb-16 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]"
        >
          Get pricing for Agriculture Machineries <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
