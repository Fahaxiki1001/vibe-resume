import { parseArgs } from "node:util";
import { access, cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { values } = parseArgs({ options: { output: { type: "string" } } });
const output = path.resolve(values.output || path.join(repoRoot, "release", "vibe-resume"));

try {
  await access(output);
  throw new Error(`Release directory already exists: ${output}. Choose another --output path.`);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

// Include only the maintained template and its actual runtime. Never copy Git history,
// private resumes, local outputs, node_modules or archived templates.
const entries = [
  "README.md", "LICENSE", "package.json", "package-lock.json", ".gitignore", "index.html", "export-pdf.sh",
  "templates/classic", "skills/vibe-resume-editor", "test",
  "scripts/create-resume.mjs", "scripts/export-pdf.mjs", "scripts/export-errors.mjs",
  "scripts/paper-sizes.mjs", "scripts/pdf-text-check.mjs", "scripts/lib/classic-resume.mjs",
  "scripts/package-release.mjs",
  "export/vibe-resume-classic-A4.pdf", "export/vibe-resume-classic-A3.pdf"
];

for (const entry of entries) await access(path.join(repoRoot, entry));
await mkdir(output, { recursive: true });
for (const entry of entries) {
  const target = path.join(output, entry);
  await mkdir(path.dirname(target), { recursive: true });
  await cp(path.join(repoRoot, entry), target, { recursive: true, preserveTimestamps: true });
}
console.log(`Release source prepared: ${output}`);
console.log("Includes current A4/A3 templates and required licenses; excludes Git history and personal files.");
