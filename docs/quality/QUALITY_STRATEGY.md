# Estrategia de calidad

## Controles automatizados

- TypeScript estricto con compilación por referencias.
- ESLint con reglas recomendadas para TypeScript y React Hooks.
- Prettier como formato reproducible.
- Pruebas con `node:test` para métricas, enlaces públicos y exclusión de datos directos de contacto.
- Build de producción con Vite y base compatible con GitHub Pages.

## Controles manuales

- Navegación por teclado y foco visible.
- Revisión responsive en anchos móvil y escritorio.
- Contraste de temas claro y oscuro.
- Verificación de enlaces externos.
- Auditoría de archivos ignorados antes de cualquier commit.
- Revisión visual de cualquier fotografía o PDF antes de crear una copia pública.

## Auditorías futuras

- Lighthouse y axe deberán ejecutarse en la Orden 008 cuando exista contenido definitivo.
- No se declaran puntuaciones Lighthouse en la Orden 001.
