# Inventario de recursos

**Fecha de revisión:** 2026-11-27  
**Alcance:** CV privado, retrato profesional, nueve capturas aportadas para la Orden 002 y copias públicas derivadas.  
**Principio:** los originales permanecen privados, sin modificación y excluidos de Git.

## Originales privados presentes

| Recurso                                          |                Tipo y tamaño | Revisión                                                         | Decisión                                                 |
| ------------------------------------------------ | ---------------------------: | ---------------------------------------------------------------- | -------------------------------------------------------- |
| `CV_Sebastian.Pinto_2026.pdf`                    | PDF, 2 páginas, 69.811 bytes | Fuente principal; contiene datos de contacto privados            | No publicar ni copiar a `public/`                        |
| `WhatsApp Image 2026-11-21 at 15.13.57 (1).jpeg` |   JPEG 387×512, 18.295 bytes | Retrato profesional sin identificadores visibles                 | Usado solo mediante copia WebP sanitizada                |
| `WhatsApp Image 2026-11-27 at 14.57.28.jpeg`     |  JPEG 579×1280, 92.813 bytes | Captura con interfaz social sobre registro técnico               | No usado; existe un registro más limpio                  |
| `WhatsApp Image 2026-11-27 at 14.57.28 (1).jpeg` |  JPEG 579×1280, 76.752 bytes | Captura con interfaz social sobre registro técnico               | No usado; existe un registro más limpio                  |
| `WhatsApp Image 2026-11-27 at 14.57.52.jpeg`     |  JPEG 579×1280, 65.276 bytes | Infraestructura de telecomunicaciones                            | Usado mediante recorte que retira la interfaz de captura |
| `WhatsApp Image 2026-11-27 at 14.57.53.jpeg`     |  JPEG 579×1280, 48.254 bytes | Gabinete de comunicaciones                                       | Usado mediante recorte documental                        |
| `WhatsApp Image 2026-11-27 at 14.57.54.jpeg`     |  JPEG 579×1280, 35.826 bytes | Estación de trabajo con información potencialmente identificable | No usado por precaución                                  |
| `WhatsApp Image 2026-11-27 at 14.57.54 (1).jpeg` |  JPEG 579×1280, 37.018 bytes | Escena personal sin valor técnico                                | No usado                                                 |
| `WhatsApp Image 2026-11-27 at 14.57.59.jpeg`     |  JPEG 579×1280, 39.855 bytes | Contexto operativo de Santiago 2023                              | Usado mediante recorte documental                        |
| `WhatsApp Image 2026-11-27 at 14.58.00.jpeg`     |  JPEG 579×1280, 38.878 bytes | Sala temporal de operación técnica                               | Usado mediante recorte documental                        |
| `WhatsApp Image 2026-11-27 at 14.58.00 (1).jpeg` |  JPEG 579×1280, 31.355 bytes | Identificador de acceso de evento                                | No usado                                                 |

Los diez JPEG presentes no exponen campos EXIF accesibles. La ausencia de EXIF no sustituyó la reexportación ni la inspección visual.

## Copias públicas sanitizadas

| Archivo                         | Dimensiones |       Tamaño | Origen y tratamiento                                  |
| ------------------------------- | ----------: | -----------: | ----------------------------------------------------- |
| `sebastian-pinto-portrait.webp` |     375×500 | 16.456 bytes | Recorte leve del retrato; sin modificación facial     |
| `field-lollapalooza-rack.webp`  |     470×675 | 30.824 bytes | Recorte de infraestructura; interfaz externa retirada |
| `field-network-cabinet.webp`    |     520×660 | 35.860 bytes | Recorte de gabinete de red                            |
| `field-santiago-2023.webp`      |     579×680 | 27.690 bytes | Recorte de contexto operativo                         |
| `field-event-operations.webp`   |     579×430 | 27.954 bytes | Recorte de sala de operaciones                        |

Las cinco copias están en `public/images/`, no contienen EXIF y suman 138.784 bytes. `scripts/prepare_public_images.py` documenta y reproduce cada coordenada de recorte. No se aplicó inteligencia artificial, sustitución de fondo ni alteración del rostro.

## Cambios desde la Orden 001

- El propietario retiró de la raíz el retrato que mostraba un identificador nacional y el retrato exterior; el agente no realizó esa eliminación.
- Se incorporaron nueve capturas nuevas y se seleccionaron cuatro por pertinencia, legibilidad y privacidad.
- Continúan sin existir certificados descargables, documentación local del proyecto de título ni copia pública del CV.

## Protección aplicada

`.gitignore` excluye `CV_*.pdf`, `WhatsApp Image *.jpeg`, `resources/`, `tmp/`, credenciales, archivos de entorno, `node_modules/` y `dist/`. Las copias públicas tienen nombres neutros y separados de los originales privados.
