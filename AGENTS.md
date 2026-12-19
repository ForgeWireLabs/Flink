# ForgeLink Agent Contract

The repository is the durable coordination surface for ForgeLink. State that matters —
authority, intent, decisions, evidence, and history — lives in versioned files, not in
conversation (`governance/invariants.json`, binding; weakening one requires operator
approval). Read every `AGENTS.md` from the root down to the file you touch.

## Scopes and ownership

Ownership and writable scopes are declared in
[`governance/owners.json`](governance/owners.json). Work is captured as records under
`work/`, proven by `evidence/runs/`, and reconciled through `audits/`. Nested
contracts (e.g. under `work/`) refine this root contract but cannot weaken it.

## Governed with RepoPact

ForgeLink is governed with [RepoPact Core](https://github.com/ForgeWireLabs/repopact-core),
consumed as the exact published `4.0.0` package (decision 0019; pin in
`requirements-repopact.txt`). Use Python 3.11 or newer and the matched native
engine supplied by the package; never mix RepoPact writer versions. Validate
with `python .local/validate_system.py`, which runs the authoritative native
validation and the ForgeLink-only checks. On a fresh clone use
`python -m pip install -r requirements-repopact.txt`. Before migrating an
existing checkout follow [the upgrade and recovery procedure](docs/repopact-upgrade.md).
Derived artifacts (`audits/reports/dashboard.md`) are generated with
`repopact dashboard --root .`, never hand-edited.

`schemas/` stay in-repo — RepoPact validates against this repository's own contracts.
There are no vendored validator patches; the preflight guard is an upstream opt-in
enabled via `governance/owners.json`. See
[`scripts/LOCAL_EXTENSIONS.md`](scripts/LOCAL_EXTENSIONS.md) for the history and the
current model.
