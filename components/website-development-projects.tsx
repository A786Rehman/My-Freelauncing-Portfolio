import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'

type WebsiteProject = {
  title: string
  description: string
  url: string
  image: string
  tools?: string[]
}

const websiteProjects: WebsiteProject[] = [
  {
    title: 'Adnan Portfolio',
    description:
      'A dark-themed developer portfolio with a hero introduction, skills, projects, and a contact section.',
    url: 'https://adnan-portfolio-eta.vercel.app',
    image: '/projects/websites/adnan-portfolio-eta.png',
  },
  {
    title: 'Company Verification Tool',
    description:
      'A search tool that checks whether a company appears on the AKBL approved company list.',
    url: 'https://company-name-checker.vercel.app',
    image: '/projects/websites/company-name-checker.png',
  },
  {
    title: 'Rameez Portfolio',
    description:
      'A web and app developer portfolio with services, skills, and project sections.',
    url: 'https://rameez-portfolio-six.vercel.app',
    image: '/projects/websites/rameez-portfolio-six.png',
    tools: ['Next.js', 'MERN Stack'],
  },
  {
    title: 'Finance Website',
    description:
      'An investment landing page with service highlights and clear calls to action to start investing.',
    url: 'https://f-inance-website.vercel.app',
    image: '/projects/websites/f-inance-website.png',
  },
  {
    title: 'Aitbaar Traders Agency',
    description:
      'A trading agency website with a payment and delivery safety process, customer reviews, and an order guarantee card.',
    url: 'https://aitbaar-traders-agency-3myh.vercel.app',
    image: '/projects/websites/aitbaar-traders-agency-3myh.png',
  },
  {
    title: 'Ebooks Portfolio',
    description:
      'A portfolio for an ebook designer and editor, covering chapters, services, and contact.',
    url: 'https://ebooks-portfolio-wifz.vercel.app',
    image: '/projects/websites/ebooks-portfolio-wifz.png',
    tools: ['Canva', 'Microsoft Word'],
  },
  {
    title: 'MERN Portfolio',
    description:
      'A full-stack developer portfolio styled as a code editor, with sections for projects, videos, and experience.',
    url: 'https://mern-portfolio-sigma-six.vercel.app',
    image: '/projects/websites/mern-portfolio-sigma-six.png',
    tools: ['MERN Stack'],
  },
  {
    title: 'Abdul Rehman Next Dev',
    description:
      'A Next.js portfolio with a hero introduction, services, skills, and projects.',
    url: 'https://abdul-rehman-next-dev.vercel.app',
    image: '/projects/websites/abdul-rehman-next-dev.png',
    tools: ['Next.js', 'MERN Stack'],
  },
]

export function WebsiteDevelopmentProjects() {
  return (
    <section
      id="website-development-projects"
      aria-labelledby="website-development-projects-title"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 md:py-20"
    >
      <SectionHeading
        eyebrow="Website Development"
        title="Websites I have built and shipped."
        titleId="website-development-projects-title"
      />
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Responsive, fast sites built with React, Next.js, and Tailwind CSS, designed to match each client&apos;s brand.
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {websiteProjects.map((project) => (
          <li key={project.url} className="flex flex-col overflow-hidden rounded-2xl border border-border">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
              <Image
                src={project.image}
                alt={`Screenshot of the ${project.title} homepage`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{project.description}</p>
              {project.tools ? (
                <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <li key={tool} className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-bold">
                      {tool}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-auto pt-4">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live site (opens in a new tab)`}
                  className="inline-flex rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground"
                >
                  Visit site
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
