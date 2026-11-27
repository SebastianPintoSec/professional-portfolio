import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function CompetenciesSection() {
  return (
    <section className="section competencies-section" aria-labelledby="competencies-title">
      <Container>
        <div className="editorial-grid section-intro">
          <p className="section-index">04 / Competencias</p>
          <div className="section-title-block">
            <h2 id="competencies-title">Índice profesional.</h2>
          </div>
        </div>
        <div className="competency-index">
          {profile.competencies.map((competency) => (
            <article key={competency.index}>
              <span>{competency.index}</span>
              <h3>{competency.title}</h3>
              <p>{competency.items.join(' · ')}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
