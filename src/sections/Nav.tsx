import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ChevronDown,
  Award,
  Menu,
  X,
  Heart,
  Users2,
  GraduationCap,
  HelpCircle,
  BookOpen,
  Newspaper,
  Scale,
  Map,
  ShoppingBag,
  Handshake,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { STORE_URL } from "@/data/products"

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

function SocialLinks() {
  return (
    <div className="mt-3 flex items-center gap-3">
      {socialLinks.map((link) => {
        const Icon = link.icon
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="text-white/60 transition-colors hover:text-white"
          >
            <Icon className="h-4 w-4" />
          </a>
        )
      })}
    </div>
  )
}

type NavItem = { href: string; label: string; icon: LucideIcon }

// Desktop top bar: six top-level entries, some opening a short menu. Keeping
// the bar to six keeps it on one line down to ~1100px.
const navGroups: { label: string; href: string; items?: NavItem[] }[] = [
  {
    label: "About",
    href: "#mission",
    items: [
      { href: "#mission", label: "Our Story", icon: Heart },
      { href: "#education-partners", label: "Partners", icon: Users2 },
      { href: "#our-opticians", label: "Our Opticians", icon: GraduationCap },
    ],
  },
  {
    label: "Get Certified",
    href: "#certification",
    items: [
      { href: "#certification", label: "Why Certify", icon: GraduationCap },
      { href: "#resources", label: "Study Resources", icon: BookOpen },
    ],
  },
  { label: "News & Events", href: "#news" },
  { label: "For Associations", href: "#state-associations" },
  {
    label: "Support Us",
    href: "#sponsors",
    items: [
      { href: "#sponsors", label: "Our Sponsors", icon: Award },
      { href: "#sponsorship", label: "Sponsorship & Donations", icon: Handshake },
      { href: "#shop", label: "Shop", icon: ShoppingBag },
    ],
  },
  { label: "FAQ", href: "#faq" },
]

// Mobile drawer shows everything, flat.
const links: NavItem[] = [
  { href: "#mission", label: "Our Story", icon: Heart },
  { href: "#education-partners", label: "Partners", icon: Users2 },
  { href: "#resources", label: "Resources", icon: BookOpen },
  { href: "#news", label: "News & Calendar", icon: Newspaper },
  { href: "#certification", label: "Get Certified", icon: GraduationCap },
  { href: "#state-associations", label: "For Associations", icon: Map },
  { href: "#sponsors", label: "Our Sponsors", icon: Award },
  { href: "#sponsorship", label: "Sponsorship & Donations", icon: Handshake },
  { href: "#shop", label: "Shop", icon: ShoppingBag },
  { href: "#our-opticians", label: "Our Opticians", icon: GraduationCap },
  { href: "#faq", label: "FAQ", icon: HelpCircle },
  { href: "#legal", label: "Legal", icon: Scale },
]

function DesktopNav() {
  return (
    <nav className="hidden items-center gap-0.5 lg:flex">
      {navGroups.map((g) => (
        <div key={g.label} className="group relative">
          <a
            href={`/${g.href}`}
            className="flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            {g.label}
            {g.items && (
              <ChevronDown
                className="size-3.5 text-white/50 transition-transform duration-150 group-hover:rotate-180"
                strokeWidth={2}
              />
            )}
          </a>

          {g.items && (
            // pt-1 keeps the hover target continuous between the trigger and
            // the menu, so the menu doesn't close in the gap.
            <div className="invisible absolute left-0 top-full z-50 pt-1 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="w-56 rounded-lg border border-white/10 bg-ink py-2 shadow-2xl shadow-black/50">
                {g.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.href}>
                      <a
                        href={`/${item.href}`}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="size-4 shrink-0" strokeWidth={1.75} />
                        {item.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      ))}
    </nav>
  )
}

function NavLinks({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void
  collapsed?: boolean
}) {
  return (
    <ul className="space-y-0.5">
      {links.map((l) => {
        const Icon = l.icon
        const isPage = l.href.startsWith("/")
        const linkClass = collapsed
          ? "flex items-center justify-center rounded-md px-2 py-2.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          : "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        const inner = (
          <>
            <Icon className="size-4 shrink-0" strokeWidth={1.75} />
            {!collapsed && l.label}
          </>
        )
        return (
          <li key={l.href}>
            {isPage ? (
              <Link
                to={l.href}
                onClick={onNavigate}
                className={linkClass}
                title={collapsed ? l.label : undefined}
                aria-label={collapsed ? l.label : undefined}
              >
                {inner}
              </Link>
            ) : (
              <a
                href={`/${l.href}`}
                onClick={onNavigate}
                className={linkClass}
                title={collapsed ? l.label : undefined}
                aria-label={collapsed ? l.label : undefined}
              >
                {inner}
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <a
      href="/#top"
      className={collapsed ? "flex justify-center" : "flex items-center gap-2.5"}
      title={collapsed ? "Elevate Opticians" : undefined}
    >
      <img src="/seal.png" alt="Elevate Opticians seal" className="h-10 w-10 rounded-full" />
      {!collapsed && (
        <span className="whitespace-nowrap font-display text-base font-bold text-white">
          Elevate Opticians
        </span>
      )}
    </a>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink">
        {/* Utility strip: social + the free promise, kept out of the main bar */}
        <div className="hidden border-b border-white/10 lg:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 lg:px-10">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-white/45">
              100% Free · Open to Every Optician
            </p>
            <SocialLinks />
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5 lg:px-10">
          <Logo />
          <DesktopNav />
          <div className="hidden lg:block">
            <Button asChild className="bg-white text-ink hover:bg-gold">
              <a href="/#join">Join Free</a>
            </Button>
          </div>
          <button
            className="text-white lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[80%] flex-col bg-ink px-5 py-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <img src="/seal.png" alt="Elevate Opticians seal" className="h-9 w-9 rounded-full" />
                <span className="font-display text-base font-bold text-white">
                  Elevate Opticians
                </span>
              </span>
              <button
                className="text-white"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X className="size-6" />
              </button>
            </div>
            <SocialLinks />
            <nav className="mt-3 flex-1">
              <NavLinks onNavigate={() => setOpen(false)} />
            </nav>
            <Button asChild className="w-full bg-white text-ink hover:bg-white/90">
              <a href="/#join" onClick={() => setOpen(false)}>
                Join Free
              </a>
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
