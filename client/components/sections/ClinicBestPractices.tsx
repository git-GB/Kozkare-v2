import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const dentalProcedures = [
  {
    title: "Teeth Whitening",
    detail:
      "From ₹3,500 · 60 minutes · Aftercare: avoid staining foods for 48 hours.",
  },
  {
    title: "Braces & Aligners",
    detail: "Consultation from ₹750 · Options: metal, ceramic, clear aligners.",
  },
  { title: "Root Canal Treatment", detail: "From ₹5,000 · Pain-free, 1–2 sessions." },
  { title: "Dental Implants", detail: "From ₹25,000 · Long-term replacement for missing teeth." },
];

const ayurvedicTreatments = [
  {
    title: "Panchakarma Detox",
    detail:
      "From ₹8,500 · 7–14 days · Complete body purification with personalized diet plan.",
  },
  {
    title: "Abhyanga Massage",
    detail:
      "From ₹1,200 · 60–90 minutes · Herbal oil therapy for stress relief and rejuvenation.",
  },
  {
    title: "Shirodhara Treatment",
    detail:
      "From ₹2,000 · 45 minutes · Continuous oil pouring for mental clarity and relaxation.",
  },
  {
    title: "Ayurvedic Consultation",
    detail: "From ₹500 · 30 minutes · Personalized dosha analysis and treatment plan.",
  },
  {
    title: "Herbal Medicine Course",
    detail:
      "From ₹3,000 · 15–30 days · Natural medicines prepared in-house by experienced vaidyas.",
  },
];

export default function ClinicBestPractices() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<"dental" | "ayurveda">("dental");

  return (
    <section id="best-practices" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-primary">Clinic Best Practices</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Explore proven structures for Dental and Ayurvedic clinics — content, expectations, and pricing clarity.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              onClick={() => {
                setActive("dental");
                setOpen(true);
              }}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Popular Dental Procedures
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              onClick={() => {
                setActive("ayurveda");
                setOpen(true);
              }}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Traditional Ayurvedic Treatments
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-3xl sm:rounded-2xl">
            <DialogHeader>
              <DialogTitle>Best Practices by Clinic Type</DialogTitle>
            </DialogHeader>
            <Tabs value={active} onValueChange={(v) => setActive(v as any)}>
              <TabsList className="mt-2">
                <TabsTrigger value="dental">Dental</TabsTrigger>
                <TabsTrigger value="ayurveda">Ayurveda</TabsTrigger>
              </TabsList>
              <TabsContent value="dental" className="mt-4">
                <p className="text-sm text-foreground/70">
                  Each procedure page includes: Who it's for, What to expect, Aftercare, and Clear fees.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {dentalProcedures.map((p) => (
                    <div key={p.title} className="rounded-xl border bg-card p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-base font-semibold">{p.title}</h3>
                        <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                      </div>
                      <p className="mt-1 text-sm text-foreground/80">{p.detail}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="ayurveda" className="mt-4">
                <p className="text-sm text-foreground/70">
                  Each treatment page includes: Dosha suitability, Treatment process, Dietary guidelines, and Transparent pricing.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {ayurvedicTreatments.map((t) => (
                    <div key={t.title} className="rounded-xl border bg-card p-5 shadow-sm">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-base font-semibold">{t.title}</h3>
                        <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                      </div>
                      <p className="mt-1 text-sm text-foreground/80">{t.detail}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
