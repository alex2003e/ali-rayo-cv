// Contenido del portafolio v2. Solo cifras y hechos confirmados por Ali.

export const contact = {
  email: "alirayopuches@gmail.com",
  phone: "+57 313 661 9120",
  city: "Medellín, Colombia",
  github: "https://github.com/alex2003e",
  linkedin: "https://linkedin.com/in/ali-rayo",
  cv: "cv-ali-rayo-dic2026.pdf",
};

export type Stage = { year: string; title: string; place: string; text?: string; items?: string[]; tech?: string[]; hl?: boolean };

export const stages: Stage[] = [
  { year: "2020", title: "Técnico en Análisis y Desarrollo", place: "SENA", text: "Primeros sistemas y bases de datos. Aquí empezó todo." },
  { year: "2022", title: "Desarrollador backend", place: "Mercadeo Virtual", text: "APIs REST, microservicios y una migración de 10 años de datos: 5 lotes pasaron de 10–20 minutos a menos de 1.", tech: ["NestJS", "Python", "C#", "MongoDB"] },
  { year: "2022", title: "Freelance", place: "Hotel, restaurantes y pymes", text: "Software a la medida en C# y Laravel, y automatizaciones en Python para negocios reales.", tech: ["C#", "Laravel", "Python"] },
  { year: "2023", title: "Tecnólogo en Análisis y Desarrollo", place: "SENA", text: "Título de tecnólogo mientras trabajaba en producción." },
  { year: "2025", title: "Backend semi-senior", place: "Home Power Colombia", text: "Odoo, microservicios en NestJS, AWS serverless y la migración de 100.000+ registros de ventas.", tech: ["NestJS", "Odoo", "AWS Lambda", "n8n"], hl: true },
  {
    year: "Cursos",
    title: "Formación continua",
    place: "DevTalles · Udemy · Platzi",
    items: ["NestJS: Clean Architecture y microservicios", "Docker y Kubernetes", "Python, C#, PHP y Next.js"],
    tech: ["NestJS", "Docker", "Kubernetes"],
  },
  {
    year: "2026",
    title: "IA y modelos de lenguaje",
    place: "CertiProf · Anthropic Academy",
    items: ["AI Foundation Microcredential (AIFM™)", "Claude 101"],
    tech: ["Claude", "Anthropic"],
  },
  {
    year: "2026",
    title: "Agentes de IA en la práctica",
    place: "Proyectos propios y Home Power",
    items: ["Bowie: agente que apoya al QA con reportes y seguimiento de hallazgos", "Bayonetta: revisa pull requests e historias de usuario", "Servidores MCP para que un agente opere aplicaciones"],
    tech: ["MCP", "OpenRouter", "Discord"],
  },
];

export type FlowNode = { id: string; label: string; icon?: string; col: number; row: number; accent?: boolean };
export type Flow = { nodes: FlowNode[]; edges: [string, string][] };
export type Project = { title: string; tech: string[]; challenge: string; did: string; result: string; flow?: Flow };
export type Metric = { value?: number; text?: string; prefix?: string; suffix?: string; label: string };
export type Company = {
  id: string;
  name: string;
  role: string;
  dates: string;
  sector: string;
  summary: string;
  metrics: Metric[];
  feature?: "migration-hp" | "migration-mv";
  projects: Project[];
};

