import { motion } from "framer-motion";
import { Check } from "lucide-react";

type Plan = {
  name: string;
  price: string;
  subtitle: string;
  featured?: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Elective Procedures Site",
    price: "₹27,999 setup",
    subtitle:
      "For Dental, Skin, IVF, Eye clinics needing detailed procedure pages with clear expectations and transparent pricing.",
    features: [
      "Up to 10 procedure pages (prep, what to expect, aftercare)",
      "Doctor/expert reviewed content drafting",
      "'From ₹' pricing with inclusions",
      "SEO-ready structure & on-page basics",
      "Mobile-first, fast, and secure (SSL)",
      "WhatsApp/Call CTAs + appointment form",
      "Gallery, FAQs, testimonials sections",
      "Google Maps & hours",
    ],
  },
  {
    name: "Packages & Seasonal Site",
    price: "₹13,999 setup",
    subtitle:
      "For Physio, Ayurveda, Diagnostics—highlight packages, seasonal offers, and referral/partner details.",
    featured: true,
    features: [
      "Packages page with tiers & inclusions",
      "Seasonal banner & offer modules",
      "Consultation flow + WhatsApp/Call CTAs",
      "Doctor/expert reviewed content drafting",
      "Mobile-first performance + SSL security",
      "Google Maps, hours, parking info",
      "FAQs and testimonials",
      "Analytics setup (basic)",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_0%,hsl(var(--muted))_0%,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-primary">
            Choose the plan that fits your clinic
          </h2>
          <p className="mt-2 text-foreground/75">
            Transparent setup pricing with everything you need to start. Hosting/domain billed separately.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.05 }}
              className={`rounded-2xl border p-6 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg ${
                p.featured
                  ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground border-transparent"
                  : "bg-card border-primary/20"
              }`}
           >
              <div className="flex items-baseline justify-between gap-6">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                </div>
                <div className={`text-2xl font-semibold ${p.featured ? "text-white" : "text-primary"}`}>
                  {p.price}
                </div>
              </div>

              <p className={`${p.featured ? "opacity-90" : "text-foreground/80"} mt-2 text-sm`}>{p.subtitle}</p>

              <ul className="mt-6 grid grid-cols-1 gap-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-4 w-4 ${p.featured ? "text-[rgb(26,182,166)]" : "text-primary"}`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 inline-flex w-full items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  p.featured
                    ? "border-transparent bg-[rgb(26,182,166)] text-[rgb(27,60,54)] hover:opacity-90"
                    : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
>
                Book a call
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl text-center text-xs text-foreground/70">
          Need something custom? We support multi-location clinics, EMR integrations, and multilingual sites.
        </div>
      </div>
    </section>
  );
}
