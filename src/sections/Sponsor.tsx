import { ArrowUpRight, Check } from "lucide-react"
import { featuredSponsor } from "@/data/sponsorship"

// A paid sponsor, deliberately kept apart from the volunteer supporters so the
// two kinds of support are never presented as the same thing.
export function Sponsor() {
  if (!featuredSponsor) return null
  const s = featuredSponsor

  return (
    <section className="bg-ink py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* White panel: the mark is blue, so it needs a light ground */}
          <div className="flex items-center justify-center rounded-2xl bg-white p-10 sm:p-12">
            <img
              src={s.logo}
              alt={s.name}
              className="max-h-40 w-auto max-w-full object-contain"
            />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
              Proud Sponsor
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
              {s.name}
            </h2>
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
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
