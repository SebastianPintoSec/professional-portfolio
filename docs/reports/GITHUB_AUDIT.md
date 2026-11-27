# Auditoría de repositorios públicos de GitHub

**Cuenta:** [SebastianPintoSec](https://github.com/SebastianPintoSec)  
**Fecha de consulta:** 2026-11-27  
**Método:** metadatos, estructura raíz y README obtenidos directamente desde GitHub. No se modificó ningún repositorio.

## Clasificación

| Repositorio                                                                               | Evidencia observada                                                                                              | Estado recomendado                     | Uso en portafolio                                                                                         |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [SebastianPintoSec](https://github.com/SebastianPintoSec/SebastianPintoSec)               | README de perfil, 8 KB, sin código ni licencia; documentación de áreas y proyectos                               | Funcional como perfil documental       | Enlace general y síntesis; no presentarlo como proyecto técnico terminado                                 |
| [network-engineering-labs](https://github.com/SebastianPintoSec/network-engineering-labs) | Estructura `configs`, `diagrams`, `docs`, `tests`; README declara “PHYSICAL LAB / BUILD IN PROGRESS”             | Laboratorio / en desarrollo            | Destacar arquitectura física multivendor y metodología, indicando trabajo en curso                        |
| [cisco-enterprise-lab](https://github.com/SebastianPintoSec/cisco-enterprise-lab)         | Directorios de fundamentos y documentación; WAN extremo a extremo aún no validada                                | Laboratorio / en desarrollo            | Destacar ruta de aprendizaje y hardware real; no afirmar conectividad completa                            |
| [fortinet-enterprise-lab](https://github.com/SebastianPintoSec/fortinet-enterprise-lab)   | Tres laboratorios con validaciones explícitas y pruebas pendientes; estado general WIP                           | Funcional parcialmente / en desarrollo | Prioridad alta por evidencia de SD-WAN, VLAN, políticas y troubleshooting                                 |
| [ZN-Assistant-RaspberryPi](https://github.com/SebastianPintoSec/ZN-Assistant-RaspberryPi) | Python, licencia MIT, estructura de documentación; README declara planificación sin voz ni domótica implementada | En diseño / planificación              | Proyecto personal de innovación secundario; no presentarlo como producto funcional ni identidad comercial |

## Hallazgos por repositorio

### Perfil

- Define áreas de redes, infraestructura, ciberseguridad, automatización y gestión.
- Declara explícitamente que herramientas no equivalen a certificaciones.
- Describe proyectos internos cuyos detalles operativos y código privado no se publican.
- No tiene GitHub Pages habilitado.

### Network Engineering Labs

- Laboratorio físico dual ISP, dual edge, core/distribution, access, WLAN y branch.
- La primera fase activo-pasivo está diseñada; la implementación WAN física figura como próximo paso.
- No hay licencia definida; acceso público no implica permiso de reutilización.

### Cisco Enterprise Lab

- Hardware documentado: Cisco ISR 4451 y Catalyst 3850, con MikroTik como upstream de otro laboratorio.
- El repositorio separa estados planificado, configurado y validado.
- La conectividad WAN extremo a extremo permanece pendiente.

### Fortinet Enterprise Lab

- LAB 01: gateways y failover/failback por rutas estáticas validados; SD-WAN parcialmente observado; pruebas de nuevas sesiones y falla lógica pendientes.
- LAB 02: trunk, VLAN de usuarios/WiFi/management, DHCP, Internet y adopción del AP documentados como validados.
- LAB 03: políticas inter-VLAN de mínimo privilegio y logging de sesiones documentados como validados.
- Es el repositorio con mayor madurez técnica observable entre los auditados.

### ZN Assistant Raspberry Pi

- Arquitectura propuesta para wake word, STT/TTS, OpenAI y Home Assistant.
- Ninguna funcionalidad de voz o domótica está implementada o validada según el README.
- Puede presentarse solo como diseño de laboratorio personal.

## Riesgos y recomendaciones

- Mantener en la interfaz etiquetas de estado visibles.
- No deducir completitud a partir de la existencia de carpetas o documentos.
- No copiar configuraciones, IP, seriales ni evidencias sin nueva revisión.
- La interfaz preliminar prioriza Fortinet, Network Engineering y Cisco; la integración completa se reserva para la Orden 004.
- Repetir la auditoría antes de la publicación, porque el contenido remoto puede cambiar.
