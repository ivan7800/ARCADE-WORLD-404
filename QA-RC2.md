# RC2 — Quality & Stability

User confirmed RC1 works in their environment. Static catalog audit: 49 unique entries, 45 with artwork references, 47 web candidates, 2 repository-only entries. HTTPS syntax checked, not live availability.

Run `node tests/audit.mjs` for static checks and `node tests/audit.mjs --links` for HTTP checks. Node 20+ required. HTTP success does not prove gameplay or iframe compatibility.

Pending: browser smoke test, physical controllers/mobile/Steam Deck, visual acceptance, performance, PWA install, secret room. GOLD not granted.
