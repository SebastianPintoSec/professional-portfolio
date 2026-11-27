# Estrategia de despliegue

## Destino

GitHub Pages para el repositorio objetivo `SebastianPintoSec/professional-portfolio`. La publicación inicial fue autorizada en la Orden 003. URL esperada: `https://sebastianpintosec.github.io/professional-portfolio/`.

## Build

- Salida estática: `dist/`.
- Base de recursos: `/professional-portfolio/`.
- La aplicación no utiliza rutas del lado cliente; los enlaces por ancla no requieren fallback.
- No existen variables de entorno ni llamadas a API en producción.

## Flujo propuesto para Orden 009

1. Confirmar nombre final del repositorio.
2. Repetir auditoría de privacidad y revisar cada archivo de `public/`.
3. Ejecutar typecheck, lint, tests, formato y build.
4. Ejecutar auditoría Lighthouse y accesibilidad; registrar resultados reales.
5. Crear el repositorio remoto solo con autorización.
6. Configurar GitHub Actions con permisos mínimos y despliegue oficial de Pages.
7. Revisar el diff y el contenido de Git antes del primer push.
8. Solicitar aprobación final de publicación.
9. Desplegar y verificar enlaces, recursos, metadatos y responsive.

## GitHub Actions propuesta

El workflow futuro deberá:

- ejecutarse en `push` a la rama principal o manualmente;
- usar una versión LTS de Node compatible;
- instalar con lockfile inmutable;
- ejecutar controles de calidad antes del build;
- cargar únicamente `dist/` como artefacto de Pages;
- otorgar `pages: write` e `id-token: write` solo al job de despliegue.

Implementado en `.github/workflows/deploy.yml` (Orden 003). En el repositorio, _Settings → Pages → Source_ debe estar en **GitHub Actions**.

## Recursos

- CV público: descartado por el propietario (Orden 003).
- Fotografías futuras: formatos WebP/AVIF con fallback, dimensiones explícitas y EXIF eliminado.
- Datos GitHub: snapshot local en `src/data/`, sin dependencia de API en el navegador.

## Rollback

GitHub Pages deberá desplegar artefactos versionados. Ante un defecto, se redeplegará la última versión verificada; nunca se corregirá directamente sobre recursos publicados sin trazabilidad.
