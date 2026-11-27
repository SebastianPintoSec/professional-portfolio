# INFORME CONSOLIDADO — ORDEN 003

## Estado general

**COMPLETADA.** Versión `0.3.0`, publicada el 2026-11-27 en https://sebastianpintosec.github.io/professional-portfolio/

## Cambios

- **Galería de terreno:** retícula alineada de tres registros verticales (4/5) y un registro horizontal (4/3) de ocho columnas con leyenda en la columna derecha. Etiquetas `SP / 0X` en una sola línea. En móvil, la primera imagen ocupa el ancho completo, las dos siguientes van en dos columnas y la horizontal cierra la serie.
- **Contacto:** correo y teléfono autorizados por el propietario, con enlaces `mailto:` y `tel:`. Sin CV público, por decisión del propietario.
- **Pruebas:** se compilan con `tsconfig.test.json` en `.test-build/` y se ejecutan con `node --test`; funcionan en Node 20 y Node 22.
- **Publicación:** `.github/workflows/deploy.yml` con lockfile inmutable, controles de calidad previos al build y permisos de Pages restringidos al job de despliegue.

## Verificación

| Control                                    | Resultado                                                                |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| Local, Node 20 + npm (`npm run check`)     | typecheck, lint, 5/5 pruebas, Prettier y build correctos                 |
| Simulación de CI limpia, Node 22 + pnpm 11 | todos los pasos con exit 0                                               |
| GitHub Actions (run 46075089051)           | build y deploy correctos                                                 |
| Sitio publicado                            | HTML, CSS y JS cargan; 5/5 imágenes 200; sin errores de consola          |
| Galería 1440 px / 390 px                   | columnas alineadas; sin overflow horizontal                              |
| Privacidad del build                       | solo correo y teléfono autorizados; sin RUT, CV ni nombres de originales |
| Contenido versionado                       | 61 archivos; sin CV, JPEG originales, `dist/`, `tmp/` ni `.env`          |

## Repositorio

- `SebastianPintoSec/professional-portfolio` (público), rama `main`.
- Autoría de commits con la dirección noreply de GitHub de la cuenta.
- La autenticación de `gh` como SebastianPintoSec la realizó el propietario; no se modificó la configuración global de credenciales de Git.

## Pendientes y observaciones

- GitHub advierte que las acciones oficiales v4/v5 usan Node 20 (forzadas a Node 24). Funciona; conviene actualizar las versiones de las acciones cuando GitHub publique las nuevas mayores.
- Auditoría Lighthouse/axe formal no ejecutada.
- Casos de estudio, documentación profunda de proyectos y versión en inglés requieren nuevas órdenes.
