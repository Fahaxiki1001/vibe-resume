import { parseArgs } from "node:util";
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderClassicResume } from "./lib/classic-resume.mjs";
import { resolvePaperValue } from "./paper-sizes.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { values } = parseArgs({ options: {
  data: { type: "string" }, output: { type: "string" }, paper: { type: "string", default: "A4" }, help: { type: "boolean" }
} });
if (values.help) {
  console.log("Usage: npm run resume:create -- --data <resume.json> --paper A4|A3 --output <resume.html>\nPaths are relative to the current directory. Assets are relative to the JSON file. Omitted data/output use the classic demo.");
} else {
  const input = path.resolve(values.data || path.join(repoRoot, "templates/classic/example.json"));
  const output = path.resolve(values.output || path.join(repoRoot, "templates/classic/index.html"));
  if (input === output) throw new Error("Output HTML must not overwrite the input JSON.");
  const data = JSON.parse(await readFile(input, "utf8"));
  const dataDirectory = path.dirname(input);
  const outputDirectory = path.dirname(output);
  const stylesPath = path.relative(outputDirectory, path.join(repoRoot, "templates/classic/styles.css")).split(path.sep).map(encodeURIComponent).join("/");
  const html = renderClassicResume(data, { paper: values.paper, dataDirectory, outputDirectory, stylesPath });
  for (const item of [data.profile.emblem, data.profile.photo, ...data.sections.flatMap((section) => section.items.map((item) => item.logo).filter(Boolean))]) {
    await access(path.resolve(dataDirectory, resolvePaperValue(item, values.paper)));
  }
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(output, html, "utf8");
  console.log(`Resume created: ${output}\nPaper: ${values.paper.toUpperCase()}`);
}
