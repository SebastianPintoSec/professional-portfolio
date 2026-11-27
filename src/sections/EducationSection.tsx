import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function EducationSection() {
  return (
    <section id="formacion" className="section education-section" aria-labelledby="education-title">
      <Container>
        <div className="editorial-grid section-intro">
          <p className="section-index">06 / Formación</p>
          <div className="section-title-block">
            <h2 id="education-title">Formación continua.</h2>
          </div>
        </div>

        <div className="education-layout">
          <div>
            <h3 className="subsection-title">Formación académica</h3>
            <div className="education-list">
              {profile.education.map((item) => (
                <article key={item.program}>
                  <p>{item.period}</p>
                  <div>
                    <h4>{item.program}</h4>
                    <p>{item.institution}</p>
                  </div>
                  <span>{item.status}</span>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3 className="subsection-title">Certificaciones y cursos</h3>
            <div className="credential-list">
              {profile.credentials.map((credential) => (
                <article key={credential.name}>
                  <div>
                    <p>
                      {credential.issuer} · {credential.year}
                    </p>
                    <h4>{credential.name}</h4>
                  </div>
                  <p>{credential.kind}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
