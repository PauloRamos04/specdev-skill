"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
function readJsonFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(content);
    }
    catch {
        return null;
    }
}
function detectFramework(deps) {
    const stack = [];
    const checks = [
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
        if (deps[pkg])
            stack.push(label);
    }
    return stack;
}
function detectTestFramework(deps) {
    if (deps["vitest"])
        return "Vitest";
    if (deps["jest"] || deps["@jest/core"])
        return "Jest";
    if (deps["mocha"])
        return "Mocha";
    if (deps["jasmine"])
        return "Jasmine";
    return "Not detected";
}
function detectBuildTool(deps, scripts) {
    if (deps["typescript"] || deps["ts-node"])
        return "tsc";
    if (deps["esbuild"])
        return "esbuild";
    if (deps["vite"])
        return "Vite";
    if (deps["webpack"])
        return "webpack";
    if (scripts["build"]?.includes("bun"))
        return "Bun";
    return "Node.js (no build)";
}
function detectArchitecture(sourceDirs) {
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
function listSourceDirs(projectRoot) {
    const candidates = ["src", "app", "lib", "packages", "modules", "api"];
    const found = [];
    for (const candidate of candidates) {
        const full = path.join(projectRoot, candidate);
        if (fs.existsSync(full) && fs.statSync(full).isDirectory()) {
            try {
                const sub = fs.readdirSync(full).filter((f) => fs.statSync(path.join(full, f)).isDirectory());
                found.push(...sub.map((s) => `${candidate}/${s}`));
            }
            catch {
                found.push(candidate);
            }
        }
    }
    return found;
}
function detectExternalIntegrations(allDeps) {
    const integrations = [];
    const checks = [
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
        if (allDeps[pkg])
            integrations.push(label);
    }
    return integrations;
}
function main() {
    const projectRoot = process.argv[2] || process.cwd();
    const pkgPath = path.join(projectRoot, "package.json");
    const pkg = readJsonFile(pkgPath);
    const deps = pkg?.dependencies || {};
    const devDeps = pkg?.devDependencies || {};
    const scripts = pkg?.scripts || {};
    const allDeps = { ...deps, ...devDeps };
    const hasTypescript = !!(allDeps["typescript"] || allDeps["ts-node"]);
    const sourceDirs = listSourceDirs(projectRoot);
    const frameworks = detectFramework(allDeps);
    const stack = ["Node.js"];
    if (hasTypescript)
        stack.push("TypeScript");
    stack.push(...frameworks.filter((f) => ["Next.js", "React", "Express", "Fastify", "NestJS", "Koa", "Hapi"].includes(f)));
    const card = {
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
