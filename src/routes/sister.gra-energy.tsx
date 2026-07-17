import { createFileRoute, Link } from "@tanstack/react-router";
import solarImg from "@/assets/solar.jpg";
import heisImg from "@/assets/heis.jpg";
import { Sun, Droplets, Check, ArrowRight } from "lucide-react";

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

const products = [
  {
    to: "/sister/gra-energy/solar",
    img: solarImg,
    icon: Sun,
    accent: "from-brand-orange to-brand-flame",
    name: "Solar Energy Systems",
    desc: "On-grid, off-grid, and hybrid solar solutions for homes, farms, and industry — from feasibility to installation and O&M.",
    points: [
      "Tier-1 solar plates & inverters",
      "Rooftop & ground-mount structures",
      "Full balance of system",
    ],
  },
  {
    to: "/sister/gra-energy/heis",
    img: heisImg,
    icon: Droplets,
    accent: "from-brand-blue to-brand-teal",
    name: "HEIS – High-Efficiency Irrigation",
    desc: "Precision water-delivery systems that cut consumption up to 60% while improving crop yield.",
    points: ["Drip & sprinkler systems", "Pressure-rated PVC pipes", "Filtration & control heads"],
  },
];

function GraEnergyPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Sister Organization
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">GRA Energy</h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Renewable power and precision irrigation — two product lines engineered to reduce
            operating costs and improve yields.
          </p>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-2">
          {products.map((p) => (
            <div
              key={p.name}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition hover:shadow-[var(--shadow-elegant)]"
            >
              <img
                src={p.img}
                alt={p.name}
                width={1280}
                height={800}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <div className="p-8">
                <div
                  className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${p.accent} px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white`}
                >
                  <p.icon className="h-3.5 w-3.5" /> {p.name}
                </div>
                <p className="mt-4 text-muted-foreground">{p.desc}</p>
                <ul className="mt-5 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" /> {pt}
                    </li>
                  ))}
                </ul>
                <Link
                  to={p.to}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Explore {p.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-16 text-center">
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
