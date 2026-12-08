import { MobileNav } from '@/components/mobile-nav'
import { navLinks, profile } from '@/lib/portfolio-data'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#top" className="rounded-md text-lg font-bold tracking-tight">
          {profile.name}
        </a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-bold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-md text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav links={navLinks} />
      </div>
    </header>
  )
}
