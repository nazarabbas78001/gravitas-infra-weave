import { Link } from "@tanstack/react-router";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
            Powering agriculture and infrastructure across Pakistan through solar, precision
            irrigation, and precast engineering.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Company</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/75">
            <li>
              <Link to="/" className="hover:text-brand-yellow">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brand-yellow">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/why-choose-us" className="hover:text-brand-yellow">
                Why Choose Us
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-brand-yellow">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-yellow">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">GRA Energy</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/75">
            <li>
              <Link to="/sister/gra-energy/solar" className="hover:text-brand-yellow">
                Solar Energy Systems
              </Link>
            </li>
            <li>
              <Link to="/sister/gra-energy/heis" className="hover:text-brand-yellow">
                HEIS Irrigation
              </Link>
            </li>
          </ul>
          <h4 className="mb-4 mt-6 text-sm font-bold uppercase tracking-wider">Geo Resources</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/75">
            <li>
              <Link to="/sister/geo-resources/pcps" className="hover:text-brand-yellow">
                PCPS Segments
              </Link>
            </li>
            <li>
              <Link to="/sister/geo-resources/laser" className="hover:text-brand-yellow">
                Agriculture Machineries
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-brand-yellow" /> GRA ENERGY, Main
              Karmanwala Bypass, Gateway Mall, Gate # 4 near KFC Okara.
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 mt-0.5 text-brand-yellow" /> +92 300 6952881
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 shrink-0 mt-0.5 text-brand-yellow" /> nazarfajar@yahoo.com
            </li>
            <li>
              <a
                href="https://www.facebook.com/share/1LmWxgSEUC/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-brand-yellow"
              >
                <Facebook className="h-4 w-4 shrink-0 text-brand-yellow" /> Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} GRA Group of Companies. All rights reserved.</p>
          <p>Energy · Irrigation · Infrastructure</p>
        </div>
      </div>
    </footer>
  );
}
