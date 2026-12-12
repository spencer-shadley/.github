# Governed issue-intake single source of truth

Owner: `spencer-shadley/.github`

## Current state and completion evidence

The live account-wide task form is `.github/ISSUE_TEMPLATE/task.yml` in this repository.
This producer now composes the merged triage-policy evaluator, delta planner, and body/checklist
fingerprint checks into the verified portable release, including an early `scope-decomposition`
checklist item. Consumers read the latest published release at use time and own their adaptation
to it ([#37](https://github.com/spencer-shadley/.github/issues/37)); no consumer pin or vendored copy
is authority. Read current default-branch source and producer manifests before acting.

## Adopted triage-policy source

The approved scope/decomposition policy and effort rubric are authored once in
[`contracts/governed-intake-triage-policy.v1.json`](../contracts/governed-intake-triage-policy.v1.json).
Read its [generated guide](triage-policy.md) for the policy, examples and trust boundary; do not
copy definitions into this guide or provider skills. The pure policy evaluator and delta planner
beside that source are tested producer constituents, not a second workflow service or a new release
builder. This source revision is distinct from the live issue-form checklist revision.

The portable release now includes the policy JSON, pure policy evaluator, delta planner, composition
API, and their executable JavaScript. Both `adapter-verified` and `agent-assessed` semantic inputs
use the same evaluator. An authenticated ordinary agent can supply its substantive assessment and
independently read current subject facts without claiming a specialized Worker or model receipt.
Any Router/Gateway/graph receipts that are supplied retain their existing validation obligations;
neither input kind grants GitHub permission, model identity, or effect authority.

Consumers pass that input to `evaluateGovernedIntakeTriage`, or as the third argument to
`evaluateTriageChecklistState`. They must still bind the actual issue, scope, lifecycle, taxonomy,
execution and direction evidence. Checked boxes, a completion label, or the `agent-assessed`
discriminator alone are not semantic evidence. Missing, stale or inconsistent evidence remains
pending. Persist assessments through the current issue-record contract; changing the producer API
does not claim that every caller already publishes or consumes those records.
[code#6458](https://github.com/spencer-shadley/code/issues/6458) remains the end-to-end adoption owner.
Source tests do not prove deployed model eligibility, generic custody recovery, label cleanup, or
live form inheritance on public and private repositories.

## Adopted TaskProfileV1 source

The six-category ten-point TaskProfile vector (semantic task truth, not execution policy: no
model, provider, account, pool, effort setting, harness or benchmark) is authored once in
[`contracts/governed-intake-task-profile.v1.json`](../contracts/governed-intake-task-profile.v1.json).
Its schema is `task-profile.v2`: the sixth category, `long-horizon`, is model-router#2302, and the source file keeps its `.v1.json` family name. A `task-profile.v1` record resolves to `legacy-unprofiled` by the contract-identity rule below. Read its [generated guide](task-profile.md); do not copy category definitions, confidence
vocabulary or label-projection rules into provider skills, Router, Gateway or benchmark YAML.

`contracts/governed-intake-task-profile.evaluate.ts` is a pure evaluator
(`bindTaskProfileContract`, `validateTaskProfile`, `deriveTaskLabels`,
`evaluateTaskLabelProjection`, `decideTaskProfileReuse`, `resolveRuntimeTaskProfile`), composed
into `evaluateGovernedIntakeTriage` (`contracts/governed-intake-triage.compose.ts`) as an optional
`taskProfile` input evaluated only for ordinary/atomic-high executable leaves, never a tracking
parent. TaskProfile identity is a deterministic canonical-JSON digest of the contract, independent
of the triage-checklist revision and rubric identity, so a TaskProfile-only source change never
forces a whole-fleet re-triage. Missing/invalid/stale evidence resolves to `legacy-unprofiled`,
never `human-required` and never a fabricated vector. [code#6458](https://github.com/spencer-shadley/code/issues/6458)
and [model-router#1239/#1240](https://github.com/spencer-shadley/model-router/issues/1239) are the
design/consumer owners; this file does not claim their deployed cutover.

## End state

The GovernedIntakeBodyV1 semantic source/release and its live GitHub Issue Form belong in this
repository. `.github/ISSUE_TEMPLATE/task.yml` is generated deterministically from that source in
the same source change. GitHub distributes the form through native account-wide inheritance to
normal public and private repositories; no per-repository template publication is needed.

Normal repositories carry **no** local `.github/ISSUE_TEMPLATE/**` files and no local issue-template
`config.yml`, except a durable, explicitly owned override exception. The `.github` producer itself
is not a consumer and necessarily contains the account forms and chooser.

## Authority

- **This repo:** live account forms and target owner of governed-intake semantics, revision,
  evaluator/release identity, and deterministic projections.
- **Code:** fleet constitution, triage orchestration/skills, and consumers of the governed-intake
  release.
- **cli-wrappers / github-mcp-worker / other consumers:** verify the latest published release/form identity and
  perform their owned transport/effect roles; do not re-author the semantic parser or checklist.
- **Repo Template:** enforce absence of local issue-template overrides; do not materialize one.
- **Leaf repos:** inherit the account defaults. Preserve a genuine specialized use case through
  an upstream form or an explicitly approved exception, not an undocumented copied template.

## Web forms versus machine intake

GitHub web users select the inherited form in the destination repository. GitHub does not put
inherited defaults into that repository's clone, file browser, package, or Git history. Therefore
an absent local template is expected, and a local `readFile` is not proof that web intake is absent.

Machine writers resolve the admitted semantic release, verify producer repository, exact source
commit, supported revision, and payload/file digests, then render and validate a Markdown issue
body using that release. A YAML Issue Form definition is not that rendered body. Passing raw YAML
to a body-text API or `gh issue create --body-file` does not execute the form. Transport adapters
must prove their actual behavior and read back the resulting body and provenance independently
of the web chooser. Neither a Contents API 404 nor a successful CLI issue creation alone proves
that the web chooser inherited the form.

A generated Markdown payload inside an immutable release is allowed. A normal repository-local
GitHub issue template is not an interchangeable cache location: it changes GitHub's selection.

## No-sync invariant

```text
.github semantic source
        ↓ same-repository deterministic generation
.github live task form
        ↓ GitHub native inheritance
normal public/private repositories
```

Consumer caches are disposable, non-authoritative dependencies, identified by producer repository,
commit, and payload digest. Unverifiable or corrupt releases fail closed; preserve the complete pending draft and resolution evidence instead of falling back to an
editable local template. Do not hand-edit cached payloads, add cross-repository copy jobs, or use
GitHub Actions to keep duplicate authorities synchronized.

Active docs and skills should link to this guide rather than duplicate ownership rules or a
checklist. Historical plans/results remain history; label their old topology as historical when
referenced from active guidance. Test fixtures for old formats or override rejection are not live
authority and must remain distinguishable from production inputs.

## Revision and delta-only re-triage

The contract family name is not the checklist revision. Read the numeric revision and stable item
identities from the admitted semantic contract; do not pin a revision number in ordinary guidance.
A location/ownership documentation change does not itself change checklist meaning. Preserve the
current revision when semantics and generated bytes are unchanged; changes to semantic contract or
projection content must follow the producer's version-transition guard.

### Revision guard (a changed item needs a bump)

An item's title, text, `semantics`, `dependsOn`, `evidenceKeys` or `resultDependencies` is a checklist
semantic change. Editing one under an unchanged `version` strands every issue stamped under that
revision: `planChecklistDelta` throws `checklist_semantics_changed_without_revision`, so the sweep
cannot delta re-triage and falls back to the ordinary GitHub route. The task-profile sixth category
(model-router#2302) did exactly this at revision 25.

`contracts/governed-intake-checklist-revisions.v1.json` records one semantics digest per revision, and
`test/checklist-revision-guard.test.ts` (part of `npm test` and the land gate) fails unless the current
items hash to the entry for the current `version`. On a change, increment `version`, run
`node --experimental-strip-types contracts/governed-intake-checklist-revisions.ts`, and record the
printed pair. A bump is cheap: the planner re-evaluates only changed items and their declared
dependents, and carries every other stamped item forward.

Released payload bytes and the published manifest land in one change
([#43](https://github.com/spencer-shadley/.github/issues/43)). Consumers verify default-branch bytes
against `contracts/generated/governed-intake/manifest.json`, so a source change merged ahead of its
release makes every consumer refuse. Commit the source change on the pull-request branch, run
`node --experimental-strip-types contracts/governed-intake-body.release.ts --source-commit <that commit's full SHA>`,
and commit the regenerated `contracts/generated/governed-intake/` files to the same pull request.
The manifest's `producer.commit` then names the pre-squash branch commit; that is expected and is
not compared. `npm run release:check` (also part of `test/*.test.ts`) recomputes every payload
digest and byteLength from the tree and fails, naming the file, when the manifest was not republished.

Each release source is declared once. The payload name is the source basename, except the
sole-name payloads `verify.ts` and `generator.ts`. A TypeScript source also emits the `.js`
twin of that declared payload. The manifest schema stays `GovernedIntakeReleaseManifestV1`.
Removing a duplicate payload name does not change the checklist revision. Consumers of the
floating latest release identify it by producer commit and payload digest and read the
canonical payload names ([#33](https://github.com/spencer-shadley/.github/issues/33)).

Consumer compatibility is consumer-owned ([#37](https://github.com/spencer-shadley/.github/issues/37),
[code#8387](https://github.com/spencer-shadley/code/issues/8387)). The producer resolves and verifies its
own published release; it does not read retired consumer pin files or predict consumer admission
from a copied Worker resolver. The obsolete consumer-pin diagnostic, its merge-step wiring and
its consumer snapshots have been retired. Consumers adapt to the latest producer release and
verify their own behavior.

During a staged consumer cutover, the worker can admit the published release and a prepared next
release simultaneously, even when both have the same checklist revision. Each admission binds the full identity: producer
repository, producer commit, revision, and payload digest. A revision alone cannot distinguish
those releases or prove candidate compatibility. Preparing the next identity does not replace
the published identity or promote preparation evidence to live completion; consumers verify
and read back each identity separately before publication. Stage the replacement fully and deploy
the admitting worker before publishing the producer; the old published identity keeps resolving
until publication switches. Selection matches revision, producer commit and payload digest,
preferring published then prepared. Revision-keyed selection for unmatched identities is only a
diagnostic fallback: selected-slot validation fails closed and does not retry the other slot on
failure. This transitional compatibility behavior does not reinstate consumer pins or supersede
the floating-latest direction above. See the [conserved operational residual](https://github.com/spencer-shadley/.github/issues/15#issuecomment-6042282586)
for its implementation evidence; this guide does not certify a deployed worker cutover.

The producer keeps its own contract, projection and payload-integrity tests, including
`test/published-release.test.ts`, and may retain an example or real integration test under the
accepted [#57](https://github.com/spencer-shadley/.github/pull/57) ruling. The historical r22 producer
contract remains as a byte-exact migration fixture; it is not a consumer pin or live authority.
The repository test gate is offline and requires no credentials. No semantic release bytes or
consumer deployment change as part of this diagnostic retirement.

A new semantic revision requires current-revision triage evidence, not automatic re-execution of
all prior reasoning. The implementation tracked by
[code#6449](https://github.com/spencer-shadley/code/issues/6449) must carry forward unchanged valid
item evidence and re-evaluate only added/changed items, affected dependents, or independently stale
evidence. Do not claim delta-only re-triage is deployed until the evaluator/worker tests and release
readback prove it. Moving producer ownership does not justify silently changing this requirement.

## Cutover and verification

1. Land source, generator, evaluators, and a deterministic form check together in `.github`.
   Preserve actual source commit and digest identity in the release.
2. Rebind consumers to that verified release; remove their dependencies on local GitHub templates.
   Only then retire Code's producer and cross-repository publish/copy machinery.
3. Remove normal consumer overrides, including chooser configuration. Repo Template must reject
   their materialization, and active tests/manifests must no longer demand the removed files.
4. Resolve the active FleetRegistry cohort, check each default branch for unexplained overrides,
   and check that form-requested labels exist in the producer and each destination.
5. Prove the current inherited chooser/form on at least one public and one private repository,
   plus the programmatic body/provenance path. Record exact SHAs and distinguish source checks,
   local tests, and observed GitHub behavior. An inaccessible repository is unknown, not clean.
6. Finish the [active guidance sweep](https://github.com/spencer-shadley/.github/issues/15), including
   entrypoint docs, skills, prompts, validators, release metadata, manifests, and regression tests.

## External behavior references

- [GitHub default community-health files](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file)
  documents visibility, override behavior, clone absence, and required destination labels.
- [GitHub CLI issue creation](https://cli.github.com/manual/gh_issue_create) documents body-text input.
- [Reusable workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)
  require an explicit caller; Actions workflows do not inherit as community-health files.

## Worked examples: outcome-shaped vs prescriptive

Optional — read this only if the inline template comments on "Durable fix and acceptance" and
"Relevant details" are not enough (code#7074). It does not add policy: the binding rule is the
template itself, plus [fleet DOCTRINE §37](https://github.com/spencer-shadley/code/blob/master/DOCTRINE.md#37-work-items-have-forced-exits-and-review-stays-on-the-pr)
and [code's reviewers guide](https://github.com/spencer-shadley/code/blob/master/docs/guides/reviewers-guide.md)
for what a reviewer may block on. Do not copy this section's wording into an issue body or a review
comment; link here instead.

**Outcome-shaped (binding acceptance criterion names a real consumer or evidence):**

> ## Durable fix and acceptance
> - `admitModelSeat` returns `claude-sonnet-5-5` (or better) for high-effort implement tasks once the
>   catalog lists it as served; verified by re-running the seat-admission fixture in
>   `model-router/test/admission.test.ts` against the live catalog.
> - No open PR references a moved source line by exact path:line; the reviewer confirms the acceptance
>   criterion still holds against the current head instead.

**Prescriptive (pins an implementation the reviewer then enforces instead of the outcome):**

> ## Durable fix and acceptance
> - Edit `catalogs/canonical-v1.ts:171` to change `"claude-sonnet-5"` to `"claude-sonnet-5-5"`.

The second example is the literal failure this section exists to prevent: the coordinator's own brief
pinned `canonical-v1.ts:171`, the line moved, and an otherwise-reasonable seat stopped instead of
pursuing the outcome. Move implementation pointers like this into "Relevant details" as an explicitly
advisory hint (`<!-- advisory, not binding: ... -->`) the implementer may disregard; a reviewer may not
block on "did it differently from the hint" alone.

## Proposal classification (revision 23)

`type:proposal` is a standard type label (defined in Code's work-spine type taxonomy, `tools/work-spine/work-spine-contract.v1.json`). Triage applies it, in addition to any other type label, when an issue proposes a higher-level design, architecture or process change whose adoption awaits Spencer's decision, and removes it once that decision is recorded. It is descriptive only: it never blocks other work, creates a human gate, or changes priority. Revision 23 adds the `proposal-classification` checklist item alongside other changed obligations in the combined cutover. The producer's `planChecklistDelta` is authoritative for revision 22 → 23: re-evaluate added or changed items, independently stale evidence and observed changed-result dependents; carry forward unchanged valid evidence. A revision bump alone never requires full backlog re-triage.

## Revision 23: accepted taxonomy

Under [.github#32](https://github.com/spencer-shadley/.github/issues/32) and [code#7586](https://github.com/spencer-shadley/code/pull/7639), revision 23 adopts the accepted fleet-wide multidimensional taxonomy:
- **Taxonomy dimensions and cardinalities:**
  - `delivers`: 0..* (`delivers:agent-efficiency`, `human-efficiency`, `reliability`, `cost-efficiency`, `capability`).
  - `type`: 1..* after triage (`type:feature`, `bug`, `regression`, `migration`, `deletion`, `research`, `maintenance`). Coexistence allowed (e.g. migration + deletion, bug + regression). Regression requires prior reference. Research conclusions: `positive`, `negative`, `inconclusive`.
  - `source`: 1..* after triage (`source:human`, `runtime-signal`, `retro-skill`, `retro-bot`, `scheduled-task`, plus dynamic `source:retro-skill:<slug>` / `source:scheduled-task:<slug>`).
  - `effort`: exactly 1 (`effort:low`, `medium`, `high`).
  - `priority:repo` and `priority:fleet`: exactly 1 each (`priority:repo:p0`..`p5`, `priority:fleet:p0`..`p5`).
  - `blocked`: 0..* (`blocked:time`, `blocked:human-required`, `blocked:issue`).
  - `environment`: 0..* (`environment:fleet-local`, dynamic `host:<host>`, `hardware:<slug>`, `provider:<provider-id>`, `account:<style>`, `harness:<id>`, `model:<id>`).
  - `progress`: exactly 1 (`progress:triage`, `progress:planned`, `progress:implementing`, `progress:reviewing`, `progress:implemented`, `progress:verified`). Replaces prior stage without accumulation.
  - `decomp`: 0..1 (`decomp:required`, `decomp:in-progress`, `decomp:complete`, `decomp:unnecessary`).
  - `resolution`: 0 while open, exactly 1 resolved (`resolution:delivered`, `duplicate`, `superseded`, `declined`, `obsolete`). `delivered` requires verified acceptance (`progress:verified`). Non-delivery closure preserves last actual progress. Reopening clears resolution and invalid stamps.
  - `resolution:obsolete`: immediate before implementation upon accepted direction/retirement, cites causing issue + decision comment, cause backlink listing obsolete issues, preserves last actual progress.
  - `resolution:superseded`: preserves destination.
  - `metadata`: `metadata:triage-vN` (dynamic) and `metadata:direction-change` (material direction impact, bound into the completion fingerprint). Only `metadata:triage-v23` represents completed current semantic triage in revision 23. Old stamps (`triaged:v22`), missing stamps, forged stamps, or structurally-checked-only stamps never produce completion.
  - Initial filing defaults: `labels: agent-review, priority:triage-tbd, progress:triage`.
- **Single combined cutover:** revision 23 is one combined revision carrying this taxonomy, the `proposal-classification` item, direction-impact reconciliation and the second-opinion/`agent_unattested` change ([.github#32](https://github.com/spencer-shadley/.github/issues/32), [#35](https://github.com/spencer-shadley/.github/issues/35), [#45](https://github.com/spencer-shadley/.github/issues/45), [#48](https://github.com/spencer-shadley/.github/issues/48)). Source and its generated release land in one pull request; that pull request is not merged until every required consumer has prepared and read back compatibility (Code [#7625](https://github.com/spencer-shadley/code/issues/7625)). Until then deployed consumers keep using published revision 22.

## Direction-impact semantic completion

### Revision-23 work shape and execution evidence

The producer projects ordinary and atomic-high leaves to `decomp:unnecessary`, and a validated
tracking parent to `decomp:complete`. The adapter-verified assessment distinguishes these shapes;
shared label spelling never replaces the effort rubric, atomic invariant, qualified parent
assessment or current child-graph receipt. `decomp:required` and `decomp:in-progress` cannot complete
triage. The second-opinion encouragement and validation rules remain unchanged.

Revision 23 has no execution-substrate label pair (`executionSubstrateLabels` is empty). Consumers
provide `evidence.execution` to the public composition API, bound to the actual work-unit key,
scope fingerprint and current revision, with `stage: "implement"`. Its `cloudReadiness` preserves
the existing `ready` / `not-ready` / `unknown` assessment, a reason, and an explicit
`localVerificationRequired` boolean; when true it also requires a concrete `localFollowUp` reference.
Its `environment` carries `allOf` requirements and optional `anyOf` alternative groups using the
accepted `environment:fleet-local`, `environment:host:<verified-host-id>` and
`environment:hardware:<governed-slug>` vocabulary, plus the provider/account dimensions below.
Adapters verify current facts and provenance.
Only unconditional `allOf` requirements project to labels; alternatives stay structured. A local
implementation requires `environment:fleet-local` in `allOf`; cloud implementation carries no local
implementation requirements but may have a separate local verification stage. A parent assesses its
own scope, without inheriting its children's requirements. These facts never grant effects.

**Account, harness, provider and model environment dimensions (code#9169, code#11792).**
Where the required state or capability lives is a hard environment requirement, not a preference.
Use `environment:account:sshadley-dev` or `environment:account:spencershadley`, independently
combined with `environment:provider:<id>`, `environment:harness:<id>` and complete
`environment:model:<id>` identities. Dotted model identifiers are preserved. The canonical
`environment` taxonomy vocabulary validates labels and structured requirements together;
see [the correction below](#environment-vocabulary-correction-code11792) for publication semantics.
These facts follow the same `allOf` / `anyOf` and label-projection rules beside host/hardware,
and are neither blockers nor permission grants. Model/provider preferences stay governed by
fleet DOCTRINE section 66. This vocabulary correction changes no checklist item or projection,
so checklist revision 25 and item identities remain unchanged.

Account, provider, harness and model requirements constrain compatible bindings; they alone
do not imply local executor placement. Explicit local/host/hardware resource checks remain
in force. A cloud agent's actual remote or delegated tool path can establish access only
through its existing capability owner and live qualification; this correction does not
assert network, target-device or operating-system parity or remove those requirements.
All `allOf` facts and each `anyOf` group remain required; one alternative within a group
suffices. Local access is unavoidable only for an explicit local resource in `allOf` or
a required group whose every alternative needs that resource class. A mixed logical/resource
group does not alone force local placement or claim access to its resource alternative.

Missing, unsupported, stale or unknown evidence remains pending; the public checklist API exposes
`cloud-runnable` as pending for execution-evidence failures. Retired substrate labels are refused,
with no alias or label-based fallback. Historical revision-22 release bytes remain unchanged until
coordinated publication. Consumers must prepare and read back the corrected immutable candidate;
an earlier candidate identity does not establish parity with this interface.

The `value-direction` and `dedup-queue-synergy` stable obligations consume direction-impact evidence
through `evaluateGovernedIntakeTriage`, also exposed by the public completion API. The current
contract's revision remains the only completion revision. See Code's [reusable audit](https://github.com/spencer-shadley/code/blob/master/skills/direction-coherence-audit/SKILL.md)
for exhaustive search judgment and governed reconciliation.

Consumer adapters provide a `directionImpact` assessment and a separate `directionObservation`
from actual server-fetched seed/thread identities, complete material decision evidence, source,
ownership and related-work facts. `fingerprintDirectionFacts` binds material facts and ignores
invocation timestamps, receipt comments and labels. The adapter must obtain these observations
independently of the assessed receipt, adjudicate accepted/proposed/reversed decisions and verify
the authoritative release before effects; this pure producer cannot authenticate arbitrary caller
objects or fetch GitHub. Unsupported adapters and missing evidence stay pending.

Every triaged issue answers the open-ended question: "Could this issue materially change direction,
i.e. invalidate earlier issues?" No-impact requires reasoned assessment and no cohort effects.
Yes/potential material impact requires the canonical `metadata:direction-change` label (no alias or
dual write), and an exhaustive search of all open issues and PRs created before the causing issue
across every repository, including bodies, acceptance criteria and all comments. This overrides
ordinary progressive dedupe stopping rules. Rescope or close every conflict in the same audit step,
citing the causing issue and its accepted decision; completion requires zero unresolved conflicts
in exhaustive post-reconciliation readback.

The adapter supplies `directionObservation.exhaustiveSearch` independently of the assessment:
complete repository inventory and one complete issue/PR/body/comment readback per repository,
initial conflict subjects, and zero unresolved counts after reconciliation. The search binds the
server-fetched seed creation cutoff (`facts.seed.createdAt`), material facts, scope, publication,
and the existing audit's exact settlement ID. Missing repositories, pagination gaps, inaccessible
repositories, partial comments or unknown readbacks cannot certify completion. Every initial
conflict must have a reconciled outcome in that same audit's frozen selection, with an accepted
causal decision and conservation/relationship evidence. The pure evaluator validates this evidence
contract; the consumer adapter owns exhaustive GitHub enumeration and semantic conflict judgment.
Superseded valid outcomes require an independently read-back destination. Failed, launched,
incomplete, unsupported and unknown results remain pending under the existing settlement identity.
No label rename or checked box satisfies those obligations. The public completion API exposes
pending direction and synergy items to the existing delta consumer.

Changed material direction, scope, accepted decisions, source, ownership or related-work facts
invalidate the declared stable obligations. Only observed changed results propagate to dependents;
unchanged valid facts reuse evidence without semantic reruns, comments or recursive triggers.
Consumer preparation must prove current and candidate compatibility before actual publication;
Code #7476 owns adoption and live invocation; revision 23 publication stays gated on the .github#32 consumer readiness (Code #7625).

### Producer taxonomy completion and lifecycle binding

`triageChecklist.taxonomy` in the body contract is the producer's adopted intake vocabulary and
cardinalities from the accepted Code work-spine contract (including supplemental `type:proposal`).
The released `governed-intake-taxonomy.evaluate.ts` validates those dimensions before the composition
can report completion or implementation eligibility. Fingerprint membership alone is insufficient:
unsupported labels, missing required dimensions, multiple progress states and open resolutions
remain pending even with a freshly computed completion marker.

Adapters supply independently fetched `taxonomyObservation` (repository, issue number, state and
latest GitHub state-transition `lifecycleId`, using creation initially) plus `evidence.taxonomy`
bound to the current work-unit key, scope, revision and that lifecycle identity. Reopening produces
a new transition identity; an assessment from the previous lifecycle cannot complete unchanged body
and label bytes. Missing observations, stale identities and unsupported old adapters remain pending.
This adds no GitHub effect authority or closed-stock rewrite: closed/inactive subjects remain outside
implementation scope. A fresh current assessment and stamp are required after reopening.

The same validator checks regression references, closed research conclusions, verified acceptance
for verified progress/delivery, conserved non-delivery progress, supersession destinations, accepted
obsolete decisions/backlinks, and independent blocker release predicates (including the actual human
input for `blocked:human-required`). Adapter authentication of those observations remains the consumer's
responsibility. Environment requirements retain the separate structured execution-evidence checks.

## Environment vocabulary correction (code#11792)

Account styles are `environment:account:sshadley-dev` and
`environment:account:spencershadley`. They combine independently with provider,
harness (for example `environment:harness:grok-bot`) and complete model identifiers
(for example `environment:model:grok-4.7`). Only evidence-backed hard requirements
constrain placement; alternatives remain structured `environment.anyOf` groups.
Provider-scoped account labels are retired under Spencer's commission.

This publication preserves checklist revision 25 and every checklist item/projection.
It changes the release payload identity, as the provider/account addition in PR #88
did, and does not invalidate unrelated triage stamps. The broad version-bump wording
in the contract description is interpreted at checklist/projection scope here, following
that existing publication precedent and fleet-operability law. The producer's taxonomy
vocabulary now also validates structured requirements, eliminating the divergent
provider-scoped parser. Consumers resolve the current release by its full verified identity.
