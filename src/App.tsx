import { useTheme } from './hooks/useTheme.ts'
import { SiteFooter } from './layouts/SiteFooter.tsx'
import { SiteHeader } from './layouts/SiteHeader.tsx'
import { CompetenciesSection } from './sections/CompetenciesSection.tsx'
import { ContactSection } from './sections/ContactSection.tsx'
import { EducationSection } from './sections/EducationSection.tsx'
import { ExperienceSection } from './sections/ExperienceSection.tsx'
import { FieldExperienceSection } from './sections/FieldExperienceSection.tsx'
import { Hero } from './sections/Hero.tsx'
import { Metrics } from './sections/Metrics.tsx'
import { ProfileSection } from './sections/ProfileSection.tsx'
import { ProjectsSection } from './sections/ProjectsSection.tsx'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <SiteHeader theme={theme} onThemeToggle={toggleTheme} />
      <main id="contenido">
        <Hero />
        <Metrics />
        <ProfileSection />
        <FieldExperienceSection />
        <ExperienceSection />
        <CompetenciesSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
