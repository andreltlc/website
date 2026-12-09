import Header from "./components/header.jsx";
import Hero from "./components/hero.jsx";
import ProjectsSection from './components/ProjectsSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import { getSiteContent } from '@/lib/content';

export default async function Home() {
  const content = await getSiteContent();

  return (
    <>
      <Header projectsVisible={content.projectsVisible} />
      <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          <Hero hero={content.hero} />
          {content.projectsVisible && <ProjectsSection projects={content.projects} />}
          <AboutSection about={content.about} />
          <ServicesSection services={content.services} />
        </main>
      </div>
    </>
  );
}
