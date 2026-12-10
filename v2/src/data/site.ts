// Contenido del portafolio v2. Solo cifras verificadas por Ali.

export const contact = {
  email: "alirayopuches@gmail.com",
  phone: "+57 313 661 9120",
  city: "Medellín, Colombia",
  github: "https://github.com/alex2003e",
  linkedin: "https://linkedin.com/in/ali-rayo",
  cv: "cv-ali-rayo-dic2026.pdf",
};

/** Tramos de la traza: años decimales. `dot` marca un hito (fecha de grado). */
export type Span = { name: string; sub: string; from: number; to?: number; dot?: boolean; color?: string; attr: string };

export const traceRange = { from: 2020, to: 2027.25, years: [2020, 2021, 2022, 2023, 2024, 2025, 2026] };

export const spans: Span[] = [
  { name: "Técnico en Análisis y Desarrollo", sub: "SENA", from: 2020.5, dot: true, color: "var(--pk)", attr: "Título 2020" },
  { name: "Mercadeo Virtual", sub: "Desarrollador backend", from: 2022.42, to: 2025.04, attr: "20× · −90 %" },
  { name: "Freelance", sub: "Hotel, restaurantes y pymes", from: 2022, to: 2025.55, color: "#fff", attr: "POS + DIAN" },
  { name: "Tecnólogo en Análisis y Desarrollo", sub: "SENA", from: 2023.5, dot: true, color: "var(--pk)", attr: "Título 2023" },
  { name: "Home Power Colombia", sub: "Backend semi-senior", from: 2025.5, to: 2026.95, attr: "100.000+ registros" },
  { name: "Ingeniería de Sistemas", sub: "Universidad del Tolima", from: 2026.9, dot: true, color: "var(--pk)", attr: "Grado previsto dic. 2026" },
];

export const stages = [
  { year: "2020", title: "Técnico en Análisis y Desarrollo", place: "SENA", text: "Primeros sistemas y bases de datos. Aquí empezó todo." },
  { year: "2022", title: "Desarrollador backend", place: "Mercadeo Virtual", text: "Entre 10 y 15 APIs REST y una migración de 10 años de datos que quedó 20 veces más rápida." },
  { year: "2022", title: "Freelance", place: "Hotel, restaurantes y pymes", text: "Punto de venta, inventarios y facturación electrónica con la DIAN para negocios reales." },
  { year: "2023", title: "Tecnólogo en Análisis y Desarrollo", place: "SENA", text: "Título de tecnólogo mientras trabajaba en producción." },
  { year: "2025", title: "Backend semi-senior", place: "Home Power Colombia", text: "Odoo, microservicios en NestJS, AWS serverless y la migración de 100.000+ registros de ventas." },
  { year: "2026", title: "Ingeniería de Sistemas", place: "Universidad del Tolima", text: "Último semestre. Grado previsto en diciembre de 2026." },
];

export const ledger: { value: number; prefix?: string; suffix: string; label: string }[] = [
  { value: 100000, suffix: "+", label: "registros de ventas migrados a Odoo, con notas y comentarios" },
  { value: 200, suffix: " GB+", label: "de archivos adjuntos trasladados a S3 y abiertos desde Odoo" },
  { value: 20, suffix: "×", label: "más rendimiento en una migración de 10 años de datos" },
  { value: 90, prefix: "−", suffix: " %", label: "de tiempo para corregir un lote fallido" },
];

export type Case = { title: string; stack: string; challenge: string; did: string; result: string };
export type CaseGroup = { id: string; label: string; items: Case[] };

