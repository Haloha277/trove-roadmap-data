import fs from "node:fs";
import path from "node:path";

const source = JSON.parse(fs.readFileSync(new URL("../data/roadmaps.json", import.meta.url), "utf8"));
const unique = new Map();
for (const roadmap of source.roadmaps) {
  for (const phase of roadmap.phases) {
    for (const topic of phase.topics) {
      for (const resource of topic.resources) {
        if (!unique.has(resource.url)) unique.set(resource.url, { url: resource.url, titles: new Set(), topics: new Set() });
        const item = unique.get(resource.url);
        item.titles.add(resource.title);
        item.topics.add(topic.id);
      }
    }
  }
}

const targets = [...unique.values()];
const results = new Array(targets.length);
let cursor = 0;
const workerCount = Math.min(6, targets.length);

async function check(target) {
  const headers = { "user-agent": "Trove-Roadmap-Link-Audit/1.0", "range": "bytes=0-0" };
  try {
    let response = await fetch(target.url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(15000), headers });
    if ([403, 405, 501].includes(response.status)) {
      response = await fetch(target.url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(15000), headers });
      try { await response.body?.cancel(); } catch {}
    }
    return {
      url: target.url,
      status: response.status,
      ok: response.status >= 200 && response.status < 400,
      finalUrl: response.url,
      redirected: response.redirected,
      titles: [...target.titles],
      topicIds: [...target.topics]
    };
  } catch (error) {
    return {
      url: target.url,
      status: null,
      ok: false,
      error: error?.name === "TimeoutError" ? "timeout" : String(error?.message ?? error),
      titles: [...target.titles],
      topicIds: [...target.topics]
    };
  }
}

async function worker() {
  while (true) {
    const index = cursor++;
    if (index >= targets.length) return;
    results[index] = await check(targets[index]);
  }
}
await Promise.all(Array.from({ length: workerCount }, worker));

const report = {
  generatedAt: new Date().toISOString(),
  catalogVersion: source.catalogVersion,
  totalUniqueUrls: results.length,
  passed: results.filter(x => x.ok).length,
  failedOrBlocked: results.filter(x => !x.ok).length,
  results
};
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/link-audit.json", JSON.stringify(report, null, 2) + "\n");
const lines = [
  "# External Link Audit",
  "",
  `Generated: ${report.generatedAt}`,
  `Catalog version: ${report.catalogVersion}`,
  `Unique URLs checked: ${report.totalUniqueUrls}`,
  `Reachable (HTTP 2xx/3xx): ${report.passed}`,
  `Failed, blocked, or timed out: ${report.failedOrBlocked}`,
  "",
  "| Result | HTTP | URL | Final URL / Error |",
  "|---|---:|---|---|",
  ...results.map(x => `| ${x.ok ? "PASS" : "CHECK"} | ${x.status ?? "—"} | ${x.url} | ${x.finalUrl ?? x.error ?? ""} |`)
];
fs.writeFileSync("reports/link-audit.md", lines.join("\n") + "\n");
console.log(`Audited ${report.totalUniqueUrls} unique URLs: ${report.passed} reachable, ${report.failedOrBlocked} need review.`);
