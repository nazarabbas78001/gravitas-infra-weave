import { createFileRoute, Link } from "@tanstack/react-router";
import pcpsImg from "@/assets/pcps.jpg";
import laserImg from "@/assets/laser-leveller.jpg";
import { Boxes, Ruler, Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/sister/geo-resources")({
  head: () => ({
    meta: [
      { title: "Geo Resources Associates — PCPS & Laser Land Levellers" },
      { name: "description", content: "Geo Resources Associates supplies Precast Concrete Parabolic Segments (2–7 ft) and laser land levellers with transmitter and receiver units." },
      { property: "og:title", content: "Geo Resources Associates" },
      { property: "og:description", content: "PCPS segments and laser land levelling equipment." },
      { property: "og:url", content: "/sister/geo-resources" },
    ],
    links: [{ rel: "canonical", href: "/sister/geo-resources" }],
  }),
  component: GeoResourcesPage,
});

function GeoResourcesPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x py-20 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">Sister Organization</p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">Geo Resources Associates</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Precast concrete infrastructure and precision agri-machinery — built to
            industrial standards for canals, roads, and modern farms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a href="#pcps" className="rounded-full border border-white/25 bg-white/10 px-5 py-2 font-semibold backdrop-blur hover:bg-white/20">PCPS Segments</a>
            <a href="#laser" className="rounded-full border border-white/25 bg-white/10 px-5 py-2 font-semibold backdrop-blur hover:bg-white/20">Laser Land Levellers</a>
          </div>
        </div>
      </section>

      {/* PCPS */}
      <section id="pcps" className="container-x scroll-mt-24 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-teal px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              <Boxes className="h-3.5 w-3.5" /> PCPS – Precast Concrete Parabolic Segments
            </div>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Precast quality. On-site speed.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Factory-cast parabolic segments for canal linings and water conveyance
              projects — engineered to standard sizes for rapid deployment.
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-orange">Available Sizes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["2 ft", "3 ft", "4 ft", "5 ft", "6 ft", "7 ft"].map((s) => (
                  <span key={s} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-bold text-primary">{s}</span>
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
          <img src={pcpsImg} alt="Precast concrete parabolic segments" width={1280} height={800} loading="lazy" className="order-1 rounded-3xl object-cover shadow-[var(--shadow-elegant)] lg:order-2" />
        </div>
      </section>

      {/* LASER */}
      <section id="laser" className="scroll-mt-24 bg-secondary/40 py-20 md:py-28">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <img src={laserImg} alt="Laser land leveller tractor" width={1280} height={800} loading="lazy" className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]" />
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-flame px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                <Ruler className="h-3.5 w-3.5" /> Laser Land Levellers
              </div>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl md:text-5xl">
                Perfectly flat, precisely levelled.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Tractor-mounted laser land levellers deliver sub-centimetre accuracy —
                saving water, improving yields, and reducing input costs on every acre.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="font-bold">Transmitter</p>
                  <p className="mt-1 text-sm text-muted-foreground">Rotating laser beacon defines the reference plane across the field.</p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="font-bold">Receiver</p>
                  <p className="mt-1 text-sm text-muted-foreground">Mast-mounted receiver signals hydraulic control for automatic blade adjustment.</p>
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
        </div>
      </section>

      <section className="container-x py-16 text-center">
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)]">
          Get pricing for PCPS or Laser Levellers <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
