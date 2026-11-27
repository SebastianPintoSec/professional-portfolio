# AGENTS.md — Sebastián Pinto Professional Portfolio

## Alcance permanente

- Sitio personal de Sebastián Eduardo Pinto Díaz. No es una empresa, agencia ni vitrina comercial de ZN Technology.
- Idioma principal: español. Inglés se incorporará en una orden posterior.
- Hosting objetivo: GitHub Pages en el repositorio `professional-portfolio`.
- No crear repositorios remotos, publicar, ejecutar `git push` ni desplegar sin autorización expresa. La Orden 003 autorizó la publicación inicial en GitHub Pages; cada nueva publicación sigue requiriendo una orden.
- Ejecutar únicamente la orden de desarrollo autorizada. No avanzar automáticamente a la siguiente.

## Fuentes y veracidad

- El CV privado es la fuente principal de experiencia, formación, métricas y contacto.
- No inventar cargos, fechas, responsabilidades, certificaciones, estados, métricas ni resultados.
- Distinguir siempre entre diseño, prototipo, laboratorio, trabajo en curso, funcional y completado.
- Las métricas agregadas del CV no deben atribuirse a un proyecto individual.
- Los repositorios públicos deben auditarse antes de actualizar su representación local.

## Privacidad y seguridad

- Tratar como privados todos los recursos originales del directorio raíz y de `resources/`.
- Nunca versionar CV originales, certificados, credenciales, tokens, archivos `.env`, respaldos, IP de clientes, seriales ni datos de terceros.
- No publicar imágenes sin revisión visual y autorización. Una fotografía original contiene el RUT completo y está prohibida para publicación en su estado actual.
- Las copias públicas deben crearse separadamente, sin EXIF innecesario y después de sanitización y autorización.
- El correo y el teléfono fueron autorizados por el propietario el 2026-11-27 (Orden 003). No incorporar dirección específica, RUT ni otros datos personales sin autorización individual. No habrá CV público.
- Antes de cualquier commit, ejecutar `git status --short --ignored` y revisar uno por uno los archivos incluidos.

## Ingeniería

- Mantener el contenido profesional en `src/data/` y los tipos en `src/types/`.
- Mantener componentes pequeños, semánticos, accesibles y sin contenido inventado.
- Objetivo WCAG 2.2 AA: teclado, foco visible, contraste, alternativas textuales y movimiento reducido.
- Conservar `base: '/professional-portfolio/'` mientras GitHub Pages sea el destino.
- Usar dependencias estrictamente necesarias y versiones estables compatibles con Node >= 20.19.
- Comandos de calidad: `npm run typecheck`, `npm run lint`, `npm test`, `npm run format:check`, `npm run build`.
- En este equipo, si `npm` no está disponible, utilizar el `pnpm` incluido por Codex y documentar la limitación.

## Identidad visual permanente

- Mantener la dirección **SP — Professional Editorial Portfolio** y el monograma tipográfico `SP.` como identidad personal.
- Conservar el tema claro como opción inicial y el tema oscuro como alternativa persistente elegida por el usuario.
- Mantener la paleta, la retícula editorial, la jerarquía tipográfica y la composición asimétrica documentadas en `docs/architecture/DESIGN_SYSTEM.md`.
- No introducir glassmorphism, gradientes decorativos, neones, partículas, estética hacker, terminales ficticias, tarjetas redondeadas repetitivas, bento grids genéricos, cápsulas excesivas, barras de progreso, contadores animados, sombras exageradas, estética SaaS o dashboard.
- No usar fondos generados con IA, imágenes de stock presentadas como experiencia ni fotografías con modificaciones faciales.
- Mantener ritmos visuales diferenciados entre secciones; no convertir todo el sitio en una colección uniforme de tarjetas.
- No incorporar identidad, logotipo ni lenguaje comercial de ZN Technology.
- Cualquier cambio sustancial de dirección artística requiere una orden de desarrollo explícita.

## Trazabilidad

- Registrar cada orden en `docs/development-orders/` y consolidar el resultado en `docs/reports/`.
- Actualizar `CHANGELOG.md` con cada versión.
- No ocultar fallos, tareas parciales, restricciones del entorno ni verificaciones pendientes.
