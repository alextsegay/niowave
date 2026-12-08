import Hero from '../components/sections/Hero.jsx'
import AgencyIntro from '../components/sections/AgencyIntro.jsx'
import ServicesOverview from '../components/sections/ServicesOverview.jsx'
import FeaturedWork from '../components/sections/FeaturedWork.jsx'
import WhyNiowave from '../components/sections/WhyNiowave.jsx'
import Process from '../components/sections/Process.jsx'
import ContactCta from '../components/sections/ContactCta.jsx'

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <AgencyIntro />
      <ServicesOverview />
      <FeaturedWork />
      <WhyNiowave />
      <Process />
      <ContactCta />
    </div>
  )
}
