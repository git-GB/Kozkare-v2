import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "My teeth whitening was smooth and safe. The website explained everything clearly!",
    name: "Joseph",
    role: "Kochi",
  },
  {
    quote:
      "The Panchakarma treatment was exactly as described on their website. Very transparent pricing!",
    name: "Priya",
    role: "Ernakulam",
  },
  {
    quote:
      "The timings and pricing info online saved us so many calls at the front desk.",
    name: "Clinic Manager",
    role: "Ernakulam",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-6 py-20" style={{ backgroundImage: "url(https://cdn.builder.io/api/v1/image/assets%2F7aa3b50cc2434a6ab4880d7d1f314d76%2F553bc16b6b0c4e65a758211e603a7d3e)", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover" }}>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-primary">
          Trusted by patients in Kochi
        </h2>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.05 }}
            className="rounded-2xl border bg-card/70 p-6 shadow-sm"
          >
            <blockquote
              className="text-lg font-medium"
              style={{
                fontFamily: "Playfair Display, serif",
              }}
            >
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-4 text-sm text-foreground/70">
              <span className="font-medium text-foreground">{t.name}</span> — {t.role}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
