import { Container } from '../components/Container.tsx'
import { profile } from '../data/profile.ts'

export function ProjectsSection() {
  return (
    <section id="proyectos" className="section projects-section" aria-labelledby="projects-title">
      <Container>
        <div className="editorial-grid section-intro">
          <p className="section-index">05 / Proyectos</p>
          <div className="section-title-block">
            <h2 id="projects-title">Trabajo técnico seleccionado.</h2>
            <p>Laboratorios y desarrollo académico con estados documentados.</p>
          </div>
        </div>

        <div className="project-catalog">
          {profile.projects.map((project, index) => (
            <article key={project.name}>
              <p className="project-number">0{index + 1}</p>
              <div className="project-heading">
                <p>{project.category}</p>
                <h3>{project.name}</h3>
              </div>
              <div className="project-copy">
                <p>{project.description}</p>
                <p className="project-tech">{project.technologies.join(' · ')}</p>
              </div>
              <div className="project-action">
                <span>{project.status}</span>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noreferrer">
                    Ver repositorio
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
