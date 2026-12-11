import AnimationLayout from "@/layouts/AnimationLayout";
import ContactSection from "./components/contact/ContactSection";
import HeroSection from "./components/home/hero/HeroSection";
import ServiceSection from "./components/home/services/ServiceSection";
import ProjectSection from "./components/projects/ProjectSection";
import ResumeSection from "./components/resume/ResumeSection";
import SkillsSection from "./components/skills/SkillsSection";
import TestimonialsSection from "./components/testimonials/TestimonialsSection";
import { Toaster } from "react-hot-toast";

export default function Home() {
  return (
    <AnimationLayout>
      <HeroSection />
      <ServiceSection />
      <ResumeSection />
      <ProjectSection />
      <TestimonialsSection />
      <SkillsSection />
      <ContactSection />
      <Toaster />
    </AnimationLayout>
  );
}
