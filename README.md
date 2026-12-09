# Beanbox: a deliberately flawed sample app

**This is not a real shop and holds no real data.** Beanbox is a tiny Next.js + Supabase order app, written the way an AI coding tool often writes one, kept public so anyone can watch [Seatrial](https://seatrial.io) scan it.

Its first version has three plain problems, on purpose:

1. A secret database key written into page code, where every visitor's browser can read it.
2. An order route where one signed-in customer can read another customer's order by changing the id.
3. An admin page that lists every customer's orders with no sign-in at all.

The key is made up: it belongs to no Supabase project and unlocks nothing.

The commit after that fixes all three, and Seatrial's re-scan comes back clean.

## Status

<!-- fleet-readme-status -->
<!-- fleet-readme-observed 1b3f5fda52ae0210b614c957b55c08e19815dabb2a59bb8e98829d5da6153386 -->
verified 2026-12-09 00:15:00 CST against git 32f3bbea9184f5e0367513a972f18adf2372e300; creds vault names.

- Code: 1 commits changed 4 files since the README was last edited (2026-12-08 CST), 2026-12-08 CST to 2026-12-08 CST. Areas: app (4). This is a source observation, not proof of a working capability.
- Deployment: unverified; no successful production deployment was confirmed by this run.
- Database activity: unverified; no live aggregate was confirmed.
- Provider accounts: unverified; the creds vault holds no credentials named for this project.
- Product capabilities: unverified by this automated pass; check a live source before asserting what works.

