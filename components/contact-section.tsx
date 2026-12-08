import { profile } from '@/lib/portfolio-data'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 md:py-20">
      <div className="flex flex-col gap-8 rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8 md:flex-row md:items-center md:justify-between md:p-14">
        <div className="max-w-xl">
          <p className="text-sm font-bold tracking-widest uppercase">Contact : +92 3122050069</p>
          <h2 id="contact-title" className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl md:text-4xl">
            {"Let's make something people stop to watch."}
          </h2>
          <p className="mt-4 text-lg leading-relaxed">
            Open to remote frontend, graphic design and AI video work.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-6 py-3 text-center font-bold break-words text-accent-foreground transition-opacity hover:opacity-90"
          >
            {profile.email}
          </a>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:no-underline"
                >
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
