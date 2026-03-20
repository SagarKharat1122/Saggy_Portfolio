'use client'
import Cursor               from '@/components/ui/Cursor'
import Particles            from '@/components/ui/Particles'
import Navbar               from '@/components/ui/Navbar'
import HeroSection          from '@/components/sections/HeroSection'
import AboutSection         from '@/components/sections/AboutSection'
import StatsSection         from '@/components/sections/StatsSection'
import SkillsSection        from '@/components/sections/SkillsSection'
import ProjectsSection      from '@/components/sections/ProjectsSection'
import GitHubSection        from '@/components/sections/GitHubSection'
import ExperienceSection    from '@/components/sections/ExperienceSection'
import TimelineSection      from '@/components/sections/TimelineSection'
import AchievementsSection  from '@/components/sections/AchievementsSection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ContactSection       from '@/components/sections/ContactSection'
import ChatBot              from '@/components/ui/ChatBot'
import Footer               from '@/components/ui/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020408]">
      <Cursor />
      <Particles />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <SkillsSection />
      <ProjectsSection />
      <GitHubSection />
      <ExperienceSection />
      <TimelineSection />
      <AchievementsSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
      <ChatBot />
    </main>
  )
}
