---
id: 0019
title: Adopt the Published RepoPact 4.0.0 Client and Native Engine
status: accepted
date: 2026-12-19
supersedes: []
---

# 0019: Adopt the published RepoPact 4.0.0 client and native engine

Decision 0015's immutable PyPI consumption model remains binding. Replace the
3.0.2 pin with the published 4.0.0 package and require its matching protocol-v2
engine and exact dependency lock. Keep the repository-local schemas and local
validator, including the schema-ladder and markdown link/date checks. No
application, provider, security or product-acceptance authority changes.

Apply the [upgrade and recovery procedure](../docs/repopact-upgrade.md) before
any existing installed checkout transitions. Never allow mixed-version writers
or treat a Git-only backup as complete recovery custody. The generated dashboard
remains canonical and the existing audit freshness gate remains enforced.
WI043 tracks source qualification, evidence, and closeout.
