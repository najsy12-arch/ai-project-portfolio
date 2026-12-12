import { readFile, writeFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const file = (p) => new URL(p, root);
const entries = JSON.parse(await readFile(file("public-projects.json"), "utf8"));
const groups = [
  ["education", "Education and document tools", "교육·문서 도구"],
  ["focus", "Focus and activity tools", "집중·활동 도구"],
  ["creative", "Creative and game-development tools", "창작·게임 개발 도구"],
  ["sharing", "Sharing and permissions", "공유·권한 도구"],
  ["demo", "Public demos", "공개 데모"],
];
const names = new Set();
for (const e of entries) {
  if (!/^[a-zA-Z0-9_.-]+$/.test(e.repo) || names.has(e.repo) ||
      !groups.some(([g]) => g === e.group) ||
      e.kind !== (e.group === "demo" ? "demo" : "preview") ||
      !["en","ko","summaryEn","summaryKo"].every(k => typeof e[k] === "string" && e[k].trim() && !/[\[\]<>\r\n]/.test(e[k]))) {
    throw new Error("Invalid or duplicate catalog entry: " + e.repo);
  }
  if (e.demoUrl != null &&
      (typeof e.demoUrl !== "string" || !/^https:\/\/[a-zA-Z0-9.-]+\/[a-zA-Z0-9_./-]*$/.test(e.demoUrl))) {
    throw new Error("Invalid demo URL: " + e.repo);
  }
  names.add(e.repo);
}
const start = "<!-- public-projects:start -->", end = "<!-- public-projects:end -->";
for (const [path, ko] of [["README.md", false], ["README.ko.md", true]]) {
  const source = await readFile(file(path), "utf8");
  const a = source.indexOf(start), b = source.indexOf(end);
  if (a < 0 || b <= a || source.lastIndexOf(start) !== a || source.lastIndexOf(end) !== b) {
    throw new Error("Missing, misplaced or duplicate catalog markers: " + path);
  }
  const parts = groups.map(([group,en,kr]) => {
    const selected = entries.filter(e => e.group === group);
    if (!selected.length) return "";
    return "### " + (ko ? kr : en) + "\n\n" +
      selected.map(e => "- **[" + (ko ? e.ko : e.en) + "](https://github.com/najsy12-arch/" + e.repo + ")**: " +
        (ko ? e.summaryKo : e.summaryEn) + (e.demoUrl ? " [" + (ko ? "바로 체험하기" : "Try it live") + "](" + e.demoUrl + ")" : "")).join("\n");
  }).filter(Boolean).join("\n\n");
  const updated = source.slice(0,a) + start + "\n\n" + parts + "\n\n" + source.slice(b);
  if (process.argv.includes("--check")) {
    if (updated !== source) { console.error("Catalog out of sync: " + path); process.exitCode = 1; }
  } else if (updated !== source) await writeFile(file(path), updated);
}
