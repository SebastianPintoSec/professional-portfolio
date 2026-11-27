# Modelo de contenido

## Principio

El contenido profesional es dato versionado y tipado; los componentes solo lo presentan. Esto permite revisión editorial, traducción y auditoría sin mezclar afirmaciones con lógica visual.

## Entidades actuales

### Profile

- `name`, `title`, `location`, `availability`, `summary`.
- `specialties`: áreas principales sin nivel inventado.
- `metrics`: valor textual y etiqueta.
- `experience`: cargos resumidos.
- `projects`: repositorios públicos y estado real.
- `links`: GitHub y LinkedIn oficiales.

### Experience

- `role`, `company`, `period`.
- `summary` respaldado.
- `technologies` relevantes.

En Orden 003 podrá ampliarse con responsabilidades, resultados, evidencias y casos de estudio, manteniendo campos de procedencia y revisión.

### Project

- `name`, `description`, `url`, `technologies`.
- `status`: `Funcional`, `Laboratorio`, `En desarrollo` o `En diseño`.

El estado se deriva de documentación pública revisada, no de actividad o fecha por sí sola.

## Entidades planificadas

```ts
type Evidence = {
  id: string
  kind: 'image' | 'document' | 'credential'
  publicPath?: string
  reviewedAt: string
  publicationApproved: boolean
  privacyNotes?: string
}

type Credential = {
  issuer: string
  name: string
  kind: 'certification' | 'course' | 'badge' | 'training'
  issuedAt?: string
  expiresAt?: string
  validity: 'verified' | 'expired' | 'unverified'
  publicUrl?: string
}
```

## Reglas editoriales

- Cifras agregadas permanecen en `metrics` y no se duplican en casos individuales.
- No se agrega contacto directo hasta su autorización.
- No se crea una `Evidence` publicable sin revisión y aprobación.
- Credenciales sin documento o enlace quedan `unverified`.
- El proyecto de título no tendrá arquitectura o resultados hasta recibir documentación.

## Internacionalización

La Orden 006 incorporará diccionarios tipados `src/i18n/es.ts` y `src/i18n/en.ts`. Los valores no traducibles —nombres, empresas, fabricantes y URLs— permanecerán en datos compartidos. El idioma inicial será español y la selección se persistirá localmente, sin servicios externos.
