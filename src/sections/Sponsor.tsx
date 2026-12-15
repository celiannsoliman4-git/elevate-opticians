import { ArrowUpRight, Check } from "lucide-react"
import { JOIN_EMAIL } from "@/data/programs"
import { sponsors, sponsorsHeading, type Sponsor } from "@/data/sponsorship"

function FeaturedSponsor({ s }: { s: Sponsor }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      {/* White panel: these marks are built for light grounds */}
      <div className="flex items-center justify-center rounded-2xl bg-white p-10 sm:p-12">
        <img
          src={s.logo}
          alt={s.name}
          className="max-h-40 w-auto max-w-full object-contain"
        />
      </div>

      <div>
        <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          {s.name}
        </h3>
        {s.tagline && (
          <p className="mt-2 font-display text-lg italic text-gold/80">
            {s.tagline}
          </p>
        )}
        {s.blurb && (
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            {s.blurb}
          </p>
        )}
        {s.highlights && s.highlights.length > 0 && (
          <ul className="mt-7 space-y-3 border-t border-white/15 pt-7">
            {s.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-base text-white/70">
                <Check
                  className="mt-1 size-4 shrink-0 text-gold"
                  strokeWidth={2.5}
                />
                {h}
              </li>
            ))}
          </ul>
        )}
        {s.url && (
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
          >
            Visit {s.name}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
    </div>
  )
}

function SponsorPanel({ s }: { s: Sponsor }) {
  const inner = (
    <>
      <div className="flex h-20 items-center justify-center">
        <img
          src={s.logo}
          alt={s.name}
          className="max-h-16 w-auto max-w-[180px] object-contain"
        />
      </div>
      <p className="mt-4 text-center font-display text-sm font-semibold text-ink">
        {s.name}
      </p>
    </>
  )

  const base = "flex h-full flex-col justify-center rounded-xl bg-white px-6 py-7"

  return s.url ? (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} transition-transform hover:-translate-y-0.5`}
    >
      {inner}
    </a>
  ) : (
    <div className={base}>{inner}</div>
  )
}

export function Sponsor() {
  if (sponsors.length === 0) return null

  const featured = sponsors.filter((s) => s.featured)
  const rest = sponsors.filter((s) => !s.featured)

  return (
    <section id="sponsors" className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
            Our Sponsors
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {sponsorsHeading}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Elevate Opticians is free to every optician, and sponsorship is what
            keeps it that way.
          </p>
        </div>

        {featured.map((s) => (
          <div key={s.name} className="mt-14">
            <FeaturedSponsor s={s} />
          </div>
        ))}

        {rest.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((s) => (
              <SponsorPanel key={s.name} s={s} />
            ))}
          </div>
        )}

        <p className="mt-14 border-t border-white/15 pt-8 text-base text-white/70">
          Interested in sponsoring Elevate Opticians?{" "}
          <span className="font-medium text-gold">{JOIN_EMAIL}</span>
        </p>
      </div>
    </section>
  )
}
