import { ProjectCard } from '@/components/project-card'
import { SectionHeading } from '@/components/section-heading'
import { projects, services } from '@/lib/portfolio-data'

export function SkillsSection() {
  const webProjects = projects.filter((project) => project.category === 'Web Development')

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 md:py-20">
      <SectionHeading eyebrow="Skills" title="Three skills that work together." titleId="skills-title" />

      <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
        {services.map((service) => (
          <li key={service.title} className="flex flex-col gap-4 rounded-2xl border border-border p-5 sm:p-6">
            <h3 className="text-xl font-bold">{service.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{service.description}</p>
            <ul aria-label={`${service.title} tools`} className="mt-auto flex flex-wrap gap-2 pt-2">
              {service.tools.map((tool) => (
                <li key={tool} className="rounded-full bg-foreground/5 px-3 py-1 text-sm font-bold">
                  {tool}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* <div className="mt-16 md:mt-20">
        <h3 className="text-xl font-bold">Featured web build</h3>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6">
          {webProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </div> */}
    </section>
  )
}
