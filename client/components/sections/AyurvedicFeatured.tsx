import { motion } from "framer-motion";

const treatments = [
  {
    title: "Panchakarma Detox",
    detail:
      "From ₹8,500 · 7-14 days · Complete body purification with personalized diet plan.",
  },
  {
    title: "Abhyanga Massage",
    detail:
      "From ₹1,200 · 60-90 minutes · Herbal oil therapy for stress relief and rejuvenation.",
  },
  {
    title: "Shirodhara Treatment",
    detail:
      "From ₹2,000 · 45 minutes · Continuous oil pouring for mental clarity and relaxation.",
  },
  {
    title: "Ayurvedic Consultation",
    detail:
      "From ₹500 · 30 minutes · Personalized dosha analysis and treatment plan.",
  },
  {
    title: "Herbal Medicine Course",
    detail:
      "From ₹3,000 · 15-30 days · Natural medicines prepared in-house by experienced vaidyas.",
  },
];

export default function AyurvedicFeatured() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold">Traditional Ayurvedic Treatments</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Each treatment page includes: Dosha suitability, Treatment process, Dietary guidelines, and Transparent pricing.
        </p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {treatments.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.04 }}
            className="rounded-xl border bg-card p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold">{t.title}</h3>
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            </div>
            <p className="mt-1 text-sm text-foreground/80">{t.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
