# Classic A4/A3 workflow

In the VibeResume checkout read `templates/classic/README.md`, `example.json`, and `styles.css`. Use the maintained README for the JSON fields and CLI details.

- Create a user-specific JSON file based on the example. Keep personal content and assets out of the public demo. Explain example context in repository documentation; do not append mock labels to names or disclaimer footers to the resume.
- Required header assets: `profile.emblem` (SVG) and `profile.photo` (local photo). If unavailable, retain clearly labeled demo placeholders and report that replacement is still needed. Do not fetch or infer someone's ID photo or university identity.
- Asset paths resolve relative to the JSON file. Recalculate them when copying the example; generated HTML uses paths relative to its own output location.
- Keep `.profile-school-logo-frame` top-left and `.profile-id-photo` top-right, with `.profile-main` centered. Adjust SVG whitespace using `emblemAdjust.scale/x/y` and photo crop using `photoPosition`. Check both paper sizes after changing these controls.
- Keep each experience's editable local SVG `logo`, `company`, `department`, `role`, and `period` in JSON. Preserve the company Logo slot and shared company/department/role/date tracks across all experience bars, even when an optional Logo or department is absent. Public demos use ByteDance and Tencent marks; A4 uses Tsinghua University and A3 uses Peking University. Read `templates/classic/assets/SOURCES.md` for provenance. The portrait is AI-generated.
- Demo school names and local asset paths accept A4/A3 maps; ordinary strings continue to work for both sizes. For real resumes, use the person's actual institution and ordinary strings unless the user explicitly requests a variation. Never change real education facts just because paper size changes.
- Use `density: comfortable` for spacious spacing or `compact` for denser text. Both share the same visual theme.
- Select paper with `--paper A4` or `--paper A3`. Per-paper `pageBreaks` list chapter IDs that start new pages. For a break inside experience/projects, split the chapter into distinct IDs at an intentional item boundary.
- Generate HTML, then run the official exporter; inspect every PDF page. Check requested page count, paper dimensions, all images, header overlap, last bullets and bottom whitespace. If content overflows, edit or paginate and regenerate. Never silently drop material or apply whole-page scaling to fit.

Example, from the checkout root:

```bash
npm run resume:create -- --data output/my-resume/resume.json --paper A4 --output output/my-A4.html
./export-pdf.sh output/pdf/my-A4.pdf output/my-A4.html
```

The skill is a companion to the repository, not a self-contained executable. If this checkout is unavailable, request its location before trying to run its scripts.
