import fs from "node:fs";

const file = new URL("../data/roadmaps.json", import.meta.url);
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };
const unique = (items) => new Set(items).size === items.length;

assert(data.schemaVersion === "1.0.0", "schemaVersion must be 1.0.0");
assert(Array.isArray(data.categories) && data.categories.length > 0, "categories must be a non-empty array");
assert(Array.isArray(data.roadmaps) && data.roadmaps.length > 0, "roadmaps must be a non-empty array");

const categoryIds = data.categories.map(x => x.id);
const roadmapIds = data.roadmaps.map(x => x.id);
assert(unique(categoryIds), "category IDs must be unique");
assert(unique(roadmapIds), "roadmap IDs must be unique");

for (const category of data.categories) {
  assert(category.id && category.name && category.description, `category missing required fields: ${JSON.stringify(category)}`);
}

let topicCount = 0;
let resourceCount = 0;
for (const roadmap of data.roadmaps) {
  assert(categoryIds.includes(roadmap.categoryId), `unknown categoryId in roadmap ${roadmap.id}`);
  assert(roadmap.title && roadmap.summary && Array.isArray(roadmap.phases) && roadmap.phases.length, `invalid roadmap ${roadmap.id}`);
  const topics = roadmap.phases.flatMap(phase => phase.topics ?? []);
  const ids = topics.map(topic => topic.id);
  assert(unique(ids), `duplicate topic IDs in roadmap ${roadmap.id}`);
  const idSet = new Set(ids);
  const graph = new Map();
  for (const phase of roadmap.phases) {
    assert(phase.id && phase.title && Array.isArray(phase.topics), `invalid phase in roadmap ${roadmap.id}`);
    for (const topic of phase.topics) {
      topicCount++;
      assert(topic.id && topic.title && topic.description && topic.level, `topic missing required fields in ${roadmap.id}`);
      assert(Array.isArray(topic.prerequisites) && Array.isArray(topic.resources), `topic arrays missing: ${topic.id}`);
      graph.set(topic.id, topic.prerequisites);
      for (const prereq of topic.prerequisites) assert(idSet.has(prereq), `unknown prerequisite ${prereq} in ${topic.id}`);
      for (const resource of topic.resources) {
        resourceCount++;
        assert(resource.title && resource.type && typeof resource.url === "string", `invalid resource in ${topic.id}`);
        try {
          const url = new URL(resource.url);
          assert(url.protocol === "https:", `resource must use HTTPS: ${resource.url}`);
          assert(Boolean(url.hostname), `resource hostname missing: ${resource.url}`);
        } catch {
          errors.push(`invalid resource URL in ${topic.id}: ${resource.url}`);
        }
      }
    }
  }
  const visiting = new Set();
  const visited = new Set();
  const visit = (id) => {
    if (visiting.has(id)) { errors.push(`prerequisite cycle in roadmap ${roadmap.id} at ${id}`); return; }
    if (visited.has(id)) return;
    visiting.add(id);
    for (const dep of graph.get(id) ?? []) if (graph.has(dep)) visit(dep);
    visiting.delete(id);
    visited.add(id);
  };
  for (const id of graph.keys()) visit(id);
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Roadmap catalog validation passed.");
console.log(`Categories: ${data.categories.length}`);
console.log(`Roadmaps: ${data.roadmaps.length}`);
console.log(`Topics: ${topicCount}`);
console.log(`Resource links: ${resourceCount}`);
