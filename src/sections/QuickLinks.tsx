import { Heart, BookOpen, CalendarDays, Map, Handshake } from "lucide-react"

// A compact row of signposts directly under the hero, so the main
// destinations are reachable without scrolling or opening a menu.
const quickLinks = [
  { label: "Our Story", href: "/#mission", icon: Heart },
  { label: "Study Resources", href: "/#resources", icon: BookOpen },
  { label: "Events", href: "/calendar", icon: CalendarDays },
  { label: "State Associations", href: "/#state-associations", icon: Map },
  { label: "Support Us", href: "/#sponsorship", icon: Handshake },
]

export function QuickLinks() {
  return (
    <div className="border-b border-ink/10 bg-secondary">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {quickLinks.map((l) => {
          const Icon = l.icon
          return (
            <li key={l.href} className="border-r border-ink/10 last:border-r-0">
              <a
                href={l.href}
                className="group flex h-full flex-col items-center justify-center gap-2.5 px-4 py-7 text-center transition-colors hover:bg-gold/20"
              >
                <Icon
                  className="size-6 text-bronze transition-transform group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink/75">
                  {l.label}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
