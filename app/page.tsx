import { Navbar }           from '@/components/layout/Navbar'
import { Footer }           from '@/components/layout/Footer'
import { HeroSection }      from '@/components/sections/HeroSection'
import { ProblemSection }   from '@/components/sections/ProblemSection'
import { HowItWorksSection } from '@/components/sections/HowItWorksSection'
import { RadarSection }     from '@/components/sections/RadarSection'
import { CycleSection }     from '@/components/sections/CycleSection'
import { OriginSection }    from '@/components/sections/OriginSection'
import { TrustSection }     from '@/components/sections/TrustSection'
import { AudienceSection }  from '@/components/sections/AudienceSection'
import { FaqSection }       from '@/components/sections/FaqSection'
import { WaitlistSection }  from '@/components/sections/WaitlistSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="conteudo-principal">
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <RadarSection />
        <CycleSection />
        <OriginSection />
        <TrustSection />
        <AudienceSection />
        <FaqSection />
        <WaitlistSection />
      </main>
      <Footer />
    </>
  )
}
