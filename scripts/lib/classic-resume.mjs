import path from "node:path";
import { getPaperSize, resolvePaperValue } from "../paper-sizes.mjs";

const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function text(value, field) {
  if (typeof value !== "string" || !value.trim()) throw new Error(`${field} must be a non-empty string.`);
  return escapeHtml(value);
}

function list(value, field) {
  if (!Array.isArray(value) || !value.length) throw new Error(`${field} must be a non-empty array.`);
  return value;
}

function localAsset(value, dataDirectory, outputDirectory) {
  text(value, "asset path");
  if (/^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith("//")) throw new Error("Use a local asset path, not a remote URL.");
  return path.relative(outputDirectory, path.resolve(dataDirectory, value)).split(path.sep).map(encodeURIComponent).join("/");
}

function bullets(items) {
  return `<ul>${list(items, "bullets").map((item) => `<li>${typeof item === "string"
    ? text(item, "bullet")
    : `${item.label ? `<strong class="bullet-label">${text(item.label, "bullet.label")}：</strong>` : ""}${text(item.text, "bullet.text")}`}</li>`).join("\n")}</ul>`;
}

function renderSection(section, asset, paper) {
  const items = list(section.items, `${section.id}.items`);
  let content;
  let sectionClass = "";
  switch (section.type) {
    case "education": {
      const showDetail = items.some((item) => typeof item.detail === "string" && item.detail.trim());
      if (showDetail) sectionClass = " has-education-detail";
      content = items.map((item) => `<div class="education-row"><strong>${text(resolvePaperValue(item.school, paper), "school")}</strong><span>${text(item.major, "major")}</span><b>${text(item.degree, "degree")}</b>${showDetail ? `<span>${escapeHtml(item.detail)}</span>` : ""}<time>${text(item.period, "period")}</time></div>`).join("\n");
      break;
    }
    case "experience":
      content = items.map((item) => `<article class="role-card">
        <div class="role-heading"><strong class="company-name"><span class="company-logo-slot">${item.logo ? `<img class="company-logo" src="${escapeHtml(asset(item.logo))}" alt="${escapeHtml(item.company)} Logo" />` : ""}</span><span class="company-label">${text(item.company, "company")}</span></strong><span class="department">${escapeHtml(item.department)}</span><b>${text(item.role, "role")}</b><time>${text(item.period, "period")}</time></div>
        ${item.summary ? `<p class="summary"><strong>工作职责：</strong>${text(item.summary, "summary")}</p>` : ""}
        ${bullets(item.bullets)}
      </article>`).join("\n");
      break;
    case "projects":
      content = items.map((item) => `<article class="project-card">
        <h3 class="project-heading"><strong>${text(item.name, "project.name")}</strong><time>${text(item.period, "period")}</time></h3>
        ${item.summary ? `<p class="project-summary"><strong>项目简介：</strong>${text(item.summary, "summary")}</p>` : ""}
        ${item.stack ? `<p class="project-tech"><strong>技术栈：</strong>${text(item.stack, "stack")}</p>` : ""}
        ${bullets(item.bullets)}
      </article>`).join("\n");
      break;
    case "list": content = bullets(items); break;
    default: throw new Error(`Unsupported section type: ${section.type}`);
  }
  return `<section class="resume-section ${escapeHtml(section.type)}-section${sectionClass}" id="${escapeHtml(section.id)}"><h2>${text(section.title, "section.title")}</h2>\n${content}\n</section>`;
}

export function renderClassicResume(data, { paper = "A4", dataDirectory, outputDirectory, stylesPath }) {
  const size = getPaperSize(paper);
  const profile = data.profile;
  if (!profile || typeof profile !== "object") throw new Error("profile is required.");
  const name = text(profile.name, "profile.name");
  const headline = text(profile.headline, "profile.headline");
  const asset = (value) => localAsset(resolvePaperValue(value, size.name), dataDirectory, outputDirectory);
  const density = data.density || "comfortable";
  if (!["comfortable", "compact"].includes(density)) throw new Error("density must be comfortable or compact.");

  const sections = list(data.sections, "sections");
  const ids = sections.map((section) => section.id);
  if (ids.some((id) => typeof id !== "string" || !/^[a-z][\w-]*$/.test(id)) || new Set(ids).size !== ids.length) throw new Error("Every section needs a unique id using letters, digits, hyphens or underscores.");
  const breaks = data.pageBreaks?.[size.name] || [];
  if (!Array.isArray(breaks) || breaks.some((id) => !ids.includes(id)) || breaks.includes(ids[0])) throw new Error("pageBreaks must name existing sections after the first section.");
  const pages = [[]];
  for (const section of sections) {
    if (breaks.includes(section.id)) pages.push([]);
    pages.at(-1).push(renderSection(section, asset, size.name));
  }

  const headerStyles = [];
  const adjustments = profile.emblemAdjust || {};
  for (const [field, variable, min, max, unit] of [
    ["scale", "--emblem-scale", 0.1, 4, ""],
    ["x", "--emblem-offset-x", -300, 300, "px"],
    ["y", "--emblem-offset-y", -300, 300, "px"]
  ]) {
    if (adjustments[field] !== undefined) {
      if (!Number.isFinite(adjustments[field]) || adjustments[field] < min || adjustments[field] > max) throw new Error(`Invalid emblemAdjust.${field}`);
      headerStyles.push(`${variable}:${adjustments[field]}${unit}`);
    }
  }
  if (profile.photoPosition) {
    if (!/^(left|center|right|\d+(?:\.\d+)?%) (top|center|bottom|\d+(?:\.\d+)?%)$/.test(profile.photoPosition)) throw new Error("photoPosition must contain two CSS positions, e.g. center 17%.");
    headerStyles.push(`--photo-position:${profile.photoPosition}`);
  }
  const header = `<header class="profile-header" style="${escapeHtml(headerStyles.join(";"))}">
    <div class="profile-school-logo-frame"><img class="profile-school-logo" src="${escapeHtml(asset(profile.emblem))}" alt="校徽 SVG" /></div>
    <div class="profile-main"><h1>${name}</h1><p class="contact-row">${list(profile.contacts, "profile.contacts").map((contact) => `<span>${text(contact, "contact")}</span>`).join("")}</p><p class="headline">${headline}</p></div>
    <img class="profile-id-photo" src="${escapeHtml(asset(profile.photo))}" alt="${name}证件照" />
  </header>`;

  return `<!doctype html>
<html lang="zh-CN" data-template="classic" data-paper="${size.name}" data-density="${density}" data-export-width="${size.widthPx}">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${name} - ${size.name} 简历</title><link rel="stylesheet" href="${escapeHtml(stylesPath)}" /></head>
<body>
  <nav class="toolbar" aria-label="简历操作"><span>${size.name} · ${pages.length} 页</span><a href="${escapeHtml(stylesPath.replace(/styles\.css$/, "README.md"))}">模板使用说明</a></nav>
  <main class="resume-book" aria-label="${name}简历">
${pages.map((sectionsOnPage, index) => `    <article class="resume-page">
${index === 0 ? header : `<header class="continuation-header">${name} · ${headline}</header>`}
${sectionsOnPage.join("\n")}
    </article>`).join("\n")}
  </main>
</body></html>
`;
}
