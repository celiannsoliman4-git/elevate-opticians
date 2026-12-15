import {
  ChevronRight,
  Heart,
  BookOpen,
  CalendarDays,
  Map,
  Handshake,
} from "lucide-react"

// A compact row of signposts directly under the hero, so the whole site is
// reachable without scrolling or opening a menu.
const quickLinks = [
  { label: "Our Story", href: "/#mission", icon: Heart },
  { label: "Study Resources", href: "/#resources", icon: BookOpen },
  { label: "Events", href: "/calendar", icon: CalendarDays },
  { label: "State Associations", href: "/#state-associations", icon: Map },
  { label: "Support Us", href: "/#sponsorship", icon: Handshake },
]

function QuickLinks() {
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

type Tile = {
  eyebrow: string
  title: string
  body: string
  links: { label: string; href: string }[]
  tone: "ink" | "gold" | "white"
  image?: string
  imageAlt?: string
  wide?: boolean
}

const tiles: Tile[] = [
  {
    eyebrow: "Get Certified",
    title: "Pass the ABO.\nWithout paying a cent.",
    body: "Weekly study sessions, practice exams, and ANSI drills — led by opticians who have already done it.",
    links: [
      { label: "Why certify", href: "/#certification" },
      { label: "Study resources", href: "/#resources" },
    ],
    tone: "gold",
    wide: true,
  },
  {
    eyebrow: "For State Associations",
    title: "Bring Elevate to your state",
    body: "We prepare aspiring licensed opticians at no cost, then point them toward the association that represents them.",
    links: [{ label: "See how it works", href: "/#state-associations" }],
    tone: "ink",
  },
  {
    eyebrow: "Our Opticians",
    title: "26 certified\nand counting",
    body: "Six years of graduates, in their own words.",
    links: [{ label: "Meet them", href: "/#our-opticians" }],
    tone: "white",
  },
  {
    eyebrow: "News & Events",
    title: "What's happening",
    body: "Study tracks, round tables, and announcements from the community.",
    links: [
      { label: "Read the latest", href: "/news" },
      { label: "See the calendar", href: "/calendar" },
    ],
    tone: "white",
    image: "/events/state-society-round-table.jpg",
    imageAlt: "State Society Round Table event flyer",
  },
  {
    eyebrow: "Support Us",
    title: "Keep it free",
    body: "We're a 501(c)(3). Sponsorships and donations cover the costs so opticians never have to.",
    links: [
      { label: "Ways to give", href: "/#sponsorship" },
      { label: "Donate", href: "/sponsorship" },
    ],
    tone: "ink",
  },
  {
    eyebrow: "Shop",
    title: "Wear the mission",
    body: "Every order supports free certification prep.",
    links: [{ label: "Visit the shop", href: "/shop" }],
    tone: "white",
    image: "/merch/hoodie.jpg",
    imageAlt: "Elevate Opticians hoodie",
    wide: true,
  },
]

const toneStyles: Record<Tile["tone"], string> = {
  ink: "bg-ink text-white",
  gold: "bg-gold/25 text-ink",
  white: "bg-secondary text-ink",
}

function TileCard({ tile }: { tile: Tile }) {
  const isDark = tile.tone === "ink"

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl ${toneStyles[tile.tone]} ${
        tile.wide ? "sm:col-span-2" : ""
      }`}
    >
      {/* Without an image the text centres in the stretched row height, so a
          tile paired with a taller one doesn't leave a dead band at the base. */}
      <div
        className={`px-8 pb-8 pt-12 sm:px-10 sm:pt-14 ${
          tile.image ? "" : "my-auto"
        }`}
      >
        <p
          className={`text-xs font-medium uppercase tracking-[0.28em] ${
            isDark ? "text-gold" : "text-ink/55"
          }`}
        >
          {tile.eyebrow}
        </p>

        <h2 className="mt-4 max-w-xl whitespace-pre-line font-display text-3xl font-bold leading-tight sm:text-4xl">
          {tile.title}
        </h2>

        <p
          className={`mt-4 max-w-md text-base leading-relaxed ${
            isDark ? "text-white/70" : "text-foreground/70"
          }`}
        >
          {tile.body}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          {tile.links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              className={`group inline-flex items-center gap-0.5 text-base font-medium transition-colors ${
                isDark
                  ? "text-gold hover:text-white"
                  : "text-accent hover:text-ink"
              }`}
            >
              {l.label}
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </div>

      {tile.image && (
        <div className="mt-auto flex justify-center overflow-hidden px-8 pb-10 sm:px-10">
          <img
            src={tile.image}
            alt={tile.imageAlt || ""}
            className={`w-full rounded-xl object-cover ${
              tile.wide ? "max-h-80" : "max-h-64"
            }`}
          />
        </div>
      )}
    </article>
  )
}

export function HomeTiles() {
  return (
    <section className="bg-white">
      <QuickLinks />
      <div className="mx-auto grid max-w-6xl gap-3 px-3 py-3 sm:grid-cols-2 sm:gap-4 sm:px-4 sm:py-4">
        {tiles.map((t) => (
          <TileCard key={t.eyebrow} tile={t} />
        ))}
      </div>
    </section>
  )
}
