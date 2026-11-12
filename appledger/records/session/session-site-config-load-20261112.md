---
format_version: 0.1.0
id: session-site-config-load-20261112
kind: session
title: Load site config without a nested Vite server
record_status: active
created_at: 2026-11-12T14:33:07.000Z
updated_at: 2026-11-12T14:33:59.000Z
recorded_by:
  id: cursor
  type: agent
visibility: internal
relations: []
claims: []
data:
  session_id: session-site-config-load-20261112
  accomplished:
    - "Site config is bundled with esbuild instead of a nested Vite ssrLoadModule. That loader left fetchModule unanswered and timed out after 60 seconds."
    - "The UXcalibur site build completed with the patched installed getfilepress and wrote five redirect rules, including /home and /writing/*."
  left_off: "The loader fix is committed on local main, one commit ahead of origin, and patched into UXcalibur's installed getfilepress 0.1.55. Published getfilepress still has the timeout. No publication, push, or phase transition."
  next_steps:
    - Publish getfilepress so an engine sync keeps the config loader fix.
    - Retry the UXcalibur ship before that sync, while the installed package is still patched.
---

The nested Vite server hung while the outer Vite build was loading this config. Esbuild reads the same config, aliases getfilepress to the config-only entry, and returns in well under a second.
