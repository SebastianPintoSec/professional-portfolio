# Sistema de diseño definitivo — SP Editorial

## Dirección

**SP — Professional Editorial Portfolio** combina diseño editorial suizo, publicaciones profesionales y fotografía documental. La identidad presenta a Sebastián como un profesional experimentado en infraestructura, redes, seguridad y gestión de proyectos, no como empresa, agencia, hacker ni producto SaaS.

## Tokens

| Rol              | Claro principal | Oscuro alternativo |
| ---------------- | --------------- | ------------------ |
| Fondo            | `#F4F3EF`       | `#141715`          |
| Texto principal  | `#191919`       | `#F1F0EA`          |
| Texto secundario | `#62645F`       | `#B2B7AF`          |
| Acento           | `#233D35`       | `#A8C5B2`          |
| Superficie       | `#EAE9E4`       | `#202622`          |
| Divisores        | `#D5D3CC`       | `#343D36`          |

Los colores son variables CSS semánticas. El tema claro es el inicial; el oscuro conserva exactamente la misma composición y se activa solo por elección explícita persistida en `localStorage`.

## Tipografía

- Familia única: `Helvetica Neue`, con fallback Helvetica, Arial y sans-serif de sistema.
- No existen peticiones a fuentes externas ni nuevas obligaciones de licencia.
- Titulares fluidos, grandes, con tracking compacto e interlineado editorial.
- Cuerpo base de 16 px, lectura entre 1.5 y 1.6 y anchos de línea controlados.
- Mayúsculas reservadas para índices, metadatos y señales de navegación.

## Retícula y composición

- Contenedor máximo de 1280 px y retícula de 12 columnas en escritorio.
- Composiciones asimétricas determinadas por el contenido, no por una plantilla de tarjetas.
- Espacio negativo amplio, divisores de 1 px y bordes rectos.
- Breakpoints principales en 960, 767 y 389 px; ancho mínimo soportado de 320 px.
- Hero aproximado 65/35 entre contenido tipográfico y fotografía.
- Secciones con ritmos propios: franja de métricas, ensayo fotográfico, cronología, índice y catálogo.

## Componentes

- Monograma tipográfico `SP.` y nombre profesional.
- Navegación responsive.
- Enlaces editoriales subrayados; no hay botones de llamada a la acción sobredimensionados.
- Hero asimétrico con retrato documental.
- Indicadores estáticos, sin animación de conteo.
- Cronología laboral editorial con Pacífico Cable SpA jerarquizada.
- Índice tipográfico de competencias y catálogo lineal de proyectos.
- Formación y credenciales contextualizadas, sin muros de logotipos.
- Cierre de contacto tipográfico con canales oficiales autorizados.

## Fotografía

El retrato profesional se presenta sin alteración facial mediante una copia WebP reexportada. Cuatro fotografías de terreno aportadas como capturas se recortaron de forma determinista para retirar interfaces de teléfono, redes sociales y contexto irrelevante. No se usaron imágenes generadas, sustitutas ni de stock.

## Interacción

- Transiciones limitadas a enlaces y estados de interfaz, con duración de 160 ms.
- Tema persistente en `localStorage`.
- Menú móvil con `aria-expanded` y cierre al navegar.
- Hover nunca es el único indicador de acción.
- Foco visible de 2 px, enlace de salto, objetivos táctiles mínimos de 44 px y respeto de `prefers-reduced-motion`.

## Prohibiciones permanentes

No incorporar glassmorphism, gradientes decorativos, neón, partículas, Matrix, terminales ficticias, bento grids, tarjetas redondeadas repetitivas, iconografía ornamental, cápsulas excesivas, porcentajes de dominio, contadores animados, sombras exageradas ni estética SaaS/dashboard. La evolución futura debe conservar la identidad personal `SP.` y la variedad editorial entre secciones.
