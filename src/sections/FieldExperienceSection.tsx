import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function FieldExperienceSection() {
  return (
    <section className="section field-section" aria-labelledby="field-title">
      <Container>
        <div className="editorial-grid section-intro">
          <p className="section-index">02 / Terreno</p>
          <div className="section-title-block">
            <h2 id="field-title">Experiencia en terreno.</h2>
            <p>Infraestructura crítica, redes y proyectos de alcance institucional.</p>
          </div>
        </div>

        <div className="field-contexts">
          {profile.fieldContexts.map((context, index) => (
            <article key={context.title}>
              <span>0{index + 1}</span>
              <div>
                <p>{context.period}</p>
                <h3>{context.title}</h3>
                <p>{context.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="photo-essay" aria-label="Registros fotográficos de experiencia en terreno">
          {profile.fieldImages.map((image, index) => (
            <figure className={`field-photo ${image.variant}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <figcaption>
                <span>SP / 0{index + 2}</span>
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
