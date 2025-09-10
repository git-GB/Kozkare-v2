import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Who will treat me?",
    a: "Show your doctors with names, qualifications, specializations, and friendly clinic photos to build trust instantly.",
  },
  {
    q: "What services & fees?",
    a: "List core treatments with clear ‘from ₹’ pricing, what’s included, and optional add‑ons to reduce back‑and‑forth.",
  },
  {
    q: "When & where?",
    a: "Publish clinic timings, doctor availability, Google Map, and parking details to remove friction for first‑time visitors.",
  },
  {
    q: "What should I expect?",
    a: "Explain preparation steps, the process, and aftercare in simple language to reduce anxiety and avoid no‑shows.",
  },
  {
    q: "How do I contact you?",
    a: "Enable 2‑click Call/WhatsApp, and a short appointment form with name, phone, service, and preferred time.",
  },
];

export default function Benefits() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-primary">
          Essentials for Healthcare & Wellness Websites
        </h2>
        <p className="mt-2 text-sm text-foreground/70">
          What patients look for before choosing a clinic.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border bg-card/80 p-2 sm:p-4">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, idx) => (
            <AccordionItem key={item.q} value={`item-${idx}`}>
              <AccordionTrigger className="text-left text-base">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
