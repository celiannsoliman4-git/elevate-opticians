import { Map, HeartHandshake, GraduationCap, Users, ExternalLink } from "lucide-react"
import { JOIN_EMAIL } from "@/data/programs"
import { statesServed } from "@/data/sponsorship"

const pipeline = [
  {
    icon: HeartHandshake,
    step: "01",
    title: "No one studies alone",
    body: "Too many aspiring opticians in your state are preparing for certification by themselves, with no mentor and no one to ask. We give them a community, weekly sessions, and people who have already walked the path.",
  },
  {
    icon: GraduationCap,
    step: "02",
    title: "They prepare with people who've done it",
    body: "Six years of weekly study sessions, practice exams, and ANSI drills, free to every participant — led by certified opticians, educators, and industry professionals who volunteer their time.",
  },
  {
    icon: Users,
    step: "03",
    title: "We point them toward you",
    body: "Opticians who have just earned their certification tend to be deeply invested in the profession. We encourage every graduate to connect with the association representing their state — the people best placed to support whatever comes next.",
  },
]

export function StateAssociations() {
  return (
    <section id="state-associations" className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-gold">
            <Map className="size-5" strokeWidth={1.75} />
            <span className="text-xs font-medium uppercase tracking-[0.32em]">
              For State Associations
            </span>
          </div>
          <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Growing the profession in your state
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            Work with us to bring Elevate Opticians to your state. We help
            aspiring licensed opticians prepare for certification at no cost to
            them, and we encourage everyone who comes through our sessions to
            get involved with the association that represents them.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-3">
          {pipeline.map((p) => {
            const Icon = p.icon
            return (
              <div key={p.title}>
                <div className="flex items-center gap-3">
                  <Icon className="size-6 text-gold" strokeWidth={1.5} />
                  <span className="font-display text-sm font-bold text-white/25">
                    {p.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {p.body}
                </p>
              </div>
            )
          })}
        </div>

        {statesServed.length > 0 && (
          <div className="mt-14 border-t border-white/15 pt-10">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
              A Resource For
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {statesServed.map((s) => {
                const inner = (
                  <>
                    {s.logo && (
                      <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white p-2">
                        <img
                          src={s.logo}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block font-display text-xl font-bold text-white">
                        {s.state}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-sm text-white/65">
                        {s.org}
                        {s.url && <ExternalLink className="size-3.5 shrink-0" />}
                      </span>
                    </span>
                  </>
                )

                const base =
                  "flex items-center gap-4 rounded-lg border border-white/15 bg-white/[0.04] p-5"

                return (
                  <li key={s.state}>
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${base} transition-colors hover:border-gold/50`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={base}>{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <div className="mt-12 border-t border-white/15 pt-8">
          <p className="text-base leading-relaxed text-white/75">
            Everything we offer is free to opticians, and always will be. We're
            here to add to the work your association is already doing — if
            you'd like to explore what that could look like in your state, we'd
            welcome the conversation.{" "}
            <span className="font-medium text-gold">{JOIN_EMAIL}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
