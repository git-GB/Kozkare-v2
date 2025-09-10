import Hero from "@/components/sections/Hero";
import Solutions from "@/components/sections/Solutions";
import Benefits from "@/components/sections/Benefits";
import ClinicBestPractices from "@/components/sections/ClinicBestPractices";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Index() {
  return (
    <main className="min-h-screen bg-no-repeat bg-center bg-cover">
      <Hero />
      <Solutions />
      <Benefits />
      <ClinicBestPractices />
      <Testimonials />
      <Pricing />
      <Process />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
