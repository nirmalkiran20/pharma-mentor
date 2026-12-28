import { Footer, Navbar } from "@/components/layout";
import {
  AboutMentor,
  BookingSection,
  ContactSection,
  FAQ,
  Hero,
  MentorshipServices,
  ResearchDomains,
  ResearchResources,
  ResearchTopics,
} from "@/components/sections";

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <ResearchDomains />
        <ResearchTopics />
        <MentorshipServices />
        <BookingSection />
        <AboutMentor />
        <ResearchResources />
        <FAQ />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
