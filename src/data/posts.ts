export type Post = {
  title: string
  date: string // ISO format, e.g. "2026-10-07"
  category?: string // e.g. "Announcement", "Sponsor Spotlight", "Community"
  body: string // use \n\n between paragraphs
  image?: string // e.g. "/news/photo.jpg" — put files in public/news/
  imageAlt?: string
  link?: string // optional "read more" destination
  linkLabel?: string
}

// Newest posts go at the FRONT of this array.
export const posts: Post[] = [
  {
    title: "The Elevate Opticians Study Hub is coming",
    date: "2026-12-14",
    category: "Announcement",
    body: "We're building a Study Hub — a dedicated place to prepare for the American Board of Opticianry exam, built around the way our study sessions already work.\n\nIt's in testing right now with a small group. We want it solid before we hand it to everyone, so we're taking the time to get it right.\n\nA launch date is still to be announced. Like everything else we do, it will be free for opticians. Join our list and you'll hear about it the day it opens.",
  },
]
