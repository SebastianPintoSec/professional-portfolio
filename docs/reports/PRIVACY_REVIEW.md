# Revisión de privacidad y seguridad

**Fecha:** 2026-11-27  
**Resultado:** cinco copias sanitizadas están autorizadas para la vista previa local de la Orden 002. La publicación externa continúa prohibida hasta aprobación expresa.

## Hallazgos

1. El CV original contiene teléfono, correo y ubicación específica; permanece privado y fuera de `public/`.
2. El retrato profesional no muestra identificadores personales visibles, pero sigue siendo dato biométrico. Se utilizó la autorización expresa para la vista previa local y se conservó el original fuera de Git.
3. Las capturas nuevas incluyen interfaz de teléfono o red social, contextos personales y, en algunos casos, información de terceros. Solo se seleccionaron cuatro y se recortaron para eliminar elementos ajenos al registro técnico.
4. La captura de estación de trabajo se excluyó por precaución ante información potencialmente identificable. El identificador de acceso y la escena personal también fueron excluidos.

## Matriz de decisión

| Recurso                    | Vista previa local    | Riesgo residual | Control                                                  |
| -------------------------- | --------------------- | --------------- | -------------------------------------------------------- |
| CV original                | Rechazada             | Alto            | Ignorado; sin copia en el build                          |
| Retrato original           | Solo copia derivada   | Medio           | WebP sin EXIF, recorte leve y sin modificación facial    |
| Cuatro registros técnicos  | Solo copias derivadas | Bajo a medio    | Recortes documentales, revisión visual y nombres neutros |
| Cinco capturas descartadas | Rechazada             | Variable        | Permanecen privadas e ignoradas                          |
| Certificados               | No disponibles        | Desconocido     | No se publican afirmaciones documentales adicionales     |

## Datos deliberadamente omitidos

- Identificador nacional.
- Número telefónico.
- Correo electrónico.
- Comuna o domicilio específico.
- PDF del CV.
- Certificados originales, códigos de credencial e identificadores de acceso.
- Información visible en estaciones de trabajo o interfaces sociales descartadas.

La interfaz conserva únicamente la ubicación general, disponibilidad y enlaces profesionales confirmados por el propietario.

## Controles implementados

- Originales protegidos por `.gitignore` y copias públicas separadas.
- Reexportación a WebP sin EXIF y recortes reproducibles en `scripts/prepare_public_images.py`.
- Sin generación de imágenes, retoque facial, analítica, trackers, formularios ni peticiones a fuentes externas.
- Enlaces externos con `target="_blank"` y `rel="noreferrer"`.
- Sin secretos, archivos de entorno, teléfono, correo ni CV descargable.
- Revisión visual real de las cinco copias antes de integrarlas.

## Autorización pendiente

La inclusión en la vista previa local no equivale a autorización de publicación. Antes de commit, GitHub Pages o cualquier distribución externa, el propietario debe revisar las cinco imágenes finales y autorizar de forma explícita cada una.

## Procedimiento para nuevos recursos

1. Trabajar sobre una copia y mantener el original ignorado.
2. Revisar visualmente personas, pantallas, credenciales, matrículas, interfaces y contexto.
3. Recortar o redactar solo lo necesario, sin alterar la realidad documental.
4. Eliminar metadatos y reexportar a un formato público.
5. Verificar el archivo final y el build, no solo el original.
6. Obtener autorización separada para vista previa y publicación externa.
7. Ejecutar `git status --short --ignored` y revisar uno por uno los candidatos antes de cualquier commit.

## Actualización Orden 003 (2026-11-27)

- El propietario autorizó publicar su correo y su teléfono; ambos aparecen solo en la sección de contacto.
- El propietario decidió que no habrá CV público.
- El propietario aprobó la versión visual con las cinco imágenes sanitizadas para la publicación en GitHub Pages.
- Siguen excluidos: RUT, dirección específica, CV, certificados originales y JPEG originales.
