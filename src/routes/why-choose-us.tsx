import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Zap,
  ShieldCheck,
  HeartHandshake,
  Leaf,
  Wrench,
  Users,
  Timer,
  BadgeCheck,
  FileCheck2,
  HardHat,
} from "lucide-react";

export const Route = createFileRoute("/why-choose-us")({
  head: () => ({
    meta: [
      { title: "Why Choose Us — GRA Group of Companies" },
      {
        name: "description",
        content:
          "Discover why clients across Pakistan choose GRA Group of Companies for solar, irrigation, precast, and land-development solutions.",
      },
      { property: "og:title", content: "Why Choose GRA Group of Companies" },
      {
        property: "og:description",
        content:
          "Turn-key delivery, certified quality, and group synergy across energy and infrastructure.",
      },
      { property: "og:url", content: "/why-choose-us" },
    ],
    links: [{ rel: "canonical", href: "/why-choose-us" }],
  }),
  component: WhyPage,
});

const values = [
  {
    i: Award,
    t: "Proven Track Record",
    d: "Over a decade of successful deployments across energy, irrigation, and infrastructure.",
  },
  {
    i: Zap,
    t: "Turn-key Delivery",
    d: "One accountable partner from design and supply to installation and commissioning.",
  },
  {
    i: ShieldCheck,
    t: "Certified Quality",
    d: "Industrial-grade materials, tested workmanship, and standards-compliant execution.",
  },
  {
    i: HeartHandshake,
    t: "Long-term Partnership",
    d: "Dedicated after-sales support and preventive maintenance programs.",
  },
  {
    i: Leaf,
    t: "Sustainable Impact",
    d: "Renewable power and water-smart systems that reduce cost and environmental footprint.",
  },
  {
    i: Wrench,
    t: "In-house Engineering",
    d: "Solar designers, agronomists, and structural engineers on staff.",
  },
  {
    i: Users,
    t: "Group Synergy",
    d: "Two sister organizations covering four product families under one umbrella.",
  },
  {
    i: Timer,
    t: "On-time Execution",
    d: "Structured project management for predictable delivery timelines.",
  },
];

function WhyPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-28 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Why Choose Us
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Engineering trust across <span className="text-gradient-flame">every project.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-white/80">
            Clients choose GRA Group of Companies for the same reasons — clarity, capability, and consistent
            delivery across every product line we offer.
          </p>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="border-b border-border bg-secondary/40 py-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { i: BadgeCheck, t: "Licensed Engineers" },
              { i: FileCheck2, t: "Standards-Compliant Installs" },
              { i: HardHat, t: "Certified Site Safety" },
              { i: Award, t: "Verified Project References" },
            ].map((c) => (
              <div key={c.t} className="flex flex-col items-center gap-2 text-center">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-flame text-white">
                  <c.i className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-foreground/80">{c.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.t}
              className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-flame text-white">
                <v.i className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="rounded-3xl bg-hero p-10 text-white md:p-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Ready to start your project?</h2>
          <p className="mt-3 max-w-2xl text-white/80">
            Talk to our engineering team about solar, irrigation, precast, or land-levelling
            requirements.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-semibold shadow-[var(--shadow-glow)]"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
