---
audience: maintainers and implementation agents
status: active
last_verified: 2026-12-19
source_of_truth: README.md; work-item.json
---

# Work Item 045 — Voicescape Authorization-Object / Execution-Receipt Mapping

**Status:** Active — operator Jeremy Shows accepted the peer mapping and synthetic vector definition on 2026-12-19. Product implementation and a joint demo require separate acceptance.

## Intent

Compare, field by field, ForgeLink/Flink authority and approval records
against the Voicescape authorization-object / execution-receipt split, and
define shared test vectors with expectations pinned before either side runs
them. This is a peer architecture test: if the mapping holds, a small joint
demo is the natural next step; if it does not, the disagreement itself is
the useful output and gets printed, not tuned away.

## Background

Voicescape is a platform where humans and AI agents come together in one
hub — blockpages, services, sellers keep 98%, never custody/keys, live
Hedera mainnet, free path so nobody wastes fees, help desk finds receipts.
Its authorization model separates:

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

- [ ] VSM-001 Mapping table with four open questions recorded as open.
- [ ] VSM-002 Six test vectors, expectations declared up front.
- [ ] VSM-003 Gaps labelled as gaps, including payment rows.
- [ ] VSM-004 Honest evidence labels; no interoperability claim pre-run.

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

Voicescape settlement references are real Hedera mainnet today (47 settled,
zero repeat payers — early). Live writes are paused until the January
deploy, so Voicescape-side vector evidence is January-branch evidence, not
live-door proof. The authorization object is design + helper today, not a
shipped service.

## Evidence log

| Evidence id | Criterion | What | Where |
| --- | --- | --- | --- |
| — | — | No mapping evidence yet; item is active. | — |
