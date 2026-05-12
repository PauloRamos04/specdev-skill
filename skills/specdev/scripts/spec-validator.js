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
const REQUIRED_SECTIONS = [
    "Feature Overview",
    "Problem Being Solved",
    "Business Rules",
    "Impacted Files / Modules",
    "Input / Output Contracts",
    "Acceptance Criteria",
    "Technical Risks",
    "Suggested Implementation Plan",
    "Validation Checklist",
];
const MIN_WORDS_PER_SECTION = 20;
function countWords(text) {
    return text
        .replace(/```[\s\S]*?```/g, "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/[#*|`\[\]]/g, "")
        .trim()
        .split(/\s+/)
        .filter((w) => w.length > 0).length;
}
function extractSectionContent(markdown, sectionName) {
    const escapedName = sectionName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`##\\s+${escapedName}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`, "i");
    const match = markdown.match(regex);
    return match ? match[1].trim() : null;
}
function findPlaceholders(markdown) {
    const placeholderRegex = /<!--\s*FILL:[^>]*-->/g;
    return (markdown.match(placeholderRegex) || []).map((p) => p.trim());
}
function validateSpec(filePath) {
    if (!fs.existsSync(filePath)) {
        process.stderr.write(`Error: File not found: ${filePath}\n`);
        process.exit(1);
    }
    const content = fs.readFileSync(filePath, "utf-8");
    const sections = {};
    let score = 0;
    for (const section of REQUIRED_SECTIONS) {
        const sectionContent = extractSectionContent(content, section);
        const present = sectionContent !== null;
        const hasFillPlaceholders = present
            ? /<!--\s*FILL:/.test(sectionContent)
            : true;
        const filled = present && !hasFillPlaceholders;
        const words = present ? countWords(sectionContent) : 0;
        const minWords = words >= MIN_WORDS_PER_SECTION;
        const passes = present && filled && minWords;
        if (passes)
            score++;
        sections[section] = { present, filled, minWords };
    }
    const placeholdersRemaining = findPlaceholders(content);
    const valid = score === REQUIRED_SECTIONS.length && placeholdersRemaining.length === 0;
    return {
        valid,
        score,
        total: REQUIRED_SECTIONS.length,
        sections,
        placeholdersRemaining,
    };
}
function main() {
    const filePath = process.argv[2];
    if (!filePath) {
        process.stderr.write("Usage: spec-validator.js <path-to-spec.md>\n");
        process.exit(1);
    }
    const result = validateSpec(filePath);
    process.stdout.write(JSON.stringify(result, null, 2) + "\n");
    process.exit(result.valid ? 0 : 1);
}
main();
