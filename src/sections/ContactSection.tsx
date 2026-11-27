import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function ContactSection() {
  return (
    <section id="contacto" className="contact-section" aria-labelledby="contact-title">
      <Container className="editorial-grid contact-grid">
        <p className="section-index">07 / Contacto</p>
        <div className="contact-copy">
          <h2 id="contact-title">Conversemos sobre tu próximo desafío tecnológico.</h2>
          <p>
            Busco incorporarme a un equipo donde pueda aportar experiencia en infraestructura,
            redes, seguridad y gestión de proyectos TI.
          </p>
          <dl className="contact-details">
            <div>
              <dt>Correo</dt>
              <dd>
                <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>
                <a href={`tel:${profile.contact.phone}`}>{profile.contact.phoneDisplay}</a>
              </dd>
            </div>
          </dl>
          <div className="contact-links">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
