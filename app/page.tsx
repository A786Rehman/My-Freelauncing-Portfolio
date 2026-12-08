import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { ProjectsSection } from '@/components/projects-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkillsSection } from '@/components/skills-section'
import { WebsiteDevelopmentProjects } from '@/components/website-development-projects'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WebsiteDevelopmentProjects />
        <ProjectsSection
          id="graphic-design"
          category="Graphic Design"
          eyebrow="Graphic Design"
          title="Posters, flyers and banners that stop the scroll."
        />
        <ProjectsSection
          id="video-editing"
          category="Video Editing"
          eyebrow="Video Editing"
          title="AI videos and YouTube edits, cut in CapCut."
        />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
