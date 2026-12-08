import { SectionHeading } from '@/components/section-heading'
import { profile } from '@/lib/portfolio-data'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 md:py-20">
      <SectionHeading eyebrow="About" title="Code, design and video, under one roof." titleId="about-title" />
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{profile.intro}</p>
    </section>
  )
}
