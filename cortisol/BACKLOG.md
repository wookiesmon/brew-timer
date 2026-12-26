# Ebb backlog

The Living Bot takes items from the top of **Next** (see `LIVING_BOT.md`). The owner can reorder this list, add items, or mark a gated item `[approved]`.

## Next
1. **Reset-with-me and challenge links** (scorecard: Growth 2/5). `#sos` and `#challenge` deep links with a Share button after a reset; offer the "Share my week" card at days 7/28/56/84.
2. **Store-readiness pack** (scorecard: Distribution 1/5, Trust 2/5). Manifest `description`, `categories`, `screenshots` and `shortcuts` (Stressed-now, Check-in); Open Graph and Twitter preview tags; `privacy.html` ("no data collected", true once fonts are self-hosted); an About & evidence sheet linking the research.
3. **Calendar reminders (.ics)** (scorecard: Retention 2/5). Download the day's key times as calendar alarms that fire offline. This is the only kind of reminder an iPhone web app can schedule.
4. **Onboarding that ends in a first win** (scorecard: Activation 3/5). The last onboarding step runs a guided 60-second reset, then shows an honest outcome line and an optional waist measurement, then an install hint (Add to Home Screen).
5. **Self-hosted fonts** (scorecard: Speed 3/5, Trust). Serve Fraunces and Inter from `cortisol/fonts/` (WOFF2, cached by the worker) and drop the Google Fonts request, so no third-party request carries the user's IP address. Add a page-weight check to the smoke test.
6. **One-time "Is Ebb helping?" check on day 7** (scorecard: Ratings 2/5). A gentle yes / not yet; "yes" offers to share Ebb; "not yet" opens a feedback note. Never ask again after an answer.
7. **Spanish (es).** Add `i18n/es.js` (plus catalog and sync files) with the same keys as `en.js`; Latin-American Spanish, wellness-only wording, Latin-friendly food examples. Add "es" to `LANGS` in `app.js` and the files to `SHELL` in `sw.js`.
8. **Sleep-debt tracker** (trend: Rise). A weighted 14-night estimate against the sleep need from the profile, capped at 20 h, with a Reset link. Show it in the morning briefing.
9. **Recovery reserve** (trend: one score, one plan). HRV, resting HR and sleep against the user's own 28-day baseline; appears only after 7 days of data; clearly labelled as not a hormone reading. Feeds the briefing's readiness word.
10. **Weekly story recap** (trend: recaps). 3–5 swipeable cards on Progress comparing this week with last: stress, sleep, habits %, waist, best reset. Replaces the plain weekly recap idea.
11. **Verify on a real iPhone:** the Korean Shortcut action names, Health reads while locked, and steps/sleep double counting (see `research/06-health-sync.md`). Re-check catalog upper limits against the NIH ODS pages.
12. **K-PSS-10 wording check.** Replace the Korean PSS-10 items with the validated K-PSS-10 text, and confirm PSS-10 licensing (Mapi Trust) before the paid launch.
13. **Phase-completion recap** on days 28, 56 and 84: before/after numbers plus "What helped most?", saved to a note.
14. **Chronotype timing.** A free-day sleep question in the profile that shifts light, caffeine and training suggestions.
15. **Edit and skip habits.** Hide habits that don't apply and add custom ones, stored as overrides in settings with a data migration.
16. **Doctor-ready summary.** A print view (save as PDF) of measurements, PSS-10, supplements with warnings, and the tests list.
17. **CSV export** of daily check-ins and weekly measurements.
18. **Gentle milestones:** 10 resets, 30 check-ins, first 1 cm off the waist. Celebrate quietly; never show a lost streak.

## Gated (owner must mark `[approved]` first)
- Native iOS/Android app (Capacitor) with real background sync from Apple Health (HealthKit) and Health Connect; replaces the Shortcut bridge. See `research/06-health-sync.md`.
- Oura / WHOOP / Garmin cloud sync (needs OAuth and a small backend).
- Anonymous privacy-friendly analytics (PostHog in anonymous mode or Plausible).
- Plus tier unlocked by a license key (Stripe/Lemon Squeezy/Toss payment links) — see `business/BUSINESS_PLAN.md`.
- Opt-in encrypted cloud backup (Supabase).
- AI coach and weekly write-up (Claude API, aggregate data only, opt-in).
- Photo or voice meal logging that checks protein and fiber rather than counting calories.
- Small accountability groups for the 84-day challenge (accounts + server).
- GLP-1 companion and peri/menopause modes (clinical content review first).
- Lab-test affiliate links at checkpoints, disclosed next to each link.

## Done
- v6: 30-second daily lesson (28 lessons, EN/KO) and a "Share my week" canvas card (local PNG, waist change off by default); ashwagandha note updated with the 2026 UK/German regulator advice.
- v5: two-minute habits (a "2 min" chip on each habit; counts half, or fully on easy days) and gentle catch-up (welcome-back after 2+ empty days: resume, or pause the program clock; then three easy days; no lost-streak wording).
- v4 (first evolution cycle): brew-timer UI craft (press feedback, view transitions, fewer borders with real elevation, haptics, score flash, drawn icons); code split into index.html / app.css / app.js; `tests/smoke.js` end-to-end test; "Stressed right now?" 1-minute reset with before/after tension and trigger tag; morning briefing card.
- v3: My supplements (79-item catalog in EN/KO with daily upper limits, safety-flag clashes, pairwise interactions, lab-test warnings, skip flags, program overlap) and Apple Health sync via a one-time Shortcut (clipboard or #sync link).
- v2: onboarding wizard (language, age/sex, units, schedule, lunch habit, existing activity and days, wearable, safety, personal summary); every habit timed from the user's day; training week built around the user's activity; English + Korean; lb/in support.
- v1: Today / Check-in / Breathe / Progress / Plan tabs, onboarding with a safety screen, tiered supplements, PSS-10, offline worker.
