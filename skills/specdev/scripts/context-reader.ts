import * as fs from "fs";
import * as path from "path";

interface ContextCard {
  techStack: string[];
  architecture: string;
  mainModules: string[];
  externalIntegrations: string[];
  testFramework: string;
  buildTool: string;
}

function readJsonFile(filePath: string): Record<string, unknown> | null {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(content) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function detectFramework(deps: Record<string, string>): string[] {
  const stack: string[] = [];
  const checks: [string, string][] = [
    ["next", "Next.js"],
    ["react", "React"],
    ["express", "Express"],
    ["fastify", "Fastify"],
    ["@nestjs/core", "NestJS"],
    ["koa", "Koa"],
    ["hapi", "Hapi"],
    ["prisma", "Prisma"],
    ["typeorm", "TypeORM"],
    ["sequelize", "Sequelize"],
    ["mongoose", "Mongoose"],
    ["redis", "Redis"],
    ["ioredis", "Redis"],
    ["pg", "PostgreSQL"],
    ["mysql2", "MySQL"],
    ["mongodb", "MongoDB"],
    ["axios", "Axios"],
    ["@aws-sdk/client-s3", "AWS S3"],
    ["nodemailer", "Nodemailer"],
    ["socket.io", "Socket.IO"],
  ];
  for (const [pkg, label] of checks) {
    if (deps[pkg]) stack.push(label);
  }
  return stack;
}

function detectTestFramework(deps: Record<string, string>): string {
  if (deps["vitest"]) return "Vitest";
  if (deps["jest"] || deps["@jest/core"]) return "Jest";
  if (deps["mocha"]) return "Mocha";
  if (deps["jasmine"]) return "Jasmine";
  return "Not detected";
}

function detectBuildTool(
  deps: Record<string, string>,
  scripts: Record<string, string>
): string {
  if (deps["typescript"] || deps["ts-node"]) return "tsc";
  if (deps["esbuild"]) return "esbuild";
  if (deps["vite"]) return "Vite";
  if (deps["webpack"]) return "webpack";
  if (scripts["build"]?.includes("bun")) return "Bun";
  return "Node.js (no build)";
}

function detectArchitecture(sourceDirs: string[]): string {
  const flat = sourceDirs.join(" ").toLowerCase();
  if (flat.includes("controller") && flat.includes("service") && flat.includes("repositor"))
    return "MVC / Layered (Controller → Service → Repository)";
  if (flat.includes("domain") && flat.includes("application") && flat.includes("infrastructure"))
    return "Hexagonal / Clean Architecture";
  if (flat.includes("feature") || flat.includes("module"))
    return "Feature-based / Modular";
  if (flat.includes("controller") && flat.includes("service"))
    return "MVC (Controller → Service)";
  return "Not detected — verify manually";
}

function listSourceDirs(projectRoot: string): string[] {
  const candidates = ["src", "app", "lib", "packages", "modules", "api"];
  const found: string[] = [];
  for (const candidate of candidates) {
    const full = path.join(projectRoot, candidate);
    if (fs.existsSync(full) && fs.statSync(full).isDirectory()) {
      try {
        const sub = fs.readdirSync(full).filter((f) =>
          fs.statSync(path.join(full, f)).isDirectory()
        );
        found.push(...sub.map((s) => `${candidate}/${s}`));
      } catch {
        found.push(candidate);
      }
    }
  }
  return found;
}

function detectExternalIntegrations(
  allDeps: Record<string, string>
): string[] {
  const integrations: string[] = [];
  const checks: [string, string][] = [
    ["pg", "PostgreSQL"],
    ["mysql2", "MySQL"],
    ["mongodb", "MongoDB"],
    ["redis", "Redis"],
    ["ioredis", "Redis"],
    ["@aws-sdk/client-s3", "AWS S3"],
    ["@aws-sdk/client-ses", "AWS SES"],
    ["nodemailer", "SMTP/Email"],
    ["twilio", "Twilio (SMS)"],
    ["stripe", "Stripe"],
    ["@sendgrid/mail", "SendGrid"],
    ["socket.io", "WebSocket (Socket.IO)"],
    ["bull", "Bull Queue"],
    ["bullmq", "BullMQ"],
    ["amqplib", "RabbitMQ"],
    ["kafkajs", "Kafka"],
    ["firebase-admin", "Firebase"],
    ["@google-cloud/storage", "Google Cloud Storage"],
  ];
  for (const [pkg, label] of checks) {
    if (allDeps[pkg]) integrations.push(label);
  }
  return integrations;
}

function main(): void {
  const projectRoot = process.argv[2] || process.cwd();

  const pkgPath = path.join(projectRoot, "package.json");
  const pkg = readJsonFile(pkgPath);

  const deps = (pkg?.dependencies as Record<string, string>) || {};
  const devDeps = (pkg?.devDependencies as Record<string, string>) || {};
  const scripts = (pkg?.scripts as Record<string, string>) || {};
  const allDeps = { ...deps, ...devDeps };

  const hasTypescript = !!(allDeps["typescript"] || allDeps["ts-node"]);
  const sourceDirs = listSourceDirs(projectRoot);
  const frameworks = detectFramework(allDeps);

  const stack: string[] = ["Node.js"];
  if (hasTypescript) stack.push("TypeScript");
  stack.push(...frameworks.filter((f) => ["Next.js", "React", "Express", "Fastify", "NestJS", "Koa", "Hapi"].includes(f)));

  const card: ContextCard = {
    techStack: stack.length > 1 ? stack : ["Node.js (no framework detected)"],
    architecture: detectArchitecture(sourceDirs),
    mainModules: sourceDirs.length > 0 ? sourceDirs : ["No source directories found"],
    externalIntegrations: detectExternalIntegrations(allDeps),
    testFramework: detectTestFramework(allDeps),
    buildTool: detectBuildTool(allDeps, scripts),
  };

  process.stdout.write(JSON.stringify(card, null, 2) + "\n");
}

main();
