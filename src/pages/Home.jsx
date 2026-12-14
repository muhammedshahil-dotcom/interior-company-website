import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";

export default function Home({ onOpenAuth }) {
  return (
    <main className="w-full bg-[#f7f5ef] text-[#282820]">
      <Hero />
      <Categories />
      <ProjectsSection />
      <ContactSection onOpenAuth={onOpenAuth} />
    </main>
  );
}
