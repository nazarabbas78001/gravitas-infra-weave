import { createFileRoute, Link } from "@tanstack/react-router";
import aboutImg from "@/assets/about.jpg";
import { Target, Eye, Award, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — GRA Energy Private Limited" },
      { name: "description", content: "Learn about GRA Energy Private Limited, our history, mission, and the two sister organizations powering Pakistan's energy and infrastructure future." },
      { property: "og:title", content: "About GRA Energy Private Limited" },
      { property: "og:description", content: "Our history, mission and team behind Pakistan's energy and infrastructure group." },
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
        <div className="container-x py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">About Us</p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Engineering a <span className="text-gradient-flame">brighter tomorrow</span>.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-white/80">
            GRA Energy Private Limited is a diversified engineering group operating
            two specialized sister organizations serving Pakistan's energy,
            agriculture, and infrastructure sectors.
          </p>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={aboutImg} alt="Energy infrastructure" width={1280} height={800} loading="lazy" className="rounded-3xl object-cover shadow-[var(--shadow-elegant)]" />
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Our story</h2>
            <p className="mt-4 text-muted-foreground">
              Founded with a vision to bridge Pakistan's energy and infrastructure
              gap, GRA Energy has grown from a single engineering venture into a
              multi-disciplinary group. Today, through <strong>GRA Energy</strong> and{" "}
              <strong>Geo Resources Associates</strong>, we deliver renewable power,
              precision irrigation, precast infrastructure, and land-development
              equipment to clients nationwide.
            </p>
            <p className="mt-4 text-muted-foreground">
              We combine local execution capability with international engineering
              standards — offering turn-key solutions from feasibility to commissioning.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Target, t: "Mission", d: "Deliver reliable energy, water, and infrastructure solutions that empower Pakistan's growth." },
            { i: Eye, t: "Vision", d: "To be the country's most trusted engineering group across renewables and infrastructure." },
            { i: Award, t: "Values", d: "Integrity, engineering excellence, and long-term client partnerships." },
            { i: Users, t: "Team", d: "Engineers, agronomists, and installers working under one accountable group." },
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

      <section className="container-x pb-24">
        <div className="rounded-3xl border border-border bg-secondary/40 p-8 md:p-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Group structure</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Link to="/sister/gra-energy" className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)]">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">Sister Organization</p>
              <h3 className="mt-2 text-xl font-extrabold">GRA Energy</h3>
              <p className="mt-2 text-sm text-muted-foreground">Solar Energy Systems · HEIS Irrigation</p>
            </Link>
            <Link to="/sister/geo-resources" className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-[var(--shadow-elegant)]">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">Sister Organization</p>
              <h3 className="mt-2 text-xl font-extrabold">Geo Resources Associates</h3>
              <p className="mt-2 text-sm text-muted-foreground">PCPS Segments · Laser Land Levellers</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
