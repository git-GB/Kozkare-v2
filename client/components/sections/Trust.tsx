import { motion } from "framer-motion";

const trustItems = [
  "Doctor-approved content",
  "Transparent \"from ₹\" pricing",
  "Mobile-friendly, fast, and secure",
];

export default function Trust() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {trustItems.map((text, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: i * 0.05 }}
              className="flex items-center gap-2 rounded-xl border bg-card/70 px-4 py-3 text-sm shadow-sm"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-accent" />
              <span className="text-foreground/90">{text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
