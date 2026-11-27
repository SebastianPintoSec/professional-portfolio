import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Container } from '../components/Container.tsx'
import { ThemeToggle } from '../components/ThemeToggle.tsx'

type SiteHeaderProps = {
  theme: 'dark' | 'light'
  onThemeToggle: () => void
}

const navigation = [
  { href: '#perfil', label: 'Perfil' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#formacion', label: 'Formación' },
  { href: '#contacto', label: 'Contacto' },
]

export function SiteHeader({ theme, onThemeToggle }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <Container className="header-inner">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span className="brand-mark" aria-hidden="true">
            SP.
          </span>
          <span className="brand-name">Sebastián Pinto Díaz</span>
        </a>

        <div className="header-right">
          <nav className="desktop-nav" aria-label="Navegación principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <button
            className="menu-button"
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Cerrar navegación' : 'Abrir navegación'}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        {isOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegación móvil">
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </Container>
    </header>
  )
}