export const companies: Company[] = [
  {
    id: "home-power",
    name: "Home Power Colombia",
    role: "Desarrollador backend semi-senior",
    dates: "Jul 2025 – dic 2026",
    sector: "Energía solar",
    summary: "Odoo como plataforma central, microservicios en NestJS para las apps de ventas y clientes, y AWS serverless para lo que corre en segundo plano.",
    metrics: [
      { value: 100000, suffix: "+", label: "registros de ventas migrados a Odoo, con notas y comentarios" },
      { value: 200, suffix: " GB+", label: "de archivos adjuntos llevados a S3 y abiertos desde Odoo" },
      { value: 600, suffix: "+", label: "commits en módulos de Odoo a la medida" },
      { value: 50, suffix: "+", label: "módulos propios sobre los que opera la empresa" },
    ],
    feature: "migration-hp",
    projects: [
      {
        title: "Plataforma Odoo",
        tech: ["Odoo", "Python", "PostgreSQL", "NestJS"],
        challenge: "Ventas, equipos de campo y clientes necesitaban el mismo sistema: CRM solar y de agua, portales, mesa de ayuda, eCommerce y eLearning.",
        did: "Módulos a la medida (flujo Lead → Deal, tipo de compra en Water Solutions, validaciones de documentos de Sunrun) y un adaptador NestJS que recibe los deals por webhook y los crea en lote.",
        result: "Los deals ganados llegan solos a Odoo, sin digitarlos de nuevo.",
        flow: { nodes: [
          { id: "apps", label: "Apps de ventas", icon: "NestJS", col: 0, row: 0 },
          { id: "sun", label: "Documentos\nSunrun", col: 0, row: 1 },
          { id: "hook", label: "Webhook", col: 1, row: 0 },
          { id: "val", label: "Validaciones", col: 1, row: 1 },
          { id: "ad", label: "Adaptador\nen lote", icon: "NestJS", col: 2, row: 0 },
          { id: "odoo", label: "Odoo\n50+ módulos", icon: "Odoo", col: 3, row: 0, accent: true },
        ], edges: [["apps", "hook"], ["hook", "ad"], ["ad", "odoo"], ["sun", "val"], ["val", "odoo"]] },
      },
      {
        title: "QA asistido por IA con Bowie",
        tech: ["Discord", "Git"],
        challenge: "Los hallazgos de las pruebas quedaban dispersos y costaba hacerles seguimiento hasta el desarrollador responsable.",
        did: "Planeé junto al QA del equipo las pruebas que él ejecutaba y creé Bowie, un agente que genera los reportes y publica el seguimiento de los hallazgos en Discord y como comentarios en Git.",
        result: "Cada hallazgo llega al responsable con su contexto y su seguimiento queda publicado.",
        flow: { nodes: [
          { id: "plan", label: "Plan de\npruebas", col: 0, row: 1 },
          { id: "qa", label: "Pruebas\ndel QA", col: 1, row: 1 },
          { id: "bowie", label: "Bowie\nagente de IA", col: 2, row: 1, accent: true },
          { id: "rep", label: "Reporte", col: 3, row: 0 },
          { id: "dc", label: "Discord", icon: "Discord", col: 3, row: 1 },
          { id: "git", label: "Comentario\nen Git", icon: "Git", col: 3, row: 2 },
        ], edges: [["plan", "qa"], ["qa", "bowie"], ["bowie", "rep"], ["bowie", "dc"], ["bowie", "git"]] },
      },
      {
        title: "App de clientes",
        tech: ["NestJS", "gRPC", "TypeORM", "PostgreSQL"],
        challenge: "La app debía agendar visitas consultando varios microservicios a la vez.",
        did: "Endpoints de agendamiento en el BFF, disponibilidad con hora local y una regla especial cuando faltan menos de 48 horas, y el contrato ligado a citas, ventas y suscripciones.",
        result: "Los clientes agendan y reagendan sus visitas desde la app.",
        flow: { nodes: [
          { id: "app", label: "App de\nclientes", col: 0, row: 1 },
          { id: "bff", label: "BFF", icon: "NestJS", col: 1, row: 1, accent: true },
          { id: "ag", label: "Agenda\n(regla 48 h)", icon: "gRPC", col: 2, row: 0 },
          { id: "ve", label: "Ventas", icon: "gRPC", col: 2, row: 1 },
          { id: "su", label: "Suscripciones", icon: "gRPC", col: 2, row: 2 },
          { id: "db", label: "Contrato\nligado", icon: "PostgreSQL", col: 3, row: 1 },
        ], edges: [["app", "bff"], ["bff", "ag"], ["bff", "ve"], ["bff", "su"], ["ag", "db"], ["ve", "db"], ["su", "db"]] },
      },
      {
        title: "Identidad y seguridad",
        tech: ["NestJS", "DynamoDB", "JWT", "OpenTelemetry"],
        challenge: "Todas las aplicaciones comparten autenticación, usuarios y roles.",
        did: "Bloqueo de cuentas por intentos fallidos con su restablecimiento, validación de usuarios y trazabilidad con OpenTelemetry.",
        result: "Cuentas protegidas frente a fuerza bruta y cada llamada entre microservicios se puede rastrear.",
        flow: { nodes: [
          { id: "apps", label: "Todas las\napps", col: 0, row: 1 },
          { id: "auth", label: "Servicio de\nidentidad", icon: "NestJS", col: 1, row: 1 },
          { id: "jwt", label: "Sesión", icon: "JWT", col: 2, row: 0 },
          { id: "lock", label: "Bloqueo por\nintentos", col: 2, row: 1, accent: true },
          { id: "otel", label: "Trazas", icon: "OpenTelemetry", col: 2, row: 2 },
          { id: "ddb", label: "Usuarios\ny roles", icon: "DynamoDB", col: 3, row: 1 },
        ], edges: [["apps", "auth"], ["auth", "jwt"], ["auth", "lock"], ["auth", "otel"], ["lock", "ddb"], ["jwt", "ddb"]] },
      },
      {
        title: "Cotizador, firma y comisiones",
        tech: ["NestJS", "AWS SAM", "AWS Lambda", "Amazon SQS"],
        challenge: "Cotizar, firmar y calcular comisiones eran pasos separados.",
        did: "Comisión híbrida y EPC sugerido, firma del contrato en PDF con tokens, y una Lambda que procesa comisiones desde una cola SQS.",
        result: "El cliente firma desde un enlace y las comisiones se calculan en cola, sin bloquear la venta.",
        flow: { nodes: [
          { id: "q", label: "Cotizador\nsolar", icon: "NestJS", col: 0, row: 0 },
          { id: "f", label: "Firma del\ncontrato", col: 1, row: 0 },
          { id: "sqs", label: "Cola de\ncomisiones", icon: "Amazon SQS", col: 2, row: 0 },
          { id: "l", label: "Lambda", icon: "AWS Lambda", col: 3, row: 0, accent: true },
          { id: "s3", label: "Soportes", icon: "Amazon S3", col: 3, row: 1 },
        ], edges: [["q", "f"], ["f", "sqs"], ["sqs", "l"], ["l", "s3"]] },
      },
    ],
  },
  {
    id: "mercadeo-virtual",
    name: "Mercadeo Virtual",
    role: "Desarrollador backend",
    dates: "Jun 2022 – ene 2025",
    sector: "Mercadeo",
    summary: "APIs y microservicios para equipos internos y clientes, y la migración de diez años de información sin detener la operación.",
    metrics: [
      { text: "<1 min", label: "para procesar 5 lotes que antes tomaban de 10 a 20 minutos" },
      { value: 50, suffix: "", label: "tablas por lote: 20 principales y 30 maestras" },
      { value: 15, suffix: "", label: "APIs REST como máximo en un año (entre 10 y 15)" },
      { value: 11, suffix: "", label: "microservicios: 5 desde cero y 6 evolucionados" },
    ],
    feature: "migration-mv",
    projects: [
      {
        title: "APIs y microservicios",
        tech: ["NestJS", "Node.js", "C#", "FastAPI", "Django", "Flask"],
        challenge: "Equipos internos y clientes necesitaban integrarse con los datos de la empresa.",
        did: "Entre 10 y 15 APIs REST; 5 microservicios desde cero y 6 evolucionados.",
        result: "Más de 20 APIs REST en producción a lo largo de mi carrera, contando las de Home Power.",
        flow: { nodes: [
          { id: "in", label: "Equipos\ninternos", col: 0, row: 0 },
          { id: "cl", label: "Clientes", col: 0, row: 1 },
          { id: "api", label: "10–15 APIs\nREST", icon: "NestJS", col: 1, row: 0, accent: true },
          { id: "ms1", label: "5 servicios\nnuevos", icon: "Node.js", col: 2, row: 0 },
          { id: "ms2", label: "6 servicios\nevolucionados", icon: "C#", col: 2, row: 1 },
          { id: "db", label: "Datos", icon: "MongoDB", col: 3, row: 0 },
        ], edges: [["in", "api"], ["cl", "api"], ["api", "ms1"], ["api", "ms2"], ["ms1", "db"], ["ms2", "db"]] },
      },
    ],
  },
  {
    id: "freelance",
    name: "Freelance",
    role: "Desarrollador backend",
    dates: "2022 – jul 2025",
    sector: "Hotel, restaurantes y pymes",
    summary: "Software a la medida para negocios que necesitaban vender, controlar inventario y facturar.",
    metrics: [],
    projects: [
      {
        title: "Hotel y restaurante",
        tech: ["C#"],
        challenge: "El negocio necesitaba vender, controlar inventario y facturar electrónicamente.",
        did: "Software de gestión propio en C#: punto de venta, inventarios y facturación electrónica integrada con la DIAN.",
        result: "Ventas, inventario y facturas en un solo sistema propio.",
        flow: { nodes: [
          { id: "pos", label: "Punto de\nventa", icon: "C#", col: 0, row: 0 },
          { id: "inv", label: "Inventario", icon: "C#", col: 1, row: 0 },
          { id: "fac", label: "Factura\nelectrónica", col: 2, row: 0 },
          { id: "dian", label: "DIAN", col: 3, row: 0, accent: true },
        ], edges: [["pos", "inv"], ["inv", "fac"], ["fac", "dian"]] },
      },
      {
        title: "Pymes y comercios",
        tech: ["PHP", "Laravel", "Python"],
        challenge: "Comercios pequeños con pedidos, inventario y reportes de ventas que se cargaban a mano en su software contable.",
        did: "Sistemas a la medida en PHP con Laravel para pedidos, inventario y facturación, y automatizaciones en Python que suben los reportes de ventas a plataformas como Siigo y Loggro.",
        result: "Los reportes de ventas llegan solos a la plataforma contable de cada comercio, sin cargarlos a mano.",
        flow: { nodes: [
          { id: "app", label: "Sistema a\nla medida", icon: "Laravel", col: 0, row: 0 },
          { id: "ven", label: "Ventas del\ndía", icon: "PHP", col: 1, row: 0 },
          { id: "bot", label: "Automatización", icon: "Python", col: 2, row: 0 },
          { id: "siigo", label: "Siigo", col: 3, row: 0, accent: true },
          { id: "log", label: "Loggro", col: 3, row: 1, accent: true },
        ], edges: [["app", "ven"], ["ven", "bot"], ["bot", "siigo"], ["bot", "log"]] },
      },
    ],
  },
];

