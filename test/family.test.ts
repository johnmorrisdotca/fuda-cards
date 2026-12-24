// Check the demo pages and README against the shared family parts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as writer from "@johnmorrisdotca/kazoku-ui/family-readme";
import * as template from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageProblems } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { test } from "vitest";
import { PAGE_ADDRESSES, renderPage } from "../scripts/pages.mjs";

const read = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const pkg = JSON.parse(read("package.json")) as { name: string };
const id = pkg.name.replace(/^@[^/]+\//, "");

test("it lists every package of the family, in order, each with its Japanese name and a line on it", () => {
  assert.deepEqual(
    template.FAMILY_GROUPS.flatMap((group) => group.members),
    template.FAMILY.map((one) => one.id),
  );
  for (const group of template.FAMILY_GROUPS) assert.deepEqual(group.members, [...group.members].sort());
  for (const one of template.FAMILY) {
    const slug =
      one.id === "michroma-jp" && one.name === "Microma JP" ? one.id : one.name.toLowerCase().replaceAll(" ", "-");
    assert.ok(one.id === slug || one.id.startsWith(`${slug}-`), one.id);
    assert.match(one.kana, /\S/, one.id);
    assert.match(template.FAMILY_PITCH[one.id] ?? "", /^(?:Japanese |[^A-Z.]).*[^.]$/, one.id);
  }
  assert.deepEqual(Object.keys(template.FAMILY_PITCH).sort(), template.FAMILY.map((one) => one.id).sort());
  assert.ok(template.FAMILY.some((one) => one.id === id));
});

test("this package is on npm: the header has the npm pill and the footer the install line", () => {
  assert.ok(!template.FAMILY_NOT_ON_NPM.includes(id));
  assert.ok(template.familyHeader({ id }).includes(`https://www.npmjs.com/package/@johnmorrisdotca/${id}`));
  assert.ok(template.familyFooter({ id }).includes(`npm install @johnmorrisdotca/${id}`));
});

test("the pages are made with the family's header and footer, with the kazoku-ui language picker and theme switch in the header", () => {
  const pages = read("scripts/pages.mjs");
  for (const call of ["familyHead(", "familyHeader(", "familyFooter(", "familyUnreviewed(", "FAMILY_SCRIPT"])
    assert.ok(pages.includes(call), call);
  for (const file of ["demo/index.html", "demo/builder.html"]) {
    const html = read(file);
    assert.ok(html.includes("<!--family:head-->"), file);
    for (const marker of ["family:header", "family:unreviewed", "family:footer", "family:script"])
      assert.ok(html.includes(`<!-- ${marker} -->`), `${file} ${marker}`);
  }
  const header = template.familyHeader({ id });
  assert.ok(header.includes("<kazoku-language-picker"));
  assert.ok(header.includes("<kazoku-theme-switch"));
});

test("every rendered demo has metadata and credits, and only the full pages link home", () => {
  for (const [address, name] of Object.entries(PAGE_ADDRESSES)) {
    const html = renderPage(name);
    const embed = name === "embed" || name === "embed-collection";
    assert.deepEqual(pageProblems(html, { embed }), [], address);
    assert.doesNotMatch(html, /<!--(?:frame:| family:)/, address);
    if (embed) assert.doesNotMatch(html, /<kazoku-page-header\b/, address);
    else assert.match(html, /<kazoku-page-header [^>]*what-ja="[^"]+"/, address);
  }
});

test("the README's family is the block kazoku-family-readme writes from the template, under a heading of its own, naming every package once", () => {
  const readme = read("README.md");
  const block = writer.familyBlockOf(readme);
  assert.notEqual(block, null, "README.md has no family markers");
  assert.equal(block, writer.familyReadmeBlock(id));
  assert.equal(readme.split("<!-- family:start").length - 1, 1);
  assert.match(readme, /\n#{2,3} The family \/ パッケージファミリー\n+<!-- family:start/);
  for (const one of template.FAMILY)
    assert.equal((block ?? "").split(`](${template.familyRepo(one.id)})`).length - 1, 1, one.id);
});
