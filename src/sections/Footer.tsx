import { ShoppingBag } from "lucide-react"
import { JOIN_EMAIL } from "@/data/programs"
import { STORE_URL } from "@/data/products"

const linkGroups: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "About",
    links: [
      { href: "/#mission", label: "Our Story" },
      { href: "/#education-partners", label: "Partners" },
      { href: "/#our-opticians", label: "Our Opticians" },
    ],
  },
  {
    heading: "Get Started",
    links: [
      { href: "/#certification", label: "Get Certified" },
      { href: "/#resources", label: "Resources" },
      { href: "/#news", label: "News & Calendar" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    heading: "Support Us",
    links: [
      { href: "/#state-associations", label: "For Associations" },
      { href: "/#sponsors", label: "Our Sponsors" },
      { href: "/#sponsorship", label: "Sponsorship & Donations" },
      { href: "/#shop", label: "Shop" },
    ],
  },
]

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .78 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .78 23.2 0 22.22 0z" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.965h-1.513c-1.491 0-1.956.931-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  )
}

const socialLinks = [
  { href: "https://www.instagram.com/elevateopticians/", label: "Instagram", icon: InstagramIcon },
  { href: "https://www.facebook.com/groups/1562739018915548/", label: "Facebook", icon: FacebookIcon },
  { href: "https://www.linkedin.com/in/elevate-opticians-428b84426/", label: "LinkedIn", icon: LinkedinIcon },
  { href: STORE_URL, label: "Shop", icon: ShoppingBag },
]

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <a href="/#top" className="flex items-center gap-3">
              <img src="/seal.png" alt="" className="h-10 w-10 rounded-full" />
              <span className="font-display text-base font-bold text-white">
                Elevate Opticians
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              A volunteer-led mentorship community helping opticians across the
              country earn their certification — so no one studies alone.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>

          <nav className="grid gap-10 sm:grid-cols-3">
            {linkGroups.map((group) => (
              <div key={group.heading}>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                  {group.heading}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className="text-sm text-white/65 transition-colors hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Elevate Opticians · Founded 2020</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${JOIN_EMAIL}`}
              className="transition-colors hover:text-white"
            >
              {JOIN_EMAIL}
            </a>
            <a href="/#legal" className="transition-colors hover:text-white">
              Legal &amp; Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
