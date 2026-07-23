import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

type Sub = { label: string; to: string };
type Org = { name: string; to: string; items: Sub[] };

const orgs: Org[] = [
  {
    name: "GRA Energy",
    to: "/sister/gra-energy",
    items: [
      { label: "Solar Energy Systems", to: "/sister/gra-energy/solar" },
      { label: "HEIS – Irrigation Systems", to: "/sister/gra-energy/heis" },
    ],
  },
  {
    name: "Geo Resources Associates",
    to: "/sister/geo-resources",
    items: [
      { label: "PCPS – Parabolic Segments", to: "/sister/geo-resources/pcps" },
      { label: "Agriculture Machineries", to: "/sister/geo-resources/laser" },
    ],
  },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileSisters, setMobileSisters] = useState(false);
  const [mobileOrg, setMobileOrg] = useState<string | null>(null);

  return (
    <header className="absolute inset-x-0 top-0 z-50 pt-3">
      <div className="container-x">
        <div className="flex h-18 w-full items-center justify-between rounded-2xl border border-border/60 bg-background/85 px-5 py-3 shadow-sm backdrop-blur-lg sm:px-6">
          <Link to="/" className="shrink-0" aria-label="GRA Group of Companies home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About Us</NavLink>

            {/* Sister Orgs mega dropdown */}
            <div className="group relative">
              <button className="flex items-center gap-1 rounded-md px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-secondary hover:text-primary">
                Sister Organizations
                <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <div className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-popover p-4 shadow-2xl">
                  {orgs.map((o) => (
                    <div key={o.name} className="rounded-xl p-3 hover:bg-secondary/60">
                      <Link to={o.to} className="mb-2 block text-sm font-bold text-primary">
                        {o.name}
                      </Link>
                      <ul className="space-y-1.5">
                        {o.items.map((s) => (
                          <li key={s.label}>
                            <Link
                              to={s.to}
                              className="block rounded-md px-2 py-1.5 text-sm text-foreground/75 hover:bg-background hover:text-primary"
                            >
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/why-choose-us">Why Choose Us</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>

            <Link
              to="/contact"
              className="ml-3 inline-flex items-center rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition hover:opacity-90"
            >
              Get a Quote
            </Link>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <div className="container-x mt-2 lg:hidden">
          <div className="rounded-2xl border border-border bg-background shadow-lg">
            <div className="space-y-1 px-4 py-4">
              <MobileLink to="/" onClick={() => setOpen(false)}>
                Home
              </MobileLink>
              <MobileLink to="/about" onClick={() => setOpen(false)}>
                About Us
              </MobileLink>

              <button
                onClick={() => setMobileSisters(!mobileSisters)}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-base font-semibold hover:bg-secondary"
              >
                Sister Organizations
                <ChevronDown
                  className={`h-4 w-4 transition ${mobileSisters ? "rotate-180" : ""}`}
                />
              </button>
              {mobileSisters && (
                <div className="ml-3 space-y-1 border-l-2 border-border pl-3">
                  {orgs.map((o) => (
                    <div key={o.name}>
                      <button
                        onClick={() => setMobileOrg(mobileOrg === o.name ? null : o.name)}
                        className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary"
                      >
                        {o.name}
                        <ChevronDown
                          className={`h-4 w-4 transition ${mobileOrg === o.name ? "rotate-180" : ""}`}
                        />
                      </button>
                      {mobileOrg === o.name && (
                        <ul className="ml-3 space-y-1 border-l border-border pl-3">
                          {o.items.map((s) => (
                            <li key={s.label}>
                              <Link
                                to={s.to}
                                onClick={() => setOpen(false)}
                                className="block rounded-md px-3 py-2 text-sm text-foreground/75 hover:bg-secondary"
                              >
                                {s.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <MobileLink to="/why-choose-us" onClick={() => setOpen(false)}>
                Why Choose Us
              </MobileLink>
              <MobileLink to="/gallery" onClick={() => setOpen(false)}>
                Gallery
              </MobileLink>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center rounded-full bg-flame px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition hover:opacity-90"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-md px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-secondary hover:text-primary"
      activeProps={{ className: "text-primary bg-secondary" }}
      activeOptions={{ exact: to === "/" }}
    >
      {children}
    </Link>
  );
}

function MobileLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block rounded-lg px-4 py-3 text-base font-semibold hover:bg-secondary"
      activeProps={{ className: "text-primary bg-secondary" }}
      activeOptions={{ exact: to === "/" }}
    >
      {children}
    </Link>
  );
}
