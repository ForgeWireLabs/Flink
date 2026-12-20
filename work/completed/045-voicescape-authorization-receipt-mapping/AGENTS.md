# Work Item 045 — Agent Contract

Read the root `AGENTS.md` first; this file only narrows it.

- This completed item preserves the source mapping and vector definitions under
  `work/completed/045-voicescape-authorization-receipt-mapping/`. Further implementation or tests running platform-native effects require a separately accepted work item.
- It does not own ForgeLink/Flink implementation, Voicescape code, or any
  demo. Implementation needs its own accepted item.
- Operator Jeremy Shows accepted this item on 2026-12-19. Authority is limited
  to peer mapping and synthetic vector definition; no product implementation,
  live transactions, or joint demonstration is authorized.
- Public/synthetic data only: no credentials, keys, wallet details, private
  messages, or internal Voicescape details in files, fixtures, or evidence.
- Expectations are pinned before any vector runs. A disagreement between
  sides is recorded as a finding, never edited away to force a pass.
- Settled / delivered / accepted / unknown stay separate rows; unknown
  prints unknown. January-branch evidence is labelled as such.
- Required check after any ledger change: `python .local/validate_system.py`
  (RepoPact 4.0.0, Python 3.11+; never mix writer versions).
