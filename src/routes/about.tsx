import { createFileRoute, Link } from "@tanstack/react-router";
import aboutImg from "@/assets/about.jpg";
import ceoImg from "@/assets/ceo-nazar-abbas.jpg";
import {
  Target,
  Eye,
  Award,
  Users,
  Wrench,
  Sprout,
  ClipboardCheck,
  CalendarDays,
  Mail,
  Phone,
  Facebook,
  Sun,
  Droplets,
  Boxes,
  Ruler,
} from "lucide-react";

const founderHighlights = [
  {
    icon: Ruler,
    t: "Agriculture Machineries",
    d: "Advanced laser land levellers and precision farming equipment for perfect land levelling, less water wastage, and higher crop yield.",
    href: "/sister/geo-resources/laser",
  },
  {
    icon: Droplets,
    t: "High Efficiency Irrigation Systems (HEIS)",
    d: "Drip irrigation and sprinkler systems for optimal water usage and better crop health, even in water-scarce areas.",
    href: "/sister/gra-energy/heis",
  },
  {
    icon: Boxes,
    t: "Precast Concrete Parabolic Segments (PCPS)",
    d: "High-strength canal lining segments that reduce water seepage and ensure efficient flow in irrigation networks.",
    href: "/sister/geo-resources/pcps",
  },
  {
    icon: Sun,
    t: "Solar Energy Solutions",
    d: "Solar tubewells, power systems, and panels that cut electricity costs and ensure uninterrupted water supply.",
    href: "/sister/gra-energy/solar",
  },
];