export const ownProjects = [
  {
    name: "OpenClaw Platform",
    href: "https://github.com/alex2003e/manager-agents-whatsapp",
    status: "Código público",
    tech: ["NestJS", "PostgreSQL", "JWT", "Next.js"],
    text: "Plataforma multi-tenant con Clean Architecture, PostgreSQL con row-level security, refresh tokens rotativos y panel con roles.",
  },
  {
    name: "JobFlow",
    status: "En construcción",
    tech: ["Java", "Next.js", "PostgreSQL", "MCP"],
    text: "Tablero de postulaciones que lee Gmail y mueve cada tarjeta según la respuesta del reclutador. API en Java 21 y Spring Boot, y un servidor MCP para que un agente de IA lo opere.",
  },
  { name: "Bayonetta", status: "Agente de IA propio", tech: ["OpenRouter", "GitHub"], text: "Agente sobre Hermes Agent y OpenRouter que revisa mis pull requests e historias de usuario." },
  {
    name: "PostGate · TurnosCO · PorcSync 360",
    status: "En desarrollo",
    tech: [],
    text: "Contenido para redes con IA y aprobación humana, planificación de turnos con costo laboral y trazabilidad para granjas porcinas.",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Lenguajes y frameworks", items: ["TypeScript", "NestJS", "Node.js", "Python", "FastAPI", "Django", "Flask", "C#", "PHP"] },
  { group: "AWS y nube", items: ["AWS Lambda", "API Gateway", "Amazon SQS", "Amazon S3", "DynamoDB", "Amazon RDS", "Amazon ECS", "AWS SAM", "Terraform", "Docker", "GitHub Actions"] },
  { group: "Datos y comunicación", items: ["PostgreSQL", "MongoDB", "SQL Server", "Redis", "Prisma", "TypeORM", "gRPC", "GraphQL", "NATS"] },
  { group: "Integraciones e IA", items: ["Odoo", "Zoho", "n8n", "Claude", "MCP", "OpenRouter", "Stripe", "Twilio", "WhatsApp"] },
  { group: "Calidad y observabilidad", items: ["Jest", "OpenTelemetry", "Swagger", "JWT", "Git"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query"] },
];
