import { motion } from "framer-motion";

const procedures = [
  {
    title: "Teeth Whitening",
    detail: "From ₹3,500 · 60 minutes · Aftercare: avoid staining foods for 48 hours.",
  },
  {
    title: "Braces & Aligners",
    detail: "Consultation from ₹750 · Options: metal, ceramic, clear aligners.",
  },
  {
    title: "Root Canal Treatment",
    detail: "From ₹5,000 · Pain-free, 1–2 sessions.",
  },
  {
    title: "Dental Implants",
    detail: "From ₹25,000 · Long-term replacement for missing teeth.",
  },
];

export default function DentalFeatured() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold">Popular Dental Procedures</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Each procedure page includes: Who it's for, What to expect, Aftercare, and Clear fees.
        </p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {procedures.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.04 }}
            className="rounded-xl border bg-card p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </div>
            <p className="mt-1 text-sm text-foreground/80">{p.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
