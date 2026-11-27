import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <span className="footer-mark" aria-hidden="true">
          SP.
        </span>
        <div>
          <strong>{profile.name}</strong>
          <p>{profile.location}</p>
        </div>
        <div className="footer-links">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p className="footer-meta">© {new Date().getFullYear()}</p>
      </Container>
    </footer>
  )
}
