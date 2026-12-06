import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderClassicResume } from "../scripts/lib/classic-resume.mjs";
import { getPaperSize, resolvePaperValue } from "../scripts/paper-sizes.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const example = JSON.parse(await readFile(path.join(root, "templates/classic/example.json"), "utf8"));
const options = { dataDirectory: path.join(root, "templates/classic"), outputDirectory: path.join(root, "output"), stylesPath: "../templates/classic/styles.css" };
const render = (data, paper = "A4") => renderClassicResume(data, { ...options, paper });

test("A4 and A3 use physical portrait dimensions independent of CSS pixel rounding", () => {
  assert.equal(getPaperSize("a4").width, 210);
  assert.equal(getPaperSize("A4").height, 297);
  assert.equal(getPaperSize("A3").width, 297);
  assert.equal(getPaperSize("A3").height, 420);
  assert.equal(getPaperSize("A4").widthPx, 210 * 96 / 25.4);
  assert.throws(() => getPaperSize("Letter"), /Unsupported paper/);
});

test("paper-specific pagination preserves every section and its order", () => {
  const data = structuredClone(example);
  data.pageBreaks.A4 = ["projects"];
  const a4 = render(data);
  const a3 = render(data, "A3");
  assert.equal(a4.match(/class="resume-page"/g).length, 2);
  assert.equal(a3.match(/class="resume-page"/g).length, 1);
  for (const [paper, html] of [["A4", a4], ["A3", a3]]) {
    let previous = -1;
    for (const section of data.sections) {
      const position = html.indexOf(`id="${section.id}"`);
      assert.ok(position > previous);
      previous = position;
      for (const item of section.items) {
        assert.ok(html.includes(item.company || item.name || resolvePaperValue(item.school, paper) || item.text));
      }
    }
  }
});

test("asset URLs resolve relative to the data file, including spaces and Chinese names", () => {
  const data = structuredClone(example);
  data.profile.photo = "assets/我的 照片.png";
  const html = render(data);
  assert.ok(html.includes("../templates/classic/assets/" + encodeURIComponent("我的 照片.png")));
  assert.ok(html.includes("../templates/classic/assets/tsinghua.svg"));
  assert.equal(html.match(/class="profile-id-photo"/g).length, 1);
});

test("plain-text resume facts cannot inject HTML or attributes", () => {
  const data = structuredClone(example);
  data.profile.name = '<script>alert("x")</script>';
  data.sections[1].items[0].company = 'A&B "Company"';
  const html = render(data);
  assert.ok(!html.includes("<script>"));
  assert.ok(html.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"));
  assert.ok(html.includes("A&amp;B &quot;Company&quot;"));
});

test("invalid pagination and remote assets fail instead of producing misleading output", () => {
  const data = structuredClone(example);
  data.pageBreaks.A4 = ["missing"];
  assert.throws(() => render(data), /pageBreaks/);
  data.pageBreaks.A4 = ["education"];
  assert.throws(() => render(data), /pageBreaks/);
  data.pageBreaks.A4 = [];
  data.profile.emblem = "https://example.com/logo.svg";
  assert.throws(() => render(data), /local asset/);
  data.profile.emblem = "assets/school-emblem.svg";
  data.sections[1].id = "education";
  assert.throws(() => render(data), /unique id/);
});

test("paper variants select matching school names and emblems without changing other facts", () => {
  const a4 = render(example, "A4");
  const a3 = render(example, "A3");
  assert.ok(a4.includes("assets/tsinghua.svg") && a4.includes("清华大学"));
  assert.ok(!a4.includes("北京大学"));
  assert.ok(a3.includes("assets/pku.svg") && a3.includes("北京大学"));
  assert.ok(!a3.includes("清华大学"));
  assert.ok(a4.includes(example.profile.name) && a3.includes(example.profile.name));
  const data = structuredClone(example);
  data.profile.emblem = "assets/school-emblem.svg";
  data.sections[0].items.forEach(item => { item.school = "我的大学"; });
  assert.ok(render(data, "A3").includes("我的大学"));
  assert.ok(render(data, "A3").includes("assets/school-emblem.svg"));
  data.profile.emblem = { A4: "assets/tsinghua.svg" };
  assert.throws(() => render(data, "A3"), /Missing A3 value/);
});
