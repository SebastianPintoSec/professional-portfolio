import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="section experience-section"
      aria-labelledby="experience-title"
    >
      <Container>
        <div className="editorial-grid section-intro">
          <p className="section-index">03 / Experiencia</p>
          <div className="section-title-block">
            <h2 id="experience-title">Trayectoria profesional.</h2>
            <p>
              Más de una década resolviendo necesidades de soporte, conectividad e infraestructura.
            </p>
          </div>
        </div>

        <div className="experience-list">
          {profile.experience.map((item) => (
            <article
              className={item.featured ? 'experience-row featured' : 'experience-row'}
              key={`${item.company}-${item.period}`}
            >
              <p className="experience-period">{item.period}</p>
              <div className="experience-heading">
                <p>{item.company}</p>
                <h3>{item.role}</h3>
              </div>
              <div className="experience-detail">
                <p>{item.summary}</p>
                <ul>
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
