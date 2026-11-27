import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <Container className="editorial-grid hero-grid">
        <div className="hero-kicker">
          <span>{profile.location}</span>
          <span>{profile.availability}</span>
        </div>

        <div className="hero-copy">
          <h1 id="hero-title">
            <span>Sebastián</span>
            <span>Pinto Díaz.</span>
          </h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-summary">{profile.summary}</p>
          <p className="hero-specialties">{profile.specialties.join(' · ')}</p>
          <div className="hero-links">
            <a href="#experiencia">Trayectoria profesional</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <figure className="hero-portrait">
          <img
            src="/professional-portfolio/images/sebastian-pinto-portrait.webp"
            alt="Retrato profesional de Sebastián Pinto Díaz"
            width="375"
            height="500"
            fetchPriority="high"
          />
          <figcaption>
            <span>SP / 01</span>Retrato profesional
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
