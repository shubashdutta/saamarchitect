import Navbar from "@/components/navbar/Navbar";
import ArchitecturalScrollSection from "@/components/scroll/ArchitecturalScrollSection";
import StudioPhilosophySection from "@/components/sections/StudioPhilosophySection";
import AboutStudioSection from "@/components/sections/AboutStudioSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ProjectInquirySection from "@/components/sections/ProjectInquirySection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#0D0E10] text-[#F5F4F0]">
      <Navbar />
      <ArchitecturalScrollSection />
      <StudioPhilosophySection />
      <AboutStudioSection />
      <WhyChooseUsSection />
      <ProjectInquirySection />
      <Footer />
    </main>
  );
}
