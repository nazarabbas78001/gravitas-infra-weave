import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, Building2, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — GRA Group of Companies" },
      {
        name: "description",
        content:
          "Get in touch with GRA Group of Companies for solar, irrigation, precast, and agriculture machinery quotes.",
      },
      { property: "og:title", content: "Contact GRA Group of Companies" },
      {
        property: "og:description",
        content: "Reach our team by phone, email, or the contact form.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Enquiry from ${data.get("name") || "website"}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nInterest: ${data.get("interest")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:nazarfajar@yahoo.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-24 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Let's build together.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            Tell us about your project — our team will get back within one business day.
          </p>
        </div>
      </section>

      <section className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-extrabold">Get in touch</h2>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-flame text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">Head Office</p>
                  <p className="text-sm text-muted-foreground">
                    GRA ENERGY, Main Karmanwala Bypass, Gateway Mall, Gate # 4 near KFC Okara.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-flame text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">Phone</p>
                  <a
                    href="tel:+923006952881"
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    +92 300 6952881
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-flame text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">Email</p>
                  <a
                    href="mailto:nazarfajar@yahoo.com"
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    nazarfajar@yahoo.com
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-sm">
              <iframe
                title="GRA Group of Companies location"
                src="https://www.google.com/maps?q=Main+Karmanwala+Bypass%2C+Gateway+Mall%2C+Okara&output=embed"
                loading="lazy"
                className="h-72 w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 rounded-2xl bg-hero p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold">Visit our office</p>
                  <p className="text-sm text-white/70">Walk-ins welcome by appointment</p>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 text-sm text-white/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                Mon – Sat, 9:00 AM – 6:00 PM (PKT)
              </div>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8 lg:col-span-3"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 className="h-12 w-12 text-brand-orange" />
                <h3 className="mt-4 text-xl font-bold">
                  Thanks — your mail client should now be open.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  If nothing opened, please email{" "}
                  <a className="text-primary underline" href="mailto:nazarfajar@yahoo.com">
                    nazarfajar@yahoo.com
                  </a>{" "}
                  directly.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold">Send us a message</h2>
                <p className="mt-1 text-sm text-muted-foreground">All fields are required.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" required />
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold">Interested in</label>
                    <select
                      name="interest"
                      required
                      className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                    >
                      <option value="Solar Energy Systems">Solar Energy Systems</option>
                      <option value="HEIS Irrigation">HEIS Irrigation</option>
                      <option value="PCPS Segments">PCPS Segments</option>
                      <option value="Agriculture Machineries">Agriculture Machineries</option>
                      <option value="General enquiry">General enquiry</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="mb-1.5 block text-sm font-semibold">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition hover:scale-[1.02]"
                >
                  Send message <Send className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </div>
  );
}
