// Proyectos en Home Power Colombia (repos privados de la empresa).
// Fuente: README de cada repositorio y commits de Ali (cuenta aliRayo).
// Los ejemplos usan datos ficticios y nombres simplificados.

// Tipos de nodo del diagrama: user, svc, data, ext, cloud.
// Un carril es una lista de nodos; { fan: [...] } dibuja varios nodos en paralelo.

export const companyUi = {
  title: { es: 'Proyectos en empresas', en: 'Work at companies' },
  sub: {
    es: 'Sistemas reales que construí y mantengo como empleado. Los repositorios son privados; aquí está qué hace cada sistema y qué parte hice yo.',
    en: 'Real systems I built and maintain as an employee. The repositories are private; here is what each system does and which part I built.',
  },
  companies: [
    { id: 'homepower', name: 'Home Power Colombia', when: { es: 'Jul 2025 – dic 2026 · energía solar', en: 'Jul 2025 – Dec 2026 · solar energy' } },
    { id: 'mv', name: 'Mercadeo Virtual', when: { es: 'Jun 2022 – Ene 2025 · mercadeo', en: 'Jun 2022 – Jan 2025 · marketing' } },
  ],
  chartTitle: { es: 'Mis commits por sistema en Home Power', en: 'My commits per system at Home Power' },
  chartNote: {
    es: 'Commits en las ramas principales de los repositorios de la empresa, según la búsqueda de GitHub. Cifras redondeadas hacia abajo.',
    en: 'Commits on the main branches of the company repositories, per GitHub search. Rounded down.',
  },
  did: { es: 'Lo que hice', en: 'What I built' },
  how: { es: 'Cómo funciona', en: 'How it works' },
  example: { es: 'Ejemplo práctico', en: 'Worked example' },
  exampleNote: { es: 'Datos ficticios y nombres simplificados.', en: 'Fictional data and simplified names.' },
  live: { es: 'Ver en línea', en: 'See it live' },
  liveNote: { es: 'Es una herramienta interna: el enlace abre la pantalla de acceso.', en: 'It’s an internal tool: the link opens the sign-in screen.' },
  privateNote: { es: 'Código privado de la empresa. Puedo explicarlo a fondo en una entrevista.', en: 'Private company code. Happy to walk through it in an interview.' },
};

