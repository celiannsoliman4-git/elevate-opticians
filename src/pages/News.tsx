import { ExternalLink, Newspaper } from "lucide-react"
import { posts, type Post } from "@/data/posts"
import { JOIN_EMAIL } from "@/data/programs"
import { EventCalendar } from "@/pages/EventCalendar"

// Parse as a local date — new Date("2026-10-07") is treated as UTC and
// renders a day earlier in US timezones.
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

function Meta({
  post,
  dark = false,
}: {
  post: Post
  dark?: boolean
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {post.category && (
        <span
          className={`rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] ${
            dark ? "bg-gold text-ink" : "bg-bronze/15 text-bronze"
          }`}
        >
          {post.category}
        </span>
      )}
      <time
        className={`text-xs font-medium uppercase tracking-[0.14em] ${
          dark ? "text-white/55" : "text-ink/45"
        }`}
      >
        {formatDate(post.date)}
      </time>
    </div>
  )
}

function ReadMore({ post, dark = false }: { post: Post; dark?: boolean }) {
  if (!post.link) return null
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
        dark ? "text-gold hover:text-white" : "text-accent hover:text-ink"
      }`}
    >
      {post.linkLabel || "Read more"}
      <ExternalLink className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

function FeaturedPost({ post }: { post: Post }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-ink text-white">
      <div className="grid lg:grid-cols-2">
        <div className="px-8 py-12 sm:px-12 sm:py-14">
          <Meta post={post} dark />
          <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {post.title}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-white/70">
            {post.body.split("\n\n").map((para, j) => (
              <p key={j}>{para}</p>
            ))}
          </div>
          <ReadMore post={post} dark />
        </div>

        {post.image ? (
          <div className="min-h-64 bg-white/5">
            <img
              src={post.image}
              alt={post.imageAlt || post.title}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none"
              }}
            />
          </div>
        ) : (
          // No image: a gold wash keeps the tile from reading as a dead half.
          <div
            className="hidden items-center justify-center lg:flex"
            style={{
              background:
                "radial-gradient(70% 70% at 60% 40%, rgba(233,182,102,0.22) 0%, transparent 70%)",
            }}
            aria-hidden
          >
            <img
              src="/seal.png"
              alt=""
              className="w-48 opacity-25 drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
            />
          </div>
        )}
      </div>
    </article>
  )
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-colors hover:border-bronze/40">
      {post.image && (
        <img
          src={post.image}
          alt={post.imageAlt || post.title}
          className="h-48 w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none"
          }}
        />
      )}
      <div className="flex flex-1 flex-col p-8">
        <Meta post={post} />
        <h2 className="mt-4 font-display text-xl font-bold leading-tight text-ink">
          {post.title}
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/70">
          {post.body.split("\n\n").map((para, j) => (
            <p key={j}>{para}</p>
          ))}
        </div>
        <div className="mt-auto">
          <ReadMore post={post} />
        </div>
      </div>
    </article>
  )
}

export function News() {
  return (
    <section id="news" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-ink/60">
          What's New
        </p>
        <h1 className="mt-6 font-display text-3xl font-bold text-ink sm:text-4xl">
          News &amp; announcements
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/70">
          Updates from the community — milestones, sponsor spotlights, and news
          worth sharing with opticians everywhere.
        </p>

        {posts.length === 0 ? (
          <div className="mt-12 rounded-lg border border-dashed border-ink/25 bg-gold/10 p-10 text-center">
            <Newspaper
              className="mx-auto size-8 text-ink/30"
              strokeWidth={1.5}
            />
            <p className="mt-4 font-display text-lg font-bold text-ink">
              First post coming soon
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-foreground/60">
              We're just getting started here. Check back shortly, or{" "}
              <a
                href="/#join"
                className="text-ink underline underline-offset-4 hover:text-accent"
              >
                join our list
              </a>{" "}
              to hear from us directly.
            </p>
          </div>
        ) : (
          <div className="mt-14 space-y-6">
            {/* Lead story gets the full-width treatment; the rest tile below. */}
            <FeaturedPost post={posts[0]} />
            {posts.length > 1 && (
              <div className="grid gap-6 sm:grid-cols-2">
                {posts.slice(1).map((post, i) => (
                  <PostCard key={`${post.date}-${i}`} post={post} />
                ))}
              </div>
            )}
          </div>
        )}

        <p className="mt-16 border-t border-ink/10 pt-8 text-sm text-foreground/60">
          Have something worth announcing? Email us at{" "}
          <span className="font-medium text-ink">{JOIN_EMAIL}</span>.
        </p>
      </div>
    </section>
  )
}

// Combined "News & Calendar" page: announcements first, then the calendar.
export function NewsAndCalendar() {
  return (
    <>
      <News />
      <EventCalendar />
    </>
  )
}
