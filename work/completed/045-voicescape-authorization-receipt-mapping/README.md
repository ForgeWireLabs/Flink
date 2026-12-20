---
audience: maintainers and implementation agents
status: completed
last_verified: 2026-12-19
source_of_truth: README.md; work-item.json
---

# Work Item 045 — Voicescape Authorization-Object / Execution-Receipt Mapping

**Status:** Completed — operator Jeremy Shows accepted the bounded peer mapping and synthetic vector definition on 2026-12-19. Source comparison and vector specification are complete; no native conformance run or interoperability claim. Product implementation and a joint demo require separate acceptance.

## Intent

Compare, field by field, ForgeLink/Flink authority and approval records
against the Voicescape authorization-object / execution-receipt split, and
define shared test vectors with expectations pinned before either side runs
them. This is a peer architecture test: if the mapping holds, a small joint
demo is the natural next step; if it does not, the disagreement itself is
the useful output and gets printed, not tuned away.

## Background

In Brandon's 2026-12-19 proposal, Voicescape is described as a platform for
humans and agents with blockpages, services and rail-labelled payment receipts.
The proposed authorization model separates:

- **Authorization object** (may this happen): approver identity separate
  from the executor, exact action + resource, amount/recipient/scope
  constraints pinned before payment with criteria hash, issued-at, hard
  expiry, audience, single-use nonce consumed atomically at execution
  (separate from the idempotency key), and the state version approved
  against.
- **Execution receipt** (what actually happened): executor, authorization
  hash it claims to satisfy, canonical payload hash actually submitted,
  pre/post state, observed result, timestamp, idempotency key, and a
  rail-labelled settlement reference (Hedera contract atomic 98/2, x402,
  or BYO honor-forward — never upgraded in the telling).
- **Verification rule:** executed payload hash-matches the approved payload
  after canonicalization, nonce unconsumed, approval unexpired, state
  version still current. Any material change invalidates the authorization
  and needs fresh approval; canonicalization absorbs formatting, never
  scope. Corrections are superseding records linked to the original, never
  rewrites; refusals and failures stay in the denominator.

RepoPact's proposed-item-carries-no-authority rule, evidence-linked
acceptance criteria, provenance labels, and enforcement-boundary honesty
look like the same discipline in repository form. This item tests whether
that alignment is real or only similar vocabulary.

## Scope

- [x] VSM-001 Mapping table with four open questions recorded as open.
- [x] VSM-002 Six test vectors, expectations declared up front.
- [x] VSM-003 Gaps labelled as gaps, including payment rows.
- [x] VSM-004 Honest evidence labels; no interoperability claim pre-run.

## Non-goals

- No implementation in either codebase under this item.
- No adoption of RepoPact into the Voicescape repository.
- No joint demo unless the mapping holds up (separate item).
- No claim that RepoPact/Flink natively covers payment authorization;
  payee, amount cap, nonce, idempotency, and settlement rows are a
  proposed mapping to be tested.

## Security / privacy constraints

Public fields only. No credentials, keys, wallet details, private messages,
or internal Voicescape details in this item, its evidence, or any fixture.
Test vectors use synthetic data only.

## Honest labels

Brandon reported 47 settled transactions and zero repeat payers on 2026-12-19,
with live writes paused until the January deployment and the authorization object
at design/helper stage. These are contributor-reported statements, not independently
verified deployment or settlement metrics. Public January source inspection is
separate from native vector execution and live evidence.

## Deliverables

- [Field-by-field source mapping](mapping.md)
- [Pinned six synthetic comparison vectors](vectors.json)

Neither native platform's vectors have been executed under WI045.

## Evidence log

| Evidence id | Criterion | What | Where |
| --- | --- | --- | --- |
| 20261219-wi045-source-mapping-vectors | VSM-001..004 | Pinned source review of both projects; six synthetic vectors with predeclared expectations; four questions remain open; static artifact checks and SHA-256 digests passed. No native vector execution or live proof. | [Evidence](../../../evidence/runs/20261219-wi045-source-mapping-vectors.json) |
