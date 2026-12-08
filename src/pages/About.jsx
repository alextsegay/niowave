import { useEffect } from 'react'
import AboutHero from '../components/about/AboutHero.jsx'
import WhoWeAre from '../components/about/WhoWeAre.jsx'
import Philosophy from '../components/about/Philosophy.jsx'
import Capabilities from '../components/about/Capabilities.jsx'
import HowWeThink from '../components/about/HowWeThink.jsx'
import ContactCta from '../components/sections/ContactCta.jsx'

export default function About() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="about">
      <AboutHero />
      <WhoWeAre />
      <Philosophy />
      <Capabilities />
      <HowWeThink />
      <ContactCta />
    </div>
  )
}
