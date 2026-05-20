import { Navigation } from '@/components/navigation'
import { ParticlesBackground } from '@/components/particles-background'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import { QRCodeSection } from '@/components/qr-code-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="relative min-h-screen hud-overlay">
      <ParticlesBackground />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <QRCodeSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
