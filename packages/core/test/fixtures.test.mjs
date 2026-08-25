import assert from "node:assert/strict";
import fs from "node:fs";
import { adaptGenericLog, adaptLangGraphLog, adaptOpenAILog, adaptVercelAILog } from "../dist/index.js";
const fixtures = JSON.parse(fs.readFileSync(new URL("./fixtures/openai.json", import.meta.url)));
const cases = [
  ["generic", "generic.json", adaptGenericLog],
  ["langgraph", "langgraph.json", adaptLangGraphLog],
  ["openai", "openai.json", adaptOpenAILog],
  ["vercel-ai", "vercel-ai.json", adaptVercelAILog],
];
for (const [name, file, adapter] of cases) {
  const raw = JSON.parse(fs.readFileSync(new URL(`./fixtures/${file}`, import.meta.url)));
  const log = adapter(raw, { runId: `fixture-${name}`, now: () => new Date("2026-01-01T00:00:00.000Z") });
  assert.equal(log.version, 1);
  assert.equal(log.runId, `fixture-${name}`);
  assert.ok(log.events.some((event) => event.type === "tool_call"), `${name} tool call`);
  assert.ok(log.events.some((event) => event.type === "tool_result"), `${name} tool result`);
}
console.log(`adapter fixtures: ${cases.length} passed`);
