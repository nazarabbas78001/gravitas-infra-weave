import { createFileRoute, Link } from "@tanstack/react-router";
import pcpsImg from "@/assets/pcps.jpg";
import agriMachineryImg from "@/assets/agri-machinery.jpg";
import { Boxes, Ruler, Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/sister/geo-resources")({
  head: () => ({
    meta: [
      { title: "Geo Resources Associates — PCPS & Agriculture Machineries" },
      {
        name: "description",
        content:
          "Geo Resources Associates supplies Precast Concrete Parabolic Segments (2–7 ft) and agriculture machineries with transmitter and receiver units.",
      },
      { property: "og:title", content: "Geo Resources Associates" },
      { property: "og:description", content: "PCPS segments and agriculture machineries." },
      { property: "og:url", content: "/sister/geo-resources" },
    ],
    links: [{ rel: "canonical", href: "/sister/geo-resources" }],
  }),
  component: GeoResourcesPage,
});

const products = [
  {
    to: "/sister/geo-resources/pcps",
    img: pcpsImg,
    contain: true,
    icon: Boxes,
    accent: "from-brand-blue to-brand-teal",
    name: "PCPS – Parabolic Segments",
    desc: "Factory-cast parabolic concrete segments for canal linings and water conveyance projects, engineered for rapid on-site deployment.",
    points: ["Sizes from 2 ft to 7 ft", "Factory-controlled strength", "Faster than cast-in-place"],
  },
  {
    to: "/sister/geo-resources/laser",
    img: agriMachineryImg,
    icon: Ruler,
    accent: "from-brand-orange to-brand-flame",
    name: "Agriculture Machineries",
    desc: "Precision farm machinery — including laser land levellers — engineered to boost efficiency and yield on every acre.",
    points: ["Rotating transmitter beacon", "Mast-mounted receiver", "Up to 30% water saving"],
  },
];

function GeoResourcesPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Sister Organization
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Geo Resources Associates
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            Precast concrete infrastructure and precision agri-machinery — built to industrial
            standards for canals, roads, and modern farms.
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
              <div className={p.contain ? "h-56 w-full bg-white p-6" : "h-56 w-full"}>
                <img
                  src={p.img}
                  alt={p.name}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className={p.contain ? "h-full w-full object-contain" : "h-full w-full object-cover"}
                />
              </div>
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
          Get pricing for PCPS or Agriculture Machineries <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