const milestones = [
  {
    y: "2010",
    t: "GRA Group of Companies founded",
    d: "Started as a single engineering venture focused on solar feasibility and installation.",
  },
  {
    y: "2014",
    t: "Solar division scales up",
    d: "Expanded into on-grid, off-grid, and hybrid solar systems for homes and industry.",
  },
  {
    y: "2017",
    t: "HEIS irrigation launched",
    d: "Introduced high-efficiency drip and sprinkler irrigation systems for farms nationwide.",
  },
  {
    y: "2020",
    t: "Geo Resources Associates founded",
    d: "Launched our sister organization for precast concrete infrastructure and agri-machinery.",
  },
  {
    y: "2023",
    t: "1000+ projects delivered",
    d: "Crossed a thousand completed installations across energy, irrigation, and infrastructure.",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — GRA Group of Companies" },
      {
        name: "description",
        content:
          "Learn about GRA Group of Companies, our history, mission, and the two sister organizations powering Pakistan's energy and infrastructure future.",
      },
      { property: "og:title", content: "About GRA Group of Companies" },
      {
        property: "og:description",
        content: "Our history, mission and team behind Pakistan's energy and infrastructure group.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-28 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            About Us
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Engineering a <span className="text-gradient-flame">brighter tomorrow</span>.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-white/80">
            GRA Group of Companies is a diversified engineering group operating two specialized
            sister organizations serving Pakistan's energy, agriculture, and infrastructure sectors.
          </p>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img
            src={aboutImg}
            alt="Energy infrastructure"
            width={1280}
            height={800}
            loading="lazy"
            className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]"
          />
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Our story</h2>
            <p className="mt-4 text-muted-foreground">
              Founded with a vision to bridge Pakistan's energy and infrastructure gap, GRA Group
              of Companies has grown from a single engineering venture into a multi-disciplinary group. Today,
              through <strong>GRA Energy</strong> and <strong>Geo Resources Associates</strong>, we
              deliver renewable power, precision irrigation, precast infrastructure, and
              land-development equipment to clients nationwide.
            </p>
            <p className="mt-4 text-muted-foreground">
              We combine local execution capability with international engineering standards —
              offering turn-key solutions from feasibility to commissioning.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              i: Target,
              t: "Mission",
              d: "Deliver reliable energy, water, and infrastructure solutions that empower Pakistan's growth.",
            },
            {
              i: Eye,
              t: "Vision",
              d: "To be the country's most trusted engineering group across renewables and infrastructure.",
            },
            {
              i: Award,
              t: "Values",
              d: "Integrity, engineering excellence, and long-term client partnerships.",
            },
            {
              i: Users,
              t: "Team",
              d: "Engineers, agronomists, and installers working under one accountable group.",
            },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl border border-border bg-card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-flame text-white">
                <v.i className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CULTURE */}
      <section className="container-x pb-20">
        <div className="grid items-center gap-12 rounded-3xl bg-hero p-8 text-white md:p-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
              Our People
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Culture built on craftsmanship.
            </h2>
            <p className="mt-4 text-white/80">
              Every project is carried by a cross-disciplinary team — engineers who design for the
              field, agronomists who understand the land, and installers who stand behind their work
              long after commissioning.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { i: Wrench, t: "Engineers", d: "Solar, structural & irrigation design" },
              { i: Sprout, t: "Agronomists", d: "Crop & water efficiency planning" },
              { i: Users, t: "Field Teams", d: "Installation & commissioning" },
              { i: ClipboardCheck, t: "Project Managers", d: "On-time, accountable delivery" },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
              >
                <c.i className="h-6 w-6 text-brand-yellow" />
                <p className="mt-3 font-bold">{c.t}</p>
                <p className="mt-1 text-xs text-white/70">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="container-x pb-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
            Leadership
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">A message from our founder.</h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <div className="h-fit rounded-3xl border border-border bg-card p-8 text-center lg:text-left">
            <img
              src={ceoImg}
              alt="Nazar Abbas, CEO & Founder"
              className="mx-auto h-24 w-24 rounded-full object-cover lg:mx-0"
            />
            <h3 className="mt-5 text-xl font-extrabold">Nazar Abbas</h3>
            <p className="mt-1 text-sm font-semibold text-brand-teal">CEO &amp; Founder</p>
            <p className="text-sm text-muted-foreground">
              GRA Energy &amp; Geo Resources Associates
            </p>
            <div className="mt-5 flex flex-col items-center gap-2.5 text-sm text-muted-foreground lg:items-start">
              <a
                href="mailto:nazarfajar@yahoo.com"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-orange" /> nazarfajar@yahoo.com
              </a>
              <a href="tel:+923006952881" className="flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4 shrink-0 text-brand-orange" /> +92 300 6952881
              </a>
              <a
                href="https://www.facebook.com/share/1LmWxgSEUC/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Facebook className="h-4 w-4 shrink-0 text-brand-orange" /> Facebook
              </a>
            </div>
          </div>

          <div>
            <p className="text-muted-foreground">
              Nazar Abbas is a highly experienced professional with 15 years of expertise in
              agriculture machinery, land development, irrigation systems, and resource
              management. Since founding the company, he has built diversified experience across
              engineering and management — successfully introducing modern, reliable farming
              technologies to farmers and contractors across Pakistan.
            </p>
            <p className="mt-4 text-muted-foreground">
              <strong>Academic background:</strong> He holds BSc and MSc degrees in Engineering
              Geology. This strong academic foundation, combined with his hands-on experience,
              allows him to deliver effective, durable, and sustainable solutions for land
              development and the agriculture sector.
            </p>

            <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-brand-orange">
                Vision
              </p>
              <p className="mt-2 text-muted-foreground">
                To transform agricultural infrastructure in Pakistan by integrating multiple
                engineering disciplines — Engineering Geology, Mechanical Engineering, Electrical
                Engineering, and Precision Technology — delivering innovative, high-performance
                products that help farmers increase productivity, conserve water, and achieve
                long-term sustainability.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {founderHighlights.map((f) => (
                <Link
                  key={f.t}
                  to={f.href}
                  className="rounded-xl border border-border bg-card p-5 transition hover:shadow-[var(--shadow-elegant)]"
                >
                  <f.icon className="h-5 w-5 text-brand-orange" />
                  <p className="mt-2 font-bold">{f.t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="container-x pb-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange">
            Our Journey
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Milestones along the way.</h2>
        </div>
        <div className="mt-12 space-y-8 border-l-2 border-border pl-8">
          {milestones.map((m) => (
            <div key={m.y} className="relative">
              <span className="absolute -left-[2.55rem] grid h-8 w-8 place-items-center rounded-full bg-flame text-white shadow-[var(--shadow-glow)]">
                <CalendarDays className="h-4 w-4" />
              </span>
              <p className="text-sm font-bold uppercase tracking-wider text-brand-orange">{m.y}</p>
              <h3 className="mt-1 text-lg font-bold">{m.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{m.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="rounded-3xl border border-border bg-secondary/40 p-8 md:p-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Group structure</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Link
              to="/sister/gra-energy"
              className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)]"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
                Sister Organization
              </p>
              <h3 className="mt-2 text-xl font-extrabold">GRA Energy</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Solar Energy Systems · HEIS Irrigation
              </p>
            </Link>
            <Link
              to="/sister/geo-resources"
              className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)]"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
                Sister Organization
              </p>
              <h3 className="mt-2 text-xl font-extrabold">Geo Resources Associates</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                PCPS Segments · Agriculture Machineries
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
