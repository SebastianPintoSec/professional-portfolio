# Changelog

Todos los cambios relevantes del proyecto se documentan aquí.

## [0.3.0] - 2026-11-27

### Cambiado

- Galería de terreno reordenada en una retícula alineada: tres registros verticales del mismo tamaño y un registro horizontal amplio con su leyenda en la columna derecha. En móvil, la primera imagen ocupa el ancho completo, las dos siguientes van lado a lado y la horizontal cierra la serie.
- Las etiquetas `SP / 0X` ya no se parten en dos líneas.

### Agregado

- Correo y teléfono en la sección de contacto, autorizados expresamente por el propietario, con enlaces `mailto:` y `tel:`.
- Workflow `.github/workflows/deploy.yml` para GitHub Pages: instalación con lockfile inmutable, typecheck, lint, pruebas y formato antes del build; `pages: write` e `id-token: write` solo en el job de despliegue.
- Campo `packageManager` (`pnpm@11.25.0`) para que CI use la misma versión del lockfile.

### Corregido

- Las pruebas se compilan en `.test-build/` (ignorado) en vez de `node_modules/.tmp`, porque Node 22 ignora `node_modules` al buscar pruebas. Ahora funcionan en Node 20 y Node 22.

### Decisiones

- No habrá CV público.

## [0.2.1] - 2026-11-27

### Corregido

- `npm test` fallaba en Node 20 (`node: bad option: --experimental-strip-types`), pese a que el proyecto declara compatibilidad con Node `>=20.19`. Las pruebas ahora se compilan con TypeScript (`tsconfig.test.json`, salida en `node_modules/.tmp/test-build`) y se ejecutan con `node --test`, sin dependencias nuevas.
- `npm run check` reutiliza el script de pruebas corregido.

### Verificado

- `npm` 10.8.2 ya está disponible en el PATH de este equipo (Node 20.20.0); typecheck, lint, 5/5 pruebas, Prettier y build pasan con `npm`.
- `dist/` no contiene correo, teléfono, nombres de originales ni el CV. Vista previa local sin errores de consola ni overflow horizontal; las cinco imágenes responden 200.
- No se creó commit, remoto, push ni despliegue.

## [0.2.0] - 2026-11-27

### Rediseñado

- Identidad completa **SP — Professional Editorial Portfolio**, inspirada en diseño editorial suizo y publicaciones profesionales.
- Sistema visual claro principal y oscuro alternativo con paleta, tipografía, retícula y espaciado definitivos.
- Hero asimétrico con fotografía profesional, monograma `SP.`, métricas verificadas y enlaces oficiales.
- Trayectoria en terreno, experiencia laboral, competencias, proyectos y formación convertidos en composiciones editoriales diferenciadas.
- Navegación horizontal sobria y menú móvil accesible, sin cápsulas, tarjetas repetitivas, gradientes, sombras ni estética SaaS.

### Agregado

- Cuatro registros documentales de experiencia en terreno, recortados para eliminar interfaces de captura y contextos innecesarios.
- Copias públicas WebP sanitizadas del retrato y las fotografías seleccionadas, sin EXIF.
- Script reproducible `scripts/prepare_public_images.py` para generar las copias públicas desde los originales privados.
- Datos tipados de experiencia, competencias, proyectos, formación, credenciales y registros fotográficos.
- Pruebas de integridad del contenido editorial y de las rutas públicas de imágenes.

### Seguridad

- Los JPEG originales, el CV, capturas descartadas y material temporal permanecen ignorados y fuera de `public/`.
- No se incorporaron teléfono, correo, RUT, comuna específica, CV descargable ni certificados originales.
- No se utilizó generación de imágenes ni modificación facial; los recursos publicados localmente son recortes deterministas de fotografías aportadas por el propietario.
- No se creó remoto, commit, push, despliegue ni publicación externa.

## [0.1.0] - 2026-11-27

### Agregado

- Auditoría de recursos, perfil profesional, privacidad y repositorios públicos.
- Arquitectura React, TypeScript, Vite y Tailwind CSS.
- Modelo de contenido profesional desacoplado de la presentación.
- Interfaz preliminar responsive con navegación, hero, métricas, perfil, experiencia, proyectos y contacto.
- Tema claro/oscuro, enlace de salto, foco visible y soporte de movimiento reducido.
- Configuración de TypeScript, ESLint, Prettier y pruebas básicas.
- Estrategia de GitHub Pages sin despliegue ni repositorio remoto.
- Instrucciones permanentes de seguridad y trazabilidad en `AGENTS.md`.

### Seguridad

- Exclusión de CV, fotografías, certificados, recursos privados, archivos de entorno y material temporal.
- Omisión de teléfono, correo, RUT y ubicación específica del contenido público preliminar.
- Ningún recurso original fue modificado, copiado a `public/` o publicado.
