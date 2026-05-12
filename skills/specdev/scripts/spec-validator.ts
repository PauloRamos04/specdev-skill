import * as fs from "fs";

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

interface SectionResult {
  present: boolean;
  filled: boolean;
  minWords: boolean;
}

interface ValidationResult {
  valid: boolean;
  score: number;
  total: number;
  sections: Record<string, SectionResult>;
  placeholdersRemaining: string[];
}

function countWords(text: string): number {
  return text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/[#*|`\[\]]/g, "")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

function extractSectionContent(markdown: string, sectionName: string): string | null {
  const escapedName = sectionName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(
    `##\\s+${escapedName}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`,
    "i"
  );
  const match = markdown.match(regex);
  return match ? match[1].trim() : null;
}

function findPlaceholders(markdown: string): string[] {
  const placeholderRegex = /<!--\s*FILL:[^>]*-->/g;
  return (markdown.match(placeholderRegex) || []).map((p) => p.trim());
}

function validateSpec(filePath: string): ValidationResult {
  if (!fs.existsSync(filePath)) {
    process.stderr.write(`Error: File not found: ${filePath}\n`);
    process.exit(1);
  }

  const content = fs.readFileSync(filePath, "utf-8");
  const sections: Record<string, SectionResult> = {};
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
    if (passes) score++;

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

function main(): void {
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
