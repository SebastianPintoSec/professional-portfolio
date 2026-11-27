import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function Metrics() {
  return (
    <section className="metrics" aria-label="Indicadores profesionales verificados">
      <Container className="metrics-row">
        {profile.metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </Container>
    </section>
  )
}
