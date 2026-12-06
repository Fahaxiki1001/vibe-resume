---
name: vibe-resume-editor
description: Create or edit VibeResume A4/A3 HTML and PDF resumes with SVG school emblems, ID photos and company logos, and verify pagination and exported layout.
---

# VibeResume Editor

Use this skill inside a VibeResume checkout. Locate `package.json`, `templates/classic/` and `scripts/` in the workspace; installing this instruction folder alone does not install the engine or dependencies.

Read [references/classic-template.md](references/classic-template.md) for template fields and editing details. The maintained schema and CLI examples live in `templates/classic/README.md`.

## Content and layout

- Preserve an existing resume's confirmed facts. Do not invent education, employment, dates, metrics or awards. For missing essential facts, ask; otherwise use visible placeholders.
- For a new resume default to Classic, one page, A4 unless the user specifies otherwise. Paper size and page count are independent; use explicit per-paper `pageBreaks` when needed.
- Keep the SVG school emblem at the top left, personal information centered and ID photo at the top right. Preserve company Logo slots and consistent company/department/role/date columns.
- Keep content in a user-specific JSON file under `private/`, then regenerate HTML into `output/`. Adjust visual rules in the template CSS.
- Asset paths resolve relative to the JSON file. Use local SVGs for school and company marks and a local photo; preserve aspect ratios and transparent Logo backgrounds. Existing public assets can be reused for examples; for a new brand use a user-supplied or verified official asset.
- The public samples use fictional profiles, Tsinghua University for A4, Peking University for A3, ByteDance/Tencent marks and an AI-generated portrait. Source details and third-party licenses are in `templates/classic/assets/SOURCES.md`.
- Explain example context in repository documentation. Do not add mock/simulation labels to names, or disclaimers and decorative footers to resume pages.
- For real resumes use the actual person's institution and experience. Do not change education facts just because paper size changes.

## Generate and export

From the checkout root:

```bash
npm run resume:create -- --data private/resume.json --paper A4 --output output/my-A4.html
./export-pdf.sh output/pdf/my-A4.pdf output/my-A4.html
```

For public demos use `npm run demo:classic:a4` and `npm run demo:classic:a3`. `npm run export:pdf` exports the checked-in Classic A4 template.

The browser is for HTML preview. Generate deliverable PDFs through `scripts/export-pdf.mjs` or its shell wrapper, which uses Chromium screen layout and checks images, page overflow and text drawing.

## Verify

- Check actual PDF dimensions and requested page count.
- Render and inspect every delivered page: school emblem, portrait, company Logos, aligned headings, last bullets, section boundaries and bottom whitespace.
- Verify all major sections and the final content are present.
- On overflow, edit wording, density or explicit page breaks and regenerate. Preserve readable fonts rather than shrinking the entire page.
- When code changes, run `npm test`; when layout or assets change, also export and inspect both relevant paper sizes.
