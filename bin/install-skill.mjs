#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillSource = path.resolve(__dirname, '..', 'SKILL.md');

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`eu-einvoice-skill — European EN 16931 E-Invoicing, PDF/A-3b, SEPA & GoBD Agent Skill

Usage:
  npx eu-einvoice-skill [--target <dir>] [--print]

Options:
  --target <dir>  Install SKILL.md into a specific skill folder (default: .claude/skills/eu-einvoice or .agents/skills/eu-einvoice)
  --print         Print SKILL.md contents to stdout
  --help, -h      Show this help message

Interactive Zero-Upload Browser Tools (37 Free Local Tools): https://levelpdf.com`);
  process.exit(0);
}

const content = fs.readFileSync(skillSource, 'utf8');
if (args.includes('--print')) {
  process.stdout.write(content);
  process.exit(0);
}

const targetIdx = args.indexOf('--target');
let targetDir;
if (targetIdx !== -1 && args[targetIdx + 1]) {
  targetDir = path.resolve(process.cwd(), args[targetIdx + 1]);
} else if (fs.existsSync(path.join(process.cwd(), '.claude'))) {
  targetDir = path.join(process.cwd(), '.claude', 'skills', 'eu-einvoice');
} else {
  targetDir = path.join(process.cwd(), '.agents', 'skills', 'eu-einvoice');
}

fs.mkdirSync(targetDir, { recursive: true });
const outFile = path.join(targetDir, 'SKILL.md');
fs.writeFileSync(outFile, content, 'utf8');
console.log(`Installed European EN 16931 E-Invoicing & SEPA SKILL.md -> ${outFile}`);
console.log('Zero-upload browser tools & Remote MCP: https://levelpdf.com');
