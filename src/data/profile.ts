import type { Profile } from '../types/profile.ts'

export const profile: Profile = {
  name: 'Sebastián Pinto Díaz',
  title: 'Ingeniero en Informática y Ciberseguridad',
  location: 'Santiago, Chile',
  availability: 'Disponibilidad inmediata',
  summary:
    'Más de una década de experiencia en infraestructura tecnológica, redes y seguridad informática, combinando la ejecución técnica con la gestión de proyectos y la continuidad operativa.',
  specialties: [
    'Infraestructura TI',
    'Redes',
    'Ciberseguridad',
    'Gestión de proyectos tecnológicos',
  ],
  metrics: [
    { value: '10+', label: 'años de experiencia' },
    { value: '50+', label: 'proyectos entregados' },
    { value: '20+', label: 'instituciones atendidas' },
    { value: 'Hasta 15', label: 'técnicos coordinados' },
  ],
  fieldContexts: [
    {
      title: 'Juegos Panamericanos Santiago 2023',
      period: '2023',
      description:
        'Operación de conectividad e infraestructura tecnológica para servicios continuos.',
    },
    {
      title: 'Lollapalooza Chile',
      period: '2024—2025',
      description: 'Infraestructura de telecomunicaciones, redes y continuidad de servicios.',
    },
    {
      title: 'Copa Mundial FIFA Sub-20',
      period: 'Operación técnica',
      description: 'Soporte de conectividad e infraestructura en un contexto de operación crítica.',
    },
    {
      title: 'Instituciones públicas',
      period: '20+ atendidas',
      description:
        'Redes institucionales, seguridad perimetral, documentación y coordinación técnica.',
    },
  ],
  fieldImages: [
    {
      src: '/professional-portfolio/images/field-lollapalooza-rack.webp',
      alt: 'Racks de telecomunicaciones con paneles de fibra óptica en terreno',
      caption: 'Infraestructura de telecomunicaciones · registro de terreno',
      variant: 'portrait',
    },
    {
      src: '/professional-portfolio/images/field-santiago-2023.webp',
      alt: 'Instalaciones de la organización deportiva panamericana en Santiago',
      caption: 'Santiago 2023 · contexto operativo',
      variant: 'portrait',
    },
    {
      src: '/professional-portfolio/images/field-network-cabinet.webp',
      alt: 'Gabinete de comunicaciones con equipos de red y cableado estructurado',
      caption: 'Infraestructura de red · implementación en terreno',
      variant: 'portrait',
    },
    {
      src: '/professional-portfolio/images/field-event-operations.webp',
      alt: 'Sala de operación temporal con estaciones de trabajo y monitores',
      caption: 'Operación técnica · continuidad de servicios',
      variant: 'landscape',
    },
  ],
  experience: [
    {
      role: 'Ingeniero de Proyectos TI',
      company: 'Pacífico Cable SpA',
      period: '2020—2026',
      summary:
        'Entrega de proyectos de infraestructura, redes y ciberseguridad para instituciones públicas y operaciones de alta exigencia.',
      responsibilities: [
        'Coordinación de equipos de hasta 15 técnicos y múltiples proveedores.',
        'Implementación y administración de FortiGate, VPN IPsec/SSL y segmentación VLAN.',
        'Diseño de redes con alta disponibilidad, documentación y cumplimiento de SLA.',
      ],
      featured: true,
    },
    {
      role: 'Técnico Subtel en Terreno',
      company: 'VTR',
      period: '2017—2019',
      summary:
        'Configuración y soporte de redes de telecomunicaciones residenciales y empresariales.',
      responsibilities: [
        'Diagnóstico de redes cableadas e inalámbricas.',
        'Atención en terreno y cumplimiento de SLA.',
      ],
    },
    {
      role: 'Técnico en Seguridad Electrónica',
      company: 'Independiente',
      period: '2016—2017',
      summary: 'Instalación de CCTV, alarmas y control de accesos integrados a redes IP.',
      responsibilities: [
        'Configuración de sistemas NVR/DVR y soporte de infraestructura asociada.',
      ],
    },
    {
      role: 'Analista Logístico TI',
      company: 'Kibernum · cliente SURA',
      period: '2015—2016',
      summary: 'Soporte técnico en terreno, auditoría y control de activos tecnológicos.',
      responsibilities: ['Gestión operativa de inventario y atención técnica presencial.'],
    },
    {
      role: 'Ejecutivo de Soporte Técnico',
      company: 'Jazzplat Chile',
      period: '2013—2014',
      summary: 'Soporte de primer y segundo nivel en telefonía móvil y ADSL.',
      responsibilities: ['Gestión, diagnóstico y escalamiento de incidencias.'],
    },
  ],
  competencies: [
    {
      index: '01',
      title: 'Infraestructura y networking',
      items: ['LAN/WAN', 'VLAN', 'MikroTik', 'Cisco', 'WiFi 6/Mesh', 'Alta disponibilidad'],
    },
    {
      index: '02',
      title: 'Ciberseguridad y seguridad perimetral',
      items: ['Fortinet FortiGate', 'NGFW', 'VPN IPsec/SSL', 'Zero Trust', 'Wazuh', 'Wireshark'],
    },
    {
      index: '03',
      title: 'Sistemas y virtualización',
      items: ['Windows Server', 'Active Directory', 'Linux', 'VMware ESXi', 'Proxmox'],
    },
    {
      index: '04',
      title: 'Soporte y continuidad operativa',
      items: ['Diagnóstico', 'tcpdump', 'Resolución de incidentes', 'SLA', 'Documentación'],
    },
    {
      index: '05',
      title: 'Gestión de proyectos TI',
      items: [
        'Coordinación técnica',
        'Proveedores',
        'Bases de licitación',
        'Pruebas de aceptación',
      ],
    },
  ],
  projects: [
    {
      name: 'Fortinet Enterprise Lab',
      description:
        'Laboratorio físico con validaciones documentadas de SD-WAN, segmentación VLAN y políticas de mínimo privilegio.',
      status: 'Funcional parcial',
      category: 'Seguridad perimetral',
      url: 'https://github.com/SebastianPintoSec/fortinet-enterprise-lab',
      technologies: ['FortiGate', 'FortiOS', 'SD-WAN', 'VLAN'],
    },
    {
      name: 'Cisco Enterprise Lab',
      description:
        'Ruta de aprendizaje documentada sobre IOS XE, switching, routing, seguridad y troubleshooting.',
      status: 'En desarrollo',
      category: 'Ingeniería de redes',
      url: 'https://github.com/SebastianPintoSec/cisco-enterprise-lab',
      technologies: ['Cisco IOS XE', 'ISR 4451', 'Catalyst 3850'],
    },
    {
      name: 'Network Engineering Labs',
      description:
        'Arquitectura multivendor física para explorar redundancia, routing, switching, WLAN y diagnóstico.',
      status: 'Laboratorio',
      category: 'Infraestructura multivendor',
      url: 'https://github.com/SebastianPintoSec/network-engineering-labs',
      technologies: ['MikroTik', 'Cisco', 'Ubiquiti', 'GNS3'],
    },
    {
      name: 'Honeypot industrial ICS/SCADA',
      description:
        'Proyecto de título integrado con Wazuh para detección de amenazas, con desarrollo en Python y análisis basado en MITRE ATT&CK for ICS.',
      status: 'Proyecto académico',
      category: 'Ciberseguridad industrial',
      technologies: ['Python', 'Wazuh', 'Nmap', 'Metasploit', 'MITRE ATT&CK for ICS'],
    },
  ],
  education: [
    {
      institution: 'Instituto Profesional Los Leones',
      program: 'Ingeniería en Informática y Ciberseguridad',
      period: '2025',
      status: 'Titulado',
    },
    {
      institution: 'Universidad Andrés Bello',
      program: 'Ingeniería Civil en Informática',
      period: 'Actualidad',
      status: 'En curso',
    },
    {
      institution: 'AIEP',
      program: 'Técnico en Redes y Telecomunicaciones',
      period: '2011—2013',
      status: 'Formación completada',
    },
  ],
  credentials: [
    {
      name: 'Certified Fundamentals Cybersecurity',
      issuer: 'Fortinet',
      year: '2024—2026',
      kind: 'Certificación declarada · vigencia documental pendiente',
    },
    {
      name: 'CyberOps Associate',
      issuer: 'Cisco',
      year: '2025',
      kind: 'Certificación declarada · credencial pendiente',
    },
    {
      name: 'NSE Training · fundamentos de ciberseguridad',
      issuer: 'Fortinet',
      year: '2024',
      kind: 'Formación complementaria',
    },
    {
      name: 'Linux Essentials e Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      year: '2025',
      kind: 'Cursos completados',
    },
    {
      name: 'CCNA · Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      year: '2022',
      kind: 'Curso e insignia declarada como verificada',
    },
  ],
  contact: {
    email: 'pinto.diaz.sebastian@gmail.com',
    phone: '+56982874767',
    phoneDisplay: '+56 9 8287 4767',
  },
  links: {
    github: 'https://github.com/SebastianPintoSec',
    linkedin: 'https://cl.linkedin.com/in/sebastian-eduardo-pinto-diaz-682483120',
  },
}
