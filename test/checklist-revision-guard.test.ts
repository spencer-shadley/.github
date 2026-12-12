// A checklist item may not change meaning without a revision bump (Triage Bot producer drift, 2026-12-09).
// Without the bump, every issue stamped under the old text makes planChecklistDelta throw
// checklist_semantics_changed_without_revision and the sweep falls back to the ordinary GitHub route.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checklistSemanticsDigest, readChecklistRevisionTable } from "../contracts/governed-intake-checklist-revisions.ts";
import { planChecklistDelta, type ChecklistItem } from "../contracts/governed-intake-triage-state.migrate.ts";

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const contract = JSON.parse(readFileSync(path.join(REPO, "contracts/governed-intake-body.v1.json"), "utf8")) as
  { version: number; triageChecklist: { items: ChecklistItem[] } };
const table = readChecklistRevisionTable();
const items = contract.triageChecklist.items;
const evidence = (ids: string[]) => ({ completionVerified: true, completedItemIds: ids, staleItemIds: [], changedEvidenceKeys: [], changedResultItemIds: [] });

test("the current revision's checklist semantics match its recorded digest", () => {
  const recorded = table.revisions[String(contract.version)];
  assert.ok(recorded, `revision ${String(contract.version)} has no digest in contracts/governed-intake-checklist-revisions.v1.json; run node --experimental-strip-types contracts/governed-intake-checklist-revisions.ts and record it`);
  assert.equal(checklistSemanticsDigest(items), recorded,
    `checklist items changed without a revision bump: increment "version" in contracts/governed-intake-body.v1.json and record the new digest (stamps under revision ${String(contract.version)} carry the old text)`);
});

test("the digest table is well formed and never ahead of the contract", () => {
  const revisions = Object.keys(table.revisions).map(Number);
  assert.ok(revisions.every((n) => Number.isSafeInteger(n) && n > 0));
  assert.equal(Math.max(...revisions), contract.version);
  for (const digest of Object.values(table.revisions)) assert.match(digest, /^[0-9a-f]{64}$/);
});

test("the digest sees title, text, semantics and every dependency edge", () => {
  const base = checklistSemanticsDigest(items);
  const edit = (patch: (item: ChecklistItem) => ChecklistItem) => checklistSemanticsDigest(items.map((item) => item.id === "task-profile" ? patch({ ...item }) : item));
  assert.notEqual(edit((i) => ({ ...i, text: `${i.text} ` })), base);
  assert.notEqual(edit((i) => ({ ...i, title: `${i.title}!` })), base);
  assert.notEqual(edit((i) => ({ ...i, semantics: { ...(i.semantics as object), categories: ["implement"] } })), base);
  assert.notEqual(edit((i) => ({ ...i, evidenceKeys: [...(i.evidenceKeys ?? []), "extra"] })), base);
  assert.notEqual(edit((i) => ({ ...i, dependsOn: [] })), base);
  assert.notEqual(edit((i) => ({ ...i, resultDependencies: [] })), base);
});

test("a same-revision text change is exactly what the planner refuses", () => {
  const drifted = items.map((item) => item.id === "task-profile" ? { ...item, text: "five categories" } : item);
  assert.throws(() => planChecklistDelta({ revision: contract.version, items: drifted }, { revision: contract.version, items }, evidence(drifted.map((i) => i.id))), /checklist_semantics_changed_without_revision/);
});

test("revision-25 stamps carrying the five-category task-profile text re-evaluate only that item at the current revision", () => {
  assert.ok(contract.version > 25);
  const profile = items.find((item) => item.id === "task-profile")!;
  const fiveCategory: ChecklistItem = {
    ...profile,
    text: profile.text.replace("six reasoning categories (implement, diagnose, design, review, judgment, long-horizon)", "five reasoning categories (implement, diagnose, design, review, judgment)")
      .replace(", `task:long-horizon`", ""),
    semantics: { ...(profile.semantics as { categories: string[] }), profileSchemaVersion: "task-profile.v1", categories: ["implement", "diagnose", "design", "review", "judgment"] },
  };
  assert.notEqual(fiveCategory.text, profile.text);
  const previous = items.map((item) => item.id === "task-profile" ? fiveCategory : item);
  const delta = planChecklistDelta({ revision: 25, items: previous }, { revision: contract.version, items }, evidence(previous.map((i) => i.id)));
  assert.deepEqual(delta.reevaluatedItems.map((entry) => entry.id), ["task-profile"]);
  assert.deepEqual(delta.reevaluatedItems[0]?.reasons, ["semantic-change"]);
  assert.equal(delta.reusedItemIds.length, items.length - 1);
});
