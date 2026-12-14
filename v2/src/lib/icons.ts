// Logos de tecnologías, resueltos en build a SVG en línea (sin peticiones extra).
// Fuentes: simple-icons (CC0), devicon (MIT) y aws-icons (MIT, íconos de arquitectura de AWS).
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import * as si from "simple-icons";

const require = createRequire(import.meta.url);
const file = (pkgPath: string) => readFileSync(require.resolve(pkgPath), "utf8");

type Source = { si: string } | { dev: string; fill?: string } | { aws: string };

const MAP: Record<string, Source> = {
  "NestJS": { si: "nestjs" },
  "Node.js": { si: "nodedotjs" },
  "TypeScript": { si: "typescript" },
  "JavaScript": { si: "javascript" },
  "Python": { si: "python" },
  "FastAPI": { si: "fastapi" },
  "Flask": { si: "flask" },
  "Django": { si: "django" },
  "C#": { dev: "devicon/icons/csharp/csharp-original.svg" },
  ".NET": { si: "dotnet" },
  "PHP": { si: "php" },
  "Java": { si: "openjdk" },
  "Laravel": { si: "laravel" },
  "AWS": { dev: "devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  "AWS Lambda": { aws: "aws-icons/icons/architecture-service/AWSLambda.svg" },
  "Amazon S3": { aws: "aws-icons/icons/architecture-service/AmazonSimpleStorageService.svg" },
  "Amazon SQS": { aws: "aws-icons/icons/architecture-service/AmazonSimpleQueueService.svg" },
  "DynamoDB": { aws: "aws-icons/icons/architecture-service/AmazonDynamoDB.svg" },
  "API Gateway": { aws: "aws-icons/icons/architecture-service/AmazonAPIGateway.svg" },
  "Amazon RDS": { aws: "aws-icons/icons/architecture-service/AmazonRDS.svg" },
  "Amazon ECS": { aws: "aws-icons/icons/architecture-service/AmazonElasticContainerService.svg" },
  "Amazon EC2": { aws: "aws-icons/icons/architecture-service/AmazonEC2.svg" },
  "AWS SAM": { aws: "aws-icons/icons/architecture-service/AWSServerlessApplicationRepository.svg" },
  "Amazon VPC": { aws: "aws-icons/icons/architecture-service/AmazonVirtualPrivateCloud.svg" },
  "Terraform": { si: "terraform" },
  "Docker": { si: "docker" },
  "Kubernetes": { si: "kubernetes" },
  "GitHub Actions": { si: "githubactions" },
  "Vercel": { si: "vercel" },
  "PostgreSQL": { si: "postgresql" },
  "MongoDB": { si: "mongodb" },
  "Redis": { si: "redis" },
  "MySQL": { si: "mysql" },
  "SQL Server": { dev: "devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg" },
  "Prisma": { si: "prisma" },
  "TypeORM": { si: "typeorm" },
  // El "original" de devicon trae el texto roto; se usa el "plain" con el turquesa de la marca.
  "gRPC": { dev: "devicon/icons/grpc/grpc-plain.svg", fill: "#00b5b2" },
  "GraphQL": { si: "graphql" },
  "NATS": { dev: "devicon/icons/nats/nats-original.svg" },
  "Odoo": { si: "odoo" },
  "Zoho": { si: "zoho" },
  "n8n": { si: "n8n" },
  "Claude": { si: "claude" },
  "Anthropic": { si: "anthropic" },
  "MCP": { si: "modelcontextprotocol" },
  "OpenRouter": { si: "openrouter" },
  "Ollama": { si: "ollama" },
  "React": { si: "react" },
  "Next.js": { si: "nextdotjs" },
  "Tailwind CSS": { si: "tailwindcss" },
  "TanStack Query": { si: "reactquery" },
  "OpenTelemetry": { si: "opentelemetry" },
  "Jest": { si: "jest" },
  "Swagger": { si: "swagger" },
  "JWT": { si: "jsonwebtokens" },
  "Discord": { si: "discord" },
  "Git": { si: "git" },
  "GitHub": { si: "github" },
  "Stripe": { si: "stripe" },
  "Twilio": { dev: "devicon/icons/twilio/twilio-original.svg" },
  "WhatsApp": { si: "whatsapp" },
};

const clean = (svg: string) =>
  svg
    .replace(/<\?xml[^>]*>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<svg\b([^>]*)>/, (_m, attrs: string) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, "")} aria-hidden="true" focusable="false">`);

// Los SVG de devicon y AWS usan ids genéricos ("a", "b") para sus degradados. Al insertar varios en la
// misma página chocan, y si el primero está en un panel oculto el degradado no se pinta (ícono en blanco).
// Se marcan con un token y cada uso recibe un prefijo único.
const TOKEN = "__ICON__";
const scopeIds = (svg: string) => {
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    svg = svg
      .replace(new RegExp(`(\\sid=")${esc}"`, "g"), `$1${TOKEN}${id}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, "g"), `url(#${TOKEN}${id})`)
      .replace(new RegExp(`(href=")#${esc}"`, "g"), `$1#${TOKEN}${id}"`);
  }
  return svg;
};
let uses = 0;

const cache = new Map<string, string | null>();

/** SVG listo para insertar, o null si la tecnología no tiene logo (se muestra como texto). */
export function iconSvg(name: string): string | null {
  const svg = baseSvg(name);
  return svg && svg.replaceAll(TOKEN, `i${++uses}-`);
}

function baseSvg(name: string): string | null {
  if (cache.has(name)) return cache.get(name)!;
  const src = MAP[name];
  let svg: string | null = null;
  if (src && "si" in src) {
    const key = "si" + src.si.charAt(0).toUpperCase() + src.si.slice(1);
    const icon = (si as Record<string, { path: string; hex: string } | undefined>)[key];
    if (icon) {
      const dark = ["000000", "191919", "181717"].includes(icon.hex.toUpperCase().replace("#", "").padStart(6, "0")) || icon.hex === "000000";
      const fill = dark ? "currentColor" : `#${icon.hex}`;
      svg = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="${fill}" d="${icon.path}"/></svg>`;
    }
  } else if (src && "dev" in src) {
    svg = scopeIds(clean(file(src.dev)));
    if (src.fill) svg = svg.replace("<svg", `<svg fill="${src.fill}"`);
  }
  else if (src && "aws" in src) svg = scopeIds(clean(file(src.aws)));
  cache.set(name, svg);
  return svg;
}
