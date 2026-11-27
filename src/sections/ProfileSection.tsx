import { Container } from '../components/Container.tsx'

export function ProfileSection() {
  return (
    <section id="perfil" className="section profile-section">
      <Container className="editorial-grid">
        <p className="section-index">01 / Perfil</p>
        <h2 className="profile-statement">
          Ejecución técnica.
          <br />
          Criterio de proyecto.
          <br />
          Continuidad operativa.
        </h2>
        <div className="profile-copy">
          <p>
            He desarrollado mi trayectoria en la intersección entre infraestructura, conectividad y
            seguridad, trabajando tanto en terreno como en la coordinación de equipos y proveedores.
          </p>
          <p>
            Mi enfoque combina diagnóstico, implementación y documentación. Cada solución debe poder
            operar, mantenerse y responder a las exigencias reales de una organización.
          </p>
        </div>
      </Container>
    </section>
  )
}
