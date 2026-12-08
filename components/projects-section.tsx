import { ProjectCard } from '@/components/project-card'
import { SectionHeading } from '@/components/section-heading'
import { type ProjectCategory, projects } from '@/lib/portfolio-data'

type ProjectsSectionProps = {
  id: string
  category: ProjectCategory
  eyebrow: string
  title: string
}

export function ProjectsSection({ id, category, eyebrow, title }: ProjectsSectionProps) {
  const titleId = `${id}-title`
  const categoryProjects = projects.filter((project) => project.category === category)

  return (
    <section id={id} aria-labelledby={titleId} className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 md:py-20">
      <SectionHeading eyebrow={eyebrow} title={title} titleId={titleId} />

      <ul className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
        {categoryProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  )
}
