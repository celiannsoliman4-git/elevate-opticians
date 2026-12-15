export type Tier = {
  name: string
  // price/cadence are kept for reference only — they are intentionally NOT
  // shown on the site. Sponsors are asked to contact us for pricing.
  price?: string
  cadence?: string
  summary: string
  benefits: string[]
  featured?: boolean
}

// Highest tier first. `featured` gives the card the highlighted treatment.
export const tiers: Tier[] = [
  {
    name: "Platinum Partner",
    price: "$5,000",
    cadence: "per year",
    summary:
      "Our premier partnership level, built for organizations that want maximum visibility and a leadership role in our educational programming.",
    benefits: [
      "Dedicated educational session or co-host slot",
      "Top-tier logo placement across digital, web, and event signage",
      "Two dedicated member spotlights per year",
      "Four all-access passes to Elevate Opticians events",
      "Featured premier profile in the partner directory",
      "Official Platinum Partner digital badge",
      "Non-exclusive alignment",
    ],
    featured: true,
  },
  {
    name: "Gold Partner",
    price: "$2,500",
    cadence: "per year",
    summary:
      "Strong visibility across our programming and communications, with co-sponsor recognition at educational events.",
    benefits: [
      "Group mention and co-sponsor recognition",
      "Secondary web and event logo placement",
      "One shared newsletter mention",
      "Two event passes",
      "Standard partner directory listing",
      "Non-exclusive alignment",
    ],
  },
  {
    name: "Silver Partner",
    price: "$1,000",
    cadence: "per year",
    summary:
      "An accessible entry point for organizations that want to support opticianry education and stay visible to our community.",
    benefits: [
      "Partner directory listing",
      "One event pass",
      "Non-exclusive alignment",
    ],
  },
]

// Individual-giving program. Levels exist (Gold / Silver / Bronze) but the
// amounts are intentionally not published — sponsors are asked to get in touch.
export const sponsorAnOptician = {
  title: "Sponsor Elevate Opticians",
  summary:
    "Sponsor Elevate Opticians and help elevate the profession. Your support keeps our study sessions free, funds American Board of Opticianry (ABO) exam preparation, and sustains the mentorship that helps opticians everywhere earn their credentials and build lasting careers.",
  points: [
    "Support an optician on their way to becoming ABO certified",
    "Back a volunteer-led community that mentors and educates at no cost",
    "Several giving levels are available, including Gold, Silver, and Bronze",
  ],
}

// Organizations we work with. Logos live in public/partners/.
// Heading is deliberately "Partners & Supporters" rather than "Sponsors" —
// change `partnersHeading` if a formal sponsorship is in place.
export const partnersHeading = "Organizations we work with"

// PAID sponsors — kept entirely separate from `partnerLogos` below, which are
// volunteer and pro-bono supporters. Never merge the two lists.
//
// Scaling: mark one `featured: true` for the large lead treatment; every other
// entry renders as an equal logo panel in the row beneath. Only `name`, `logo`
// and `url` are needed for a plain panel.
export type Sponsor = {
  name: string
  logo: string
  url?: string
  tagline?: string
  blurb?: string
  highlights?: string[]
  featured?: boolean
}

export const sponsorsHeading = "Sponsors who make this possible"

export const sponsors: Sponsor[] = [
  {
    name: "K-Mars Optical",
    logo: "/partners/k-mars-optical.png",
    tagline: "Your Lab Partner",
    blurb:
      "K-Mars Optical has been an advanced optical laboratory, stock lens developer, and wholesaler since 1995. Their sponsorship helps keep certification prep free for every optician who needs it.",
    // Capability facts only. Specific discounts, rebate amounts, and package
    // pricing are deliberately left off the site: they change often, and a
    // 501(c)(3) acknowledging a sponsor is treated differently from one running
    // priced advertising. Anyone interested is sent to K-Mars directly.
    highlights: [
      "Optical laboratory, stock lens developer, and wholesaler since 1995",
      "Partner lab for VSP, IOT, Seiko, Hoya, and Shamir",
      "Averages about 2.5 business days on complete jobs with AR coating",
    ],
    url: "https://kmarsoptical.com",
    featured: true,
  },
]

// `role` is a short category label shown under the logo. Leave it off for any
// organization whose brand guidelines don't allow an accompanying description.
export const partnerLogos: {
  name: string
  logo: string
  url?: string
  role?: string
}[] = [
  {
    name: "UUniversity",
    logo: "/partners/uuniversity.png",
    url: "https://www.uuniversity.com/",
    role: "Education",
  },
  {
    name: "ASB Opticianry Education Services",
    logo: "/partners/asb.png",
    url: "https://www.asbopticianry.com/",
    role: "Education",
  },
  {
    name: "D&D Management Services",
    logo: "/partners/dd-management.png",
    role: "Association Management",
  },
  {
    name: "Buhay Photography",
    logo: "/partners/buhay-photography.png",
    url: "https://www.buhayphotography.com/",
    role: "Photography",
  },
  {
    // Cooley's brand guidelines call for the mark to appear unmodified and
    // without an accompanying description, so no `role` here.
    name: "Cooley LLP",
    logo: "/partners/cooley.png",
    url: "https://www.cooley.com/",
  },
]

// State associations we work alongside. Add new states here as they come on.
export const statesServed: {
  state: string
  org: string
  url?: string
  logo?: string
}[] = [
  {
    state: "California",
    org: "Golden State Opticians",
    url: "https://www.goldenstateopticians.org/",
    logo: "/partners/golden-state-opticians.png",
  },
]

export const donations = {
  title: "Make a donation",
  summary:
    "Give once, or set up a recurring gift — whatever amount works for you. Elevate Opticians is volunteer-led, so what you give goes straight into the work of getting opticians certified and keeping this community open to everyone.",
  // Standard wording — deductibility depends on the donor's circumstances,
  // so this says "may be" rather than promising a deduction.
  taxNote:
    "Elevate Opticians is a registered 501(c)(3) nonprofit organization. Donations may be tax-deductible to the extent allowed by law.",
  url: "https://www.zeffy.com/en-US/donation-form/elevate-opticians-education-donations",
}

export const valueProps: { title: string; description: string }[] = [
  {
    title: "Industry-Wide Authority & Goodwill",
    description:
      "Champion the elevation of opticianry education, professional credentialing, and workforce development.",
  },
  {
    title: "Targeted Audience Access",
    description:
      "Put your brand in front of dedicated eyecare professionals and practice leaders actively seeking modern optical solutions.",
  },
  {
    title: "Multichannel Brand Presence",
    description:
      "Consistent placement across Elevate Opticians' web assets, event programming, and community communications.",
  },
]

export const activationSteps: string[] = [
  "Reach out to the Elevate Opticians partnerships team for a tailored proposal and investment details.",
  "Provide high-resolution vector logo files and brand usage guidelines.",
  "Schedule your educational webcast and member spotlight dates.",
]

export const becomeASponsor = {
  title: "Become a sponsor",
  body: "As a sponsor of Elevate Opticians, you have the opportunity to make a real difference in the lives of the opticians we serve. Your support helps us expand our programs, reach more professionals working toward certification, and strengthen the profession for everyone who comes next. Contact us today to learn more about becoming a sponsor.",
}

export const neutralityNote =
  "Elevate Opticians is committed to maintaining an open, inclusive educational platform. Every sponsorship is structured as a non-exclusive partnership, welcoming leading brands across the entire optical spectrum."
