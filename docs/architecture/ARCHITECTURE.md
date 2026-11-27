# Arquitectura de la aplicación

## Objetivo

Aplicación estática, mantenible y segura para presentar una trayectoria profesional a dos audiencias: selección ejecutiva y evaluación técnica. La primera versión no requiere backend, autenticación, base de datos ni API en tiempo de ejecución.

## Entorno auditado

- macOS 13.7.8, Darwin 22.6.0.
- Arquitectura Intel x86_64.
- Node.js 24.22.3.
- npm no disponible en el PATH.
- pnpm 11.25.0 disponible mediante el runtime local de Codex.
- Git 2.39.2 (Apple Git-143).

## Stack seleccionado

| Tecnología   | Versión | Motivo                                                                           |
| ------------ | ------: | -------------------------------------------------------------------------------- |
| React        |  19.3.1 | Componentes accesibles y composición por secciones                               |
| React DOM    |  19.3.1 | Render cliente estático                                                          |
| TypeScript   |   6.0.3 | Contratos de contenido y modo estricto; versión compatible con typescript-eslint |
| Vite         |   8.4.0 | Build estático rápido; requiere Node ^20.19 o >=22.12                            |
| Tailwind CSS |  3.4.19 | Utilidades compiladas mediante PostCSS sin binarios nativos                      |
| Lucide React |  1.82.0 | Iconografía consistente y accesible                                              |
| ESLint       | 10.16.0 | Calidad estática                                                                 |
| Prettier     |  3.10.1 | Formato reproducible                                                             |

El entorno incluye además `@rolldown/binding-wasm32-wasi` 1.3.4 como fallback de build. macOS 13 rechazó el binario nativo x86_64 descargado por falta de firma de código; el fallback evita modificar la política de seguridad o firmar manualmente archivos generados. Tailwind 3.4 con PostCSS se eligió sobre Tailwind 4 porque este último también exige `lightningcss` nativo en el pipeline actual. La minificación CSS queda desactivada en la Orden 001 para evitar el mismo binario; el tamaño y la estrategia de minificación se revisarán en la Orden 007.

Node 24.22.3 satisface los requisitos de Vite 8. La ausencia de npm es una restricción del entorno local, no del proyecto; se usa pnpm para esta orden y se conservan scripts compatibles con npm.

## Capas

```text
index.html
  └── src/main.tsx
      └── App.tsx
          ├── layouts/     navegación y pie
          ├── sections/    narrativa de página
          ├── components/  piezas reutilizables
          ├── hooks/       estado de interfaz
          └── data/        contenido profesional tipado
                └── types/ contratos de dominio
```

## Decisiones

1. **Single page estática.** Cumple el objetivo de lectura rápida y elimina infraestructura innecesaria.
2. **Contenido desacoplado.** Métricas, experiencia y proyectos viven en `src/data/profile.ts` y pueden editarse sin reescribir componentes.
3. **Sin recursos privados.** La versión 0.1.0 usa un monograma editorial; ninguna foto o PDF se copia a `public/`.
4. **Sin formularios falsos.** Contacto mediante perfiles externos; correo pendiente de autorización.
5. **GitHub Pages.** Vite usa `base: '/professional-portfolio/'` para resolver recursos bajo el repositorio objetivo.
6. **Sin router en esta fase.** Los enlaces por ancla cubren la interfaz inicial y evitan rutas 404 en Pages.
7. **Estado de proyectos explícito.** Cada proyecto comunica si es laboratorio, desarrollo o diseño.

## Accesibilidad

- HTML semántico con `header`, `nav`, `main`, `section`, `article`, `aside` y `footer`.
- Enlace para saltar al contenido.
- Foco visible, controles con nombre accesible y navegación responsive.
- Tamaño base de 16 px.
- Preferencia `prefers-reduced-motion` respetada.
- Temas claro y oscuro mediante variables CSS; selección persistida en almacenamiento local.

## Seguridad de frontend

- No hay secretos ni llamadas a API.
- Enlaces externos abren con `rel="noreferrer"`.
- No hay HTML inyectado, formularios, cookies, analítica ni trackers.
- El build no necesita variables de entorno.

## Evolución prevista

- Orden 002: sistema visual definitivo y evaluación de fotografía autorizada.
- Orden 003: cronología completa y casos de estudio.
- Orden 004: catálogo técnico completo y datos GitHub localmente estructurados.
- Orden 005: formación y credenciales verificadas.
- Orden 006: diccionarios ES/EN y selector de idioma.
- Orden 007: SEO, CSP, assets optimizados y rendimiento.
