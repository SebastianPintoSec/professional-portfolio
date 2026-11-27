# Sebastián Pinto — Professional Portfolio

Portafolio profesional editorial de Sebastián Pinto Díaz, Ingeniero en Informática y Ciberseguridad. La versión actual corresponde a la **Orden 003**: galería reordenada, contacto autorizado y publicación en GitHub Pages.

## Estado

- Versión: `0.3.0`
- Identidad **SP — Professional Editorial Portfolio** en español.
- Composición editorial responsive con tema claro principal y oscuro alternativo.
- Contenido separado en `src/data/profile.ts`.
- Fotografía profesional y cuatro registros documentales en copias WebP sanitizadas.
- Navegación por teclado, foco visible, menú móvil y soporte de movimiento reducido.
- Correo y teléfono publicados con autorización expresa del propietario.
- Sin CV público (decisión del propietario) ni certificados originales.
- Publicado en GitHub Pages mediante `.github/workflows/deploy.yml` al hacer push a `main`.

## Requisitos

- Node.js `>=20.19.0`
- npm `>=10` o pnpm compatible

Desde la versión 0.2.1, `npm` está disponible en el PATH de este Mac (Node 20.20.0) y todas las validaciones se ejecutan con él. Las Órdenes 001 y 002 se validaron con el `pnpm` del runtime de Codex. Las pruebas son compatibles con Node 20: se compilan con TypeScript antes de ejecutarse con `node --test`.

```bash
npm install
npm run dev
```

La aplicación se sirve bajo la base `/professional-portfolio/` para mantener compatibilidad con GitHub Pages.

## Comandos

```bash
npm run dev
npm run typecheck
npm run lint
npm test
npm run format:check
npm run build
npm run preview
```

Alternativa en el entorno auditado:

```bash
pnpm install
pnpm run dev
pnpm run typecheck
pnpm run lint
pnpm test
pnpm run format:check
pnpm run build
```

## Estructura

```text
src/
├── components/   # Piezas reutilizables
├── data/         # Contenido profesional estructurado
├── hooks/        # Estado de interfaz
├── layouts/      # Header y footer
├── sections/     # Secciones de la página
├── styles/       # Sistema visual y responsive
└── types/        # Contratos de datos

docs/
├── architecture/        # Decisiones técnicas
├── development-orders/  # Alcance y trazabilidad
├── quality/             # Estrategia de QA
└── reports/             # Auditorías e informe consolidado
```

## Privacidad

Los archivos originales están ignorados por Git. Las imágenes de `public/images/` son copias WebP sanitizadas, aprobadas por el propietario para publicación en la Orden 003. Consulte `docs/reports/PRIVACY_REVIEW.md` antes de preparar cualquier recurso público.

## Publicación

Cada push a `main` ejecuta los controles de calidad y despliega `dist/` en GitHub Pages. Para ver el sitio localmente, abra siempre la ruta completa `http://localhost:5173/professional-portfolio/`; abrir `dist/index.html` con doble clic no funciona.

## Próxima etapa

Casos de estudio, documentación profunda de proyectos y versión en inglés requieren nuevas órdenes de desarrollo.
