import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-energy.jpg";
import solarImg from "@/assets/solar.jpg";
import heisImg from "@/assets/heis.jpg";
import pcpsImg from "@/assets/pcps.jpg";
import agriMachineryImg from "@/assets/agri-machinery.jpg";
import {
  ArrowRight,
  Sun,
  Droplets,
  Boxes,
  Ruler,
  Zap,
  Leaf,
  ShieldCheck,
  MapPin,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GRA Group of Companies — Powering Pakistan's Future" },
      {
        name: "description",
        content:
          "Solar energy systems, high-efficiency irrigation, precast concrete parabolic segments, and agriculture machineries by GRA Group of Companies.",
      },
      { property: "og:title", content: "GRA Group of Companies" },
      {
        property: "og:description",
        content: "Solar, irrigation and precast infrastructure engineered for Pakistan.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero text-white">
        <div className="absolute inset-0 opacity-30">
          <img src={heroImg} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/40 to-primary" />
        </div>
        {/* Floating orbs */}
        <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-orange/30 blur-3xl animate-pulse-glow" />
        <div
          className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />

        <div className="container-x relative z-10 grid gap-10 pb-24 pt-36 md:pb-36 md:pt-44 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              Energy · Irrigation · Infrastructure
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
              Powering growth from <span className="text-gradient-flame">soil to sun</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80">
              GRA Group of Companies is a diversified engineering group delivering solar
              systems, precision irrigation, and precast infrastructure through its sister
              organizations across Pakistan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-flame px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition hover:scale-[1.02]"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
              >
                About the Group
              </Link>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {[
                ["15+", "Years of Expertise"],
                ["2", "Sister Organizations"],
                ["4", "Core Product Lines"],
                ["1000+", "Projects Delivered"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl font-extrabold text-brand-yellow">{n}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* SISTER ORGANIZATIONS */}
      <section className="container-x py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
            Our Group
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">
            Two sister organizations.{" "}
            <span className="text-gradient-brand">One shared mission.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Under the GRA Group of Companies umbrella, each company specializes in a distinct product family —
            together powering agriculture, homes, and infrastructure.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <OrgCard
            tag="Sister Organization"
            name="GRA Energy"
            href="/sister/gra-energy"
            desc="Renewable energy and high-efficiency irrigation systems for farms, industry, and homes."
            items={[
              { icon: Sun, label: "Solar Energy Systems", sub: "Plates · Inverters · Structures" },
              {
                icon: Droplets,
                label: "High Efficiency Irrigation System (HEIS)",
                sub: "Drip · Sprinkler · PVC Pipes",
              },
            ]}
            accent="from-brand-orange to-brand-flame"
          />
          <OrgCard
            tag="Sister Organization"
            name="Geo Resources Associates"
            href="/sister/geo-resources"
            desc="Precast concrete infrastructure and precision agri-machinery built to industrial standards."
            items={[
              {
                icon: Boxes,
                label: "Precast Concrete Parabolic Segments (PCPS)",
                sub: "Precast Parabolic · Sizes 2–7 ft",
              },
              { icon: Ruler, label: "Agriculture Machineries", sub: "Transmitter · Receiver" },
            ]}
            accent="from-brand-blue to-brand-teal"
          />
        </div>
      </section>

      {/* PRODUCT SHOWCASE STRIP */}
      <section className="border-y border-border bg-secondary/40 py-20">
        <div className="container-x">
          <h3 className="mb-10 text-center text-2xl font-extrabold sm:text-3xl">
            Core Product Lines
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                img: solarImg,
                title: "Solar Energy Systems",
                href: "/sister/gra-energy/solar",
                parent: "GRA Energy",
              },
              {
                img: heisImg,
                title: "High Efficiency Irrigation System (HEIS)",
                href: "/sister/gra-energy/heis",
                parent: "GRA Energy",
              },
              {
                img: pcpsImg,
                title: "Precast Concrete Parabolic Segments (PCPS)",
                href: "/sister/geo-resources/pcps",
                parent: "Geo Resources",
                contain: true,
              },
              {
                img: agriMachineryImg,
                title: "Agriculture Machineries",
                href: "/sister/geo-resources/laser",
                parent: "Geo Resources",
              },
            ].map((p) => (
              <Link
                key={p.title}
                to={p.href}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-[var(--shadow-elegant)]"
              >
                <div
                  className={`aspect-[4/3] overflow-hidden ${p.contain ? "bg-white p-6" : ""}`}
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className={`h-full w-full transition duration-700 group-hover:scale-105 ${p.contain ? "object-contain" : "object-cover"}`}
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
                    {p.parent}
                  </p>
                  <h4 className="mt-1 text-lg font-bold">{p.title}</h4>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Explore{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR IMPACT */}
      <section className="relative overflow-hidden py-20 text-white md:py-28">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="h-full w-full object-cover object-[center_30%]" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container-x relative z-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
              Our Impact
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Measurable results, on the ground.
            </h2>
            <p className="mt-4 text-lg text-white/80">
              Numbers that reflect real installations, real fields, and real savings delivered
              across Pakistan.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, n: "12+ MW", l: "Solar Capacity Installed" },
              { icon: Droplets, n: "60%", l: "Avg. Water Savings (HEIS)" },
              { icon: Leaf, n: "30%", l: "Water Saved via Laser Levelling" },
              { icon: MapPin, l: "Provinces Served", n: "4" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
              >
                <s.icon className="h-6 w-6 text-brand-yellow" />
                <p className="mt-4 font-display text-3xl font-extrabold">{s.n}</p>
                <p className="mt-1 text-sm text-white/75">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
              Why GRA Group of Companies
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Built on engineering, driven by trust.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From renewable energy to precast concrete engineering, we bring deep specialization
              and end-to-end execution under a single group.
            </p>
            <Link
              to="/why-choose-us"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              See what sets us apart <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Zap, t: "Turn-key Delivery", d: "Design, supply, install, commission." },
              {
                icon: Leaf,
                t: "Sustainable by Design",
                d: "Renewable energy & water-smart systems.",
              },
              {
                icon: ShieldCheck,
                t: "Certified Quality",
                d: "Industrial-grade materials & standards.",
              },
              {
                icon: Boxes,
                t: "Group Synergy",
                d: "Two specialized companies, one accountable partner.",
              },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl border border-border bg-card p-6">
                <f.icon className="h-6 w-6 text-brand-orange" />
                <h4 className="mt-4 font-bold">{f.t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-hero px-8 py-16 text-white md:px-16 md:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-orange/40 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-extrabold sm:text-4xl md:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-lg text-white/80">
              From solar farms to canal linings, we deliver end-to-end. Let's talk about your
              requirements.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold shadow-[var(--shadow-glow)] transition hover:scale-[1.02]"
            >
              Contact our team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function OrgCard({
  tag,
  name,
  href,
  desc,
  items,
  accent,
}: {
  tag: string;
  name: string;
  href: string;
  desc: string;
  items: { icon: React.ComponentType<{ className?: string }>; label: string; sub: string }[];
  accent: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition hover:shadow-[var(--shadow-elegant)]">
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent}`} />
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">{tag}</p>
      <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">{name}</h3>
      <p className="mt-3 text-muted-foreground">{desc}</p>
      <ul className="mt-6 space-y-3">
        {items.map((i) => (
          <li
            key={i.label}
            className="flex items-start gap-3 rounded-xl border border-border/70 bg-secondary/30 p-4"
          >
            <div
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${accent} text-white`}
            >
              <i.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-bold">{i.label}</p>
              <p className="text-sm text-muted-foreground">{i.sub}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        to={href}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
      >
        Visit organization <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