export const companyProjects = [
  {
    co: 'homepower', id: 'hp-odoo', size: 'full', commits: 680,
    title: { es: 'Plataforma Odoo', en: 'Odoo platform' },
    tag: { es: 'Mi mayor aporte', en: 'My biggest contribution' },
    short: {
      es: 'El sistema central de la empresa: más de 50 módulos a la medida para CRM solar y de agua, portales, mesa de ayuda, eCommerce con citas y eLearning.',
      en: 'The company’s core system: 50+ custom modules for solar and water CRM, portals, help desk, eCommerce with appointments and eLearning.',
    },
    intro: {
      es: 'Home Power opera sobre Odoo. Los asesores venden, los equipos de campo atienden y los clientes siguen su proyecto desde portales, todo en la misma plataforma. Mi trabajo fue extenderla y conectarla con el resto de sistemas.',
      en: 'Home Power runs on Odoo. Sales reps sell, field teams deliver and customers follow their project in portals, all on the same platform. My job was to extend it and connect it to the other systems.',
    },
    points: [
      { es: 'Más de 600 commits en los módulos personalizados: entre otros, el flujo Lead → Deal y el tipo de compra en productos de Water Solutions, y las validaciones de documentos de Sunrun.', en: '600+ commits on the custom modules, including the Lead → Deal flow and purchase type on Water Solutions products, and Sunrun document validations.' },
      { es: 'Adaptador en NestJS con Clean Architecture: recibe por webhook los deals de ventas, crea registros en lote, procesa grandes volúmenes y gestiona citas y recursos sobre una conexión SSL a Odoo.', en: 'NestJS adapter with Clean Architecture: receives sales deals by webhook, creates records in bulk, handles large volumes and manages appointments and resources over an SSL connection to Odoo.' },
      { es: 'Servicio serverless en Python (AWS SAM y Lambda) que entrega URLs prefirmadas de S3 para abrir desde Odoo los documentos migrados de Zoho CRM y Zoho Desk, sin guardarlos dentro de Odoo.', en: 'Serverless Python service (AWS SAM and Lambda) that issues pre-signed S3 URLs so Odoo can open documents migrated from Zoho CRM and Zoho Desk without storing them inside Odoo.' },
    ],
    stack: ['Python', 'Odoo', 'PostgreSQL', 'NestJS', 'AWS Lambda', 'S3', 'Zoho CRM', 'Sunrun'],
    url: 'https://odoo.homeprimehub.com/en/web/login',
    diagram: [
      [
        { t: { es: 'Apps de ventas', en: 'Sales apps' }, k: 'user' },
        { t: { es: 'Adaptador', en: 'Adapter' }, s: 'NestJS · webhook', k: 'svc', mine: true },
        { t: 'Odoo', s: { es: '50+ módulos', en: '50+ modules' }, k: 'svc', mine: true },
        { fan: [
          { t: { es: 'Portal de clientes', en: 'Customer portal' }, k: 'user' },
          { t: { es: 'Equipos de campo', en: 'Field teams' }, k: 'user' },
          { t: 'eCommerce', k: 'user' },
        ] },
      ],
      [
        { t: 'Odoo', s: { es: 'pide un documento', en: 'asks for a file' }, k: 'svc' },
        { t: 'Lambda', s: { es: 'Python · URL prefirmada', en: 'Python · pre-signed URL' }, k: 'cloud', mine: true },
        { t: 'S3', s: { es: 'archivos de Zoho', en: 'Zoho files' }, k: 'data' },
      ],
    ],
    example: {
      title: { es: 'Un deal ganado llega a Odoo', en: 'A won deal reaches Odoo' },
      steps: [
        { es: 'Ventas cierra el deal de un sistema de agua y la app envía el webhook.', en: 'Sales closes a water-system deal and the app sends the webhook.' },
        { es: 'El adaptador valida el cuerpo y, si llegan muchos a la vez, los crea en lote.', en: 'The adapter validates the body and, if many arrive at once, creates them in bulk.' },
        { es: 'Odoo convierte el lead en deal con su tipo de compra y agenda la visita técnica.', en: 'Odoo turns the lead into a deal with its purchase type and books the site visit.' },
        { es: 'El cliente abre su contrato antiguo desde el portal: Odoo pide a la Lambda un enlace que vence en minutos.', en: 'The customer opens an old contract from the portal: Odoo asks the Lambda for a link that expires in minutes.' },
      ],
      code: `POST /webhooks/deals
{ "deal": "D-1042", "stage": "won", "line": "water-solutions" }
→ 202 Accepted  · enviado a Odoo

GET /files/sign?key=zoho/D-1042/contrato.pdf
→ 200 { "url": "https://…s3…/contrato.pdf?X-Amz-Expires=300" }`,
    },
  },
  {
    co: 'homepower', id: 'hp-quote', commits: 170,
    title: { es: 'Cotizador solar y firma de contratos', en: 'Solar quoting and contract signing' },
    tag: { es: 'En producción', en: 'In production' },
    short: { es: 'Cotiza el sistema solar, calcula la comisión y genera el contrato en PDF para firma digital.', en: 'Quotes the solar system, works out the commission and generates the PDF contract for e-signature.' },
    intro: {
      es: 'El asesor arma la cotización con productos y atributos; el sistema calcula precios y comisiones y genera el contrato que el cliente firma desde un enlace.',
      en: 'The rep builds the quote from products and attributes; the system works out prices and commissions and generates the contract the customer signs from a link.',
    },
    points: [
      { es: 'Cálculo de la comisión híbrida y del EPC sugerido, con nuevos campos en los DTOs y en la lógica de cálculo.', en: 'Hybrid commission and suggested EPC calculations, with new fields in the DTOs and the calculation logic.' },
      { es: 'Flujo de firma: validación de los tokens de firma, inserción de la firma en el PDF y respuesta al firmar.', en: 'Signing flow: signature-token validation, embedding the signature in the PDF and the signing response.' },
      { es: 'Mejor registro de errores en la generación de documentos.', en: 'Better error logging when generating documents.' },
    ],
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL', 'PDF'],
    url: 'https://cotizador1.hpowerco.com/',
    diagram: [[
      { t: { es: 'Asesor', en: 'Sales rep' }, k: 'user' },
      { t: { es: 'Cotizador', en: 'Quoting app' }, k: 'user' },
      { t: 'API', s: { es: 'precios y comisión', en: 'pricing and commission' }, k: 'svc', mine: true },
      { t: { es: 'Contrato PDF', en: 'PDF contract' }, s: { es: 'enlace con token', en: 'token link' }, k: 'svc', mine: true },
      { t: { es: 'Cliente firma', en: 'Customer signs' }, k: 'user' },
    ]],
    example: {
      title: { es: 'Cotizar y firmar', en: 'Quote and sign' },
      steps: [
        { es: 'El asesor envía la cotización: la API devuelve el total, la comisión y el EPC sugerido.', en: 'The rep submits the quote: the API returns the total, the commission and the suggested EPC.' },
        { es: 'El cliente recibe un enlace con token; si el token venció, la firma se rechaza.', en: 'The customer gets a token link; if the token has expired, the signature is rejected.' },
      ],
      code: `POST /quotes
{ "system_kw": 6.4, "panels": 16, "financing": "loan" }
→ 201 { "total": 98000000, "commission": "hybrid", "epc_suggested": 3.1 }

POST /contracts/sign
→ 401 { "error": "signature token expired" }`,
    },
  },
  {
    co: 'homepower', id: 'hp-app', commits: 220,
    title: { es: 'App HomePower Solutions', en: 'HomePower Solutions app' },
    tag: { es: 'Microservicios', en: 'Microservices' },
    short: { es: 'Un BFF que orquesta agendamiento, ventas, perfiles, precios y catálogo para la app de clientes.', en: 'A BFF orchestrating scheduling, sales, profiles, pricing and catalog for the customer app.' },
    intro: {
      es: 'La app de clientes habla con un solo Backend for Frontend, que reparte cada petición entre microservicios NestJS con Clean Architecture.',
      en: 'The customer app talks to a single Backend for Frontend, which routes each request to NestJS microservices built with Clean Architecture.',
    },
    points: [
      { es: 'Endpoints de agendamiento en el BFF: crear, consultar y reagendar citas.', en: 'Scheduling endpoints in the BFF: create, look up and reschedule appointments.' },
      { es: 'Disponibilidad con post-procesamiento de horarios, manejo de hora local y una regla especial cuando faltan menos de 48 horas para la cita.', en: 'Availability with slot post-processing, local-time handling and a special rule when the appointment is less than 48 hours away.' },
      { es: 'Soporte del identificador de contrato en suscripciones, citas y ventas.', en: 'Contract ID support across subscriptions, appointments and sales.' },
    ],
    stack: ['NestJS', 'Clean Architecture', 'TypeORM', 'PostgreSQL', 'gRPC', 'BFF'],
    diagram: [[
      { t: { es: 'App de clientes', en: 'Customer app' }, k: 'user' },
      { t: 'BFF', s: 'NestJS', k: 'svc', mine: true },
      { fan: [
        { t: { es: 'Agendamiento', en: 'Scheduling' }, k: 'svc', mine: true },
        { t: { es: 'Ventas', en: 'Sales' }, k: 'svc', mine: true },
        { t: { es: 'Perfiles', en: 'Profiles' }, k: 'svc' },
        { t: { es: 'Precios y catálogo', en: 'Pricing and catalog' }, k: 'svc' },
      ] },
      { t: 'PostgreSQL', k: 'data' },
    ]],
    example: {
      title: { es: 'Reagendar una visita', en: 'Rescheduling a visit' },
      steps: [
        { es: 'La app pide la disponibilidad; el servicio quita los horarios que ya pasaron o que chocan.', en: 'The app asks for availability; the service removes slots that are past or clash.' },
        { es: 'El cliente elige otro horario y el BFF reagenda la cita ligada a su contrato.', en: 'The customer picks another slot and the BFF reschedules the appointment tied to their contract.' },
      ],
      code: `GET /bff/scheduling/availability?service=maintenance&date=2026-12-10
→ 200 ["08:00", "10:00", "14:00"]

PATCH /bff/scheduling/appointments/A-77/reschedule
{ "slot": "2026-12-10T10:00-05:00", "contract_id": "C-310" }
→ 200 { "status": "rescheduled" }`,
    },
  },
  {
    co: 'homepower', id: 'hp-identity', commits: 210,
    title: { es: 'Identidad y seguridad', en: 'Identity and security' },
    tag: { es: 'Compartido', en: 'Shared service' },
    short: { es: 'Autenticación, usuarios, roles y autorización para todas las aplicaciones de la empresa.', en: 'Authentication, users, roles and authorization for every company application.' },
    intro: {
      es: 'Tres servicios NestJS que comparten todas las aplicaciones: autenticación, gestión de usuarios, grupos y roles, y autorización. Se comunican por gRPC y se despliegan con Docker y Terraform.',
      en: 'Three NestJS services shared by every application: authentication, user, group and role management, and authorization. They talk over gRPC and ship with Docker and Terraform.',
    },
    points: [
      { es: 'Bloqueo de cuentas por intentos fallidos de inicio de sesión, con lógica de restablecimiento.', en: 'Account lockout after failed sign-in attempts, with reset logic.' },
      { es: 'Registro y trazabilidad con OpenTelemetry.', en: 'Logging and tracing with OpenTelemetry.' },
      { es: 'Validación de usuarios con códigos de respuesta y ajustes en la comunicación entre microservicios.', en: 'User validation with response codes and fixes to inter-service communication.' },
    ],
    stack: ['NestJS', 'TypeORM', 'DynamoDB', 'gRPC', 'JWT', 'OAuth', 'OpenTelemetry', 'Docker', 'Terraform'],
    diagram: [[
      { t: { es: 'Aplicaciones', en: 'Applications' }, k: 'user' },
      { t: 'Auth', s: 'JWT · OAuth', k: 'svc', mine: true },
      { t: { es: 'Usuarios', en: 'Users' }, s: 'gRPC', k: 'svc', mine: true },
      { t: 'DynamoDB', k: 'data' },
    ]],
    example: {
      title: { es: 'Intentos fallidos', en: 'Failed attempts' },
      steps: [
        { es: 'Cada contraseña errada suma un intento.', en: 'Each wrong password adds an attempt.' },
        { es: 'Al llegar al límite configurado, la cuenta se bloquea y la traza queda en OpenTelemetry.', en: 'At the configured limit the account locks and the trace lands in OpenTelemetry.' },
      ],
      code: `POST /auth/login  → 401  #1
POST /auth/login  → 401  #2
…
POST /auth/login  → 423 { "error": "account locked" }
trace: auth.login → users.validate (gRPC) → lockout`,
    },
  },
  {
    co: 'homepower', id: 'hp-sales', commits: 60,
    title: 'Sales Tool',
    tag: { es: 'Herramienta interna', en: 'Internal tool' },
    short: { es: 'Backend de la herramienta comercial de los asesores: leads, cotizaciones y referidos.', en: 'Backend for the reps’ sales tool: leads, quotes and referrals.' },
    intro: {
      es: 'La herramienta donde los asesores gestionan sus leads, cotizaciones y referidos.',
      en: 'The tool where reps manage their leads, quotes and referrals.',
    },
    points: [
      { es: 'Búsqueda y filtrado por estado y por fecha, en las consultas y los DTOs.', en: 'Search and filtering by status and date, in queries and DTOs.' },
      { es: 'Pruebas unitarias de los servicios de administración, cotizaciones, leads y referidos.', en: 'Unit tests for the admin, quote, lead and referral services.' },
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Jest'],
    url: 'https://salestools.development.hpowerco.com/auth',
    diagram: [[
      { t: { es: 'Asesor', en: 'Sales rep' }, k: 'user' },
      { t: { es: 'Filtros', en: 'Filters' }, s: { es: 'estado · fecha', en: 'status · date' }, k: 'svc', mine: true },
      { t: 'API', s: 'NestJS · Jest', k: 'svc', mine: true },
      { t: 'PostgreSQL', k: 'data' },
    ]],
    example: {
      title: { es: 'Leads abiertos del mes', en: 'This month’s open leads' },
      steps: [{ es: 'El asesor filtra por estado y rango de fechas.', en: 'The rep filters by status and date range.' }],
      code: `GET /leads?status=open&from=2026-11-01&to=2026-11-30
→ 200 [ { "id": "L-881", "status": "open" }, { "id": "L-902", "status": "open" } ]`,
    },
  },
  {
    co: 'homepower', id: 'hp-commissions', commits: 40,
    title: { es: 'Comisiones de ventas', en: 'Sales commissions' },
    tag: 'Serverless',
    short: { es: 'Calcula y sincroniza las comisiones de los asesores con Sunrun y Odoo.', en: 'Calculates and syncs rep commissions with Sunrun and Odoo.' },
    intro: {
      es: 'Servicios que reciben eventos de venta, calculan comisiones y las llevan a la base de datos y a Odoo.',
      en: 'Services that take sales events, calculate commissions and push them to the database and to Odoo.',
    },
    points: [
      { es: 'La Lambda pasó a procesar las solicitudes desde una cola SQS, y configuré la red (VPC) entre la Lambda y S3.', en: 'Moved the Lambda to process requests from an SQS queue, and set up the network (VPC) between the Lambda and S3.' },
      { es: 'Adaptador en NestJS que propaga el responsable del lead al microservicio de ventas y actualiza el estado de las cotizaciones.', en: 'NestJS adapter that propagates the lead owner to the sales microservice and updates quote status.' },
    ],
    stack: ['AWS SAM', 'Lambda', 'SQS', 'RDS PostgreSQL', 'NestJS', 'Sunrun API'],
    diagram: [[
      { t: { es: 'Evento de venta', en: 'Sale event' }, k: 'ext' },
      { t: 'SQS', k: 'cloud' },
      { t: 'Lambda', s: { es: 'cálculo', en: 'calculation' }, k: 'cloud', mine: true },
      { t: 'PostgreSQL', k: 'data' },
      { t: 'Odoo', k: 'svc' },
    ]],
    example: {
      title: { es: 'Un mensaje en la cola', en: 'One queued message' },
      steps: [{ es: 'Si llegan cien ventas juntas, la cola las entrega de a poco y ninguna se pierde.', en: 'If a hundred sales arrive at once, the queue hands them over gradually and none are lost.' }],
      code: `SQS  commissions-dev
{ "sale": "S-5521", "rep": "R-14", "event": "commission.calculate" }
→ Lambda  OK · comisión guardada · enviada a Odoo`,
    },
  },
  {
    co: 'homepower', id: 'hp-infra', commits: 20,
    title: { es: 'Infraestructura como código', en: 'Infrastructure as code' },
    tag: 'Terraform',
    short: { es: 'Ajustes a la infraestructura AWS de la empresa, gestionada por completo con Terraform.', en: 'Changes to the company’s AWS infrastructure, fully managed with Terraform.' },
    intro: {
      es: 'Toda la infraestructura AWS vive en Terraform: los servicios solo publican su artefacto sobre recursos que ya existen.',
      en: 'All AWS infrastructure lives in Terraform: services only publish their artifact onto resources that already exist.',
    },
    points: [
      { es: 'Colas SQS con nombre configurable por ambiente.', en: 'SQS queues with names set per environment.' },
      { es: 'Ajustes de variables de despliegue de los servicios de Odoo.', en: 'Deployment variable changes for the Odoo services.' },
    ],
    stack: ['Terraform', 'ECS Fargate', 'API Gateway', 'RDS', 'SQS', 'GitHub Actions'],
    diagram: [[
      { t: 'GitHub Actions', k: 'ext' },
      { t: 'Terraform', k: 'svc', mine: true },
      { fan: [
        { t: 'dev', k: 'cloud' },
        { t: 'prod', k: 'cloud' },
      ] },
    ]],
    example: {
      title: { es: 'Una cola por ambiente', en: 'One queue per environment' },
      steps: [{ es: 'El mismo código crea la cola correcta en cada ambiente.', en: 'The same code creates the right queue in each environment.' }],
      code: `resource "aws_sqs_queue" "commissions" {
  name = "commissions-\${var.environment}"
}`,
    },
  },
];

// Diagramas y ejemplos para los proyectos personales con código.
export const personalExtras = {
  openclaw: {
    diagram: [[
      { t: 'Next.js', s: { es: 'panel por rol', en: 'role-based panel' }, k: 'user' },
      { t: 'API', s: 'NestJS · JWT', k: 'svc', mine: true },
      { t: 'PostgreSQL', s: 'row-level security', k: 'data', mine: true },
    ]],
    example: {
      title: { es: 'Dos clientes, una tabla', en: 'Two clients, one table' },
      steps: [
        { es: 'Cada petición fija el tenant de la sesión en la base de datos.', en: 'Each request sets the session’s tenant in the database.' },
        { es: 'La política de PostgreSQL filtra las filas: aunque el código olvide el WHERE, un cliente no ve los datos de otro.', en: 'The PostgreSQL policy filters rows: even if the code forgets the WHERE, one client can’t see another’s data.' },
      ],
      code: `CREATE POLICY tenant_isolation ON products
  USING (tenant_id = current_setting('app.tenant_id')::uuid);

SET app.tenant_id = 'forno-doro';
SELECT count(*) FROM products;   -- forno-doro only`,
    },
  },
  migration: {
    diagram: [[
      { t: 'SQL Server', s: { es: '10 años', en: '10 years' }, k: 'data' },
      { t: 'ETL', s: { es: 'Python · lotes', en: 'Python · batches' }, k: 'svc', mine: true },
      { t: 'MongoDB', k: 'data' },
      { t: { es: 'Monitoreo', en: 'Monitoring' }, s: { es: 'Docker · correo', en: 'Docker · email' }, k: 'svc', mine: true },
    ]],
    example: {
      title: { es: 'Un lote que falla', en: 'A failing batch' },
      steps: [
        { es: 'Un lote de 150 registros falla por un dato corrupto.', en: 'A 150-record batch fails on a corrupt value.' },
        { es: 'El monitoreo lanza un contenedor que re-migra solo ese lote: menos de 1 minuto en vez de 10.', en: 'Monitoring launches a container that re-migrates just that batch: under 1 minute instead of 10.' },
      ],
      code: `batch 4812 · 25 tables · 150 rows   → ERROR
remigrate --batch 4812              → OK in 48 s
fails again                          → email to the team`,
    },
  },
  upload: {
    diagram: [[
      { t: { es: 'Cualquier sistema', en: 'Any system' }, k: 'user' },
      { t: 'Upload File MS', s: { es: 'valida tipo y tamaño', en: 'checks type and size' }, k: 'svc', mine: true },
      { t: 'AWS S3', k: 'data' },
    ]],
    example: {
      title: { es: 'Subir dos archivos', en: 'Uploading two files' },
      steps: [{ es: 'Un archivo de tipo no permitido se rechaza antes de tocar S3.', en: 'A disallowed file type is rejected before touching S3.' }],
      code: `curl -F "files=@factura.pdf" -F "files=@foto.jpg" /files/upload
→ 201 [ "s3://…/factura.pdf", "s3://…/foto.jpg" ]

curl -F "files=@script.exe" /files/upload
→ 400 { "error": "file type not allowed" }`,
    },
  },
};
