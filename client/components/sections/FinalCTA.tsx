export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url(https://cdn.builder.io/api/v1/image/assets%2F7aa3b50cc2434a6ab4880d7d1f314d76%2Fcf27ec233ce24b139867e3edbbaa24f1)" }}
    >
      <img
        src="https://source.unsplash.com/1600x900/?kerala,wellness,spa,calm"
        alt="Kerala-inspired wellness backdrop"
        decoding="async"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-50"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_100%_0%,hsl(var(--muted))_0%,transparent_70%)]" />
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold">
          Ready to bring clarity and trust to your patients?
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-primary hover:text-primary-foreground"
            style={{ backgroundColor: "rgba(26, 182, 166, 1)", color: "rgb(27, 60, 54)" }}
          >
            Book a Demo
          </a>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition"
          >
            Call Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