export const caseGroups: CaseGroup[] = [
  {
    id: "hp",
    label: "Home Power Colombia",
    items: [
      {
        title: "Plataforma Odoo",
        stack: "Python · Odoo · PostgreSQL · NestJS",
        challenge: "Ventas, equipos de campo y clientes necesitaban el mismo sistema: CRM solar y de agua, portales, mesa de ayuda, eCommerce y eLearning.",
        did: "Más de 600 commits en módulos a la medida (flujo Lead → Deal, tipo de compra en Water Solutions, validaciones de documentos de Sunrun) y un adaptador NestJS que recibe los deals por webhook y los crea en lote.",
        result: "Los deals ganados llegan solos a Odoo, sin digitarlos de nuevo, sobre más de 50 módulos propios.",
      },
      {
        title: "App de clientes",
        stack: "NestJS · BFF · gRPC · TypeORM",
        challenge: "La app debía agendar visitas consultando varios microservicios a la vez.",
        did: "Endpoints de agendamiento en el BFF, disponibilidad con hora local y una regla especial cuando faltan menos de 48 horas, y el contrato ligado a citas, ventas y suscripciones.",
        result: "Los clientes agendan y reagendan sus visitas desde la app.",
      },
      {
        title: "Identidad y seguridad",
        stack: "NestJS · DynamoDB · JWT · OAuth · OpenTelemetry",
        challenge: "Todas las aplicaciones comparten autenticación, usuarios y roles.",
        did: "Bloqueo de cuentas por intentos fallidos con su restablecimiento, validación de usuarios y trazabilidad con OpenTelemetry.",
        result: "Cuentas protegidas frente a fuerza bruta y cada llamada entre microservicios se puede rastrear.",
      },
      {
        title: "Cotizador, firma y comisiones",
        stack: "NestJS · AWS SAM · Lambda · SQS",
        challenge: "Cotizar, firmar y calcular comisiones eran pasos separados.",
        did: "Comisión híbrida y EPC sugerido, firma del contrato en PDF con tokens, y una Lambda que procesa comisiones desde una cola SQS.",
        result: "El cliente firma desde un enlace y las comisiones se calculan en cola, sin bloquear la venta.",
      },
    ],
  },
  {
    id: "mv",
    label: "Mercadeo Virtual",
    items: [
      {
        title: "Migración de 10 años de datos",
        stack: "Python · SQL Server · MongoDB · Docker",
        challenge: "Diez años de información en SQL Server debían pasar a MongoDB sin detener la operación.",
        did: "ETL en Python de punta a punta: unas 25 tablas relacionadas por lote, re-migración selectiva y contenedores que reprocesan y avisan por correo.",
        result: "De 5 lotes cada 10 minutos a 50 cada 5: 20× más rápido. Corregir un lote pasó de 10 minutos a menos de 1.",
      },
      {
        title: "APIs y microservicios",
        stack: "NestJS · Node.js · C# · FastAPI · Django",
        challenge: "Equipos internos y clientes necesitaban integrarse con los datos de la empresa.",
        did: "Entre 10 y 15 APIs REST; 5 microservicios desde cero y 6 evolucionados.",
        result: "Más de 20 APIs REST en producción a lo largo de mi carrera.",
      },
    ],
  },
  {
    id: "fl",
    label: "Freelance",
    items: [
      {
        title: "Hotel y restaurante",
        stack: "Software a la medida · DIAN",
        challenge: "El negocio necesitaba vender, controlar inventario y facturar electrónicamente.",
        did: "Punto de venta, inventarios y facturación electrónica integrada con la DIAN.",
        result: "Ventas, inventario y facturas en un solo sistema propio.",
      },
      {
        title: "Pymes y comercios",
        stack: "Siigo · DIAN · OpenAI",
        challenge: "Comercios pequeños con pedidos, inventario y atención manual.",
        did: "Módulos de pedidos, inventario y facturación con Siigo y la DIAN, y asistentes de atención con OpenAI.",
        result: "Procesos de venta y atención automatizados para cada comercio.",
      },
    ],
  },
];

export const ownProjects = [
  {
    name: "OpenClaw Platform",
    href: "https://github.com/alex2003e/manager-agents-whatsapp",
    status: "Código público",
    text: "Plataforma multi-tenant en NestJS con Clean Architecture, PostgreSQL con row-level security, JWT con refresh tokens rotativos y panel en Next.js con roles.",
  },
  {
    name: "JobFlow",
    status: "En construcción",
    text: "Tablero de postulaciones que lee Gmail y mueve cada tarjeta según la respuesta del reclutador. API en Java 21 y Spring Boot, front en Next.js y un servidor MCP para que un agente de IA lo opere.",
  },
  { name: "Bayonetta", status: "Agente de IA propio", text: "Agente sobre Hermes Agent y OpenRouter que revisa mis pull requests e historias de usuario." },
  {
    name: "PostGate · TurnosCO · PorcSync 360",
    status: "En desarrollo",
    text: "Contenido para redes con IA y aprobación humana, planificación de turnos con costo laboral y trazabilidad para granjas porcinas.",
  },
];

export const stack = [
  ["Backend", "NestJS, Node.js, TypeScript, Python (FastAPI, Flask, Django), C#; REST, gRPC, GraphQL, colas SQS y NATS"],
  ["Nube", "AWS Lambda, API Gateway, SAM, SQS, S3, DynamoDB, RDS, ECS; Terraform, Docker, GitHub Actions"],
  ["Datos", "PostgreSQL con row-level security, SQL Server, MongoDB, Redis; TypeORM, Prisma; ETL"],
  ["Integraciones", "Odoo, Zoho CRM y Desk, Sunrun, Palmetto, Siigo, DIAN, n8n, OpenAI"],
  ["Frontend", "React, Next.js, Tailwind CSS, TanStack Query"],
] as const;
