import Image from 'next/image'
import { type Project, getProject, profile } from '@/lib/portfolio-data'

const landingPage = getProject('creator-landing')
const posterSeries = getProject('event-posters')
const aiVideo = getProject('ai-video')

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-12 sm:py-16 md:grid-cols-2 md:gap-12 md:py-24 lg:gap-16"
    >
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          {profile.availability}
        </p>
        <h1
          id="hero-title"
          className="mt-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Hi, I&apos;m {profile.name}.
        </h1>
        <p className="mt-4 text-lg font-bold text-primary sm:text-xl">{profile.role}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#graphic-design"
            className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            View my work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-border px-6 py-3 font-bold transition-colors hover:border-foreground"
          >
            Hire me
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 animate-in fade-in duration-1000 motion-reduce:animate-none sm:gap-4">
        <div className="flex flex-col gap-3 pt-8 sm:gap-4 sm:pt-12">
          <FeaturedImage project={posterSeries} className="aspect-[3/4]" />
          <FeaturedImage project={landingPage} className="aspect-video" />
        </div>
        <div className="flex flex-col gap-3 sm:gap-4">
          <FeaturedImage project={aiVideo} className="aspect-[4/5]" />
        </div>
      </div>
    </section>
  )
}

function FeaturedImage({ project, className }: { project: Project; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border ${className}`}>
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        priority
        sizes="(min-width: 768px) 25vw, 45vw"
        className="object-cover"
      />
    </div>
  )
}
