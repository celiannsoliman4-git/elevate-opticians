import { partnerLogos, partnersHeading } from "@/data/sponsorship"

export function PartnerLogos() {
  if (partnerLogos.length === 0) return null

  return (
    <section className="bg-white pb-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="border-t border-ink/10 pt-16">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-ink/60">
            Supporters
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">
            {partnersHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/70">
            Educators, professionals, and organizations who give their time and
            resources so that preparing for certification stays free.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnerLogos.map((p) => {
              const inner = (
                <>
                  {/* Fixed box so logos of very different proportions carry
                      equal visual weight across the grid. */}
                  <div className="flex h-16 w-full items-center justify-center">
                    <img
                      src={p.logo}
                      alt={p.name}
                      // Full opacity, unmodified: several of these are
                      // trademarked marks whose guidelines require it.
                      className="max-h-14 w-auto max-w-[160px] object-contain"
                    />
                  </div>
                  <p className="mt-6 font-display text-sm font-semibold leading-snug text-ink">
                    {p.name}
                  </p>
                  {p.role && (
                    <p className="mt-1.5 text-xs uppercase tracking-wide text-ink/45">
                      {p.role}
                    </p>
                  )}
                </>
              )

              const base =
                "flex h-full flex-col items-center rounded-lg border border-ink/10 bg-white px-6 py-8 text-center"

              return p.url ? (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${base} transition-colors hover:border-bronze/50`}
                >
                  {inner}
                </a>
              ) : (
                <div key={p.name} className={base}>
                  {inner}
                </div>
              )
            })}
          </div>

          <p className="mt-10 text-sm text-foreground/60">
            Interested in supporting this work?{" "}
            <a
              href="/#sponsorship"
              className="font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
            >
              See how to get involved
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
