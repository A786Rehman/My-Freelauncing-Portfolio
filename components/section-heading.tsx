type SectionHeadingProps = {
  eyebrow: string
  title: string
  titleId: string
}

export function SectionHeading({ eyebrow, title, titleId }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-bold tracking-widest text-primary uppercase">{eyebrow}</p>
      <h2 id={titleId} className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl md:text-4xl">
        {title}
      </h2>
    </div>
  )
}
