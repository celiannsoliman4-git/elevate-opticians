import { Hero } from "@/sections/Hero"
import { QuickLinks } from "@/sections/QuickLinks"
import { Mission } from "@/sections/Mission"
import { Founder } from "@/sections/Founder"
import { Sponsor } from "@/sections/Sponsor"
import { EducationPartners } from "@/sections/EducationPartners"
import { PartnerLogos } from "@/sections/PartnerLogos"
import { EducationResources } from "@/pages/EducationResources"
import { NewsAndCalendar } from "@/pages/News"
import { Shop } from "@/pages/Shop"
import { Sponsorship } from "@/pages/Sponsorship"
import { WhyABOMatters } from "@/sections/WhyABOMatters"
import { WhoItsFor } from "@/sections/WhoItsFor"
import { StateAssociations } from "@/sections/StateAssociations"
import { Testimonials } from "@/sections/Testimonials"
import { Graduates } from "@/sections/Graduates"
import { FAQ } from "@/sections/FAQ"
import { Join } from "@/sections/Join"
import { Legal } from "@/sections/Legal"

export function Home() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <Mission />
      <Founder />
      <Sponsor />
      <EducationPartners />
      <PartnerLogos />
      <EducationResources />
      <NewsAndCalendar />
      <WhyABOMatters />
      <WhoItsFor />
      <StateAssociations />
      <Sponsorship />
      <Shop />
      <Graduates />
      <Testimonials />
      <FAQ />
      <Join />
      <Legal />
    </>
  )
}
