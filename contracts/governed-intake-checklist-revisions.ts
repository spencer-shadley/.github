#!/usr/bin/env node
/**
 * Checklist-revision guard source (code#12036 class; Triage Bot producer-drift report, 2026-12-09).
 *
 * `planChecklistDelta` throws `checklist_semantics_changed_without_revision` when a stamped issue's
 * checklist text differs from the current release at the SAME revision. Editing an item in place
 * therefore strands every issue stamped under that revision. `governed-intake-checklist-revisions.v1.json`
 * records one semantics digest per revision; `test/checklist-revision-guard.test.ts` fails when the
 * current items no longer hash to the entry for the current `version`.
 *
 * On a bump: run `node --experimental-strip-types contracts/governed-intake-checklist-revisions.ts`
 * and add the printed `{ revision: digest }` pair to the table in the same change.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checklistItemSignature, type ChecklistItem } from "./governed-intake-triage-state.migrate.ts";

const THIS_FILE = fileURLToPath(import.meta.url);
const CONTRACTS_DIR = path.dirname(THIS_FILE);
export const CHECKLIST_REVISIONS_REL = "contracts/governed-intake-checklist-revisions.v1.json";

/** Everything the producer's delta planner compares: item signature plus dependency and evidence edges. */
export function checklistSemanticsDigest(items: readonly ChecklistItem[]): string {
  const lines = items.map((item) => JSON.stringify([
    checklistItemSignature(item),
    [...(item.dependsOn ?? [])].sort(),
    [...(item.evidenceKeys ?? [])].sort(),
    [...(item.resultDependencies ?? [])].sort(),
  ]));
  return createHash("sha256").update(lines.join("\n")).digest("hex");
}

export interface ChecklistRevisionTable {
  schema: "GovernedIntakeChecklistRevisionsV1";
  revisions: Record<string, string>;
}

export function readChecklistRevisionTable(): ChecklistRevisionTable {
  return JSON.parse(readFileSync(path.join(CONTRACTS_DIR, "governed-intake-checklist-revisions.v1.json"), "utf8")) as ChecklistRevisionTable;
}

if (process.argv[1] && path.resolve(process.argv[1]) === THIS_FILE) {
  const contract = JSON.parse(readFileSync(path.join(CONTRACTS_DIR, "governed-intake-body.v1.json"), "utf8")) as
    { version: number; triageChecklist: { items: ChecklistItem[] } };
  console.log(JSON.stringify({ [String(contract.version)]: checklistSemanticsDigest(contract.triageChecklist.items) }, null, 2));
}
