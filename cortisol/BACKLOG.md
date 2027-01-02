# Ebb backlog

The Living Bot takes items from the top of **Next** (see `LIVING_BOT.md`). The owner can reorder this list, add items, or mark a gated item `[approved]`.

## Next
1. **Reset-with-me and challenge links** (scorecard: Growth 2/5). `#sos` and `#challenge` deep links with a Share button after a reset; offer the "Share my week" card at days 7/28/56/84.
2. **About and evidence sheet** (scorecard: Trust 3/5). A page that says who made Ebb, what it is and isn't (wellness, not medical), how habits and supplements were graded, and links to the research; linked from Settings and `privacy.html`.
3. **"Your next 12 weeks" plan view** (scorecard: Activation 4/5). On the summary step: phase dates, the first PSS-10 retest and waist check days, drawn as a simple timeline.
4. **Recovery reserve** (trend: one score, one plan). HRV, resting HR and sleep against the user's own 28-day baseline; appears only after 7 days of data; clearly labelled as not a hormone reading. Feeds the briefing's readiness word.
5. **Weekly story recap** (trend: recaps). 3–5 swipeable cards on Progress comparing this week with last: stress, sleep, habits %, waist, best reset. Replaces the plain weekly recap idea.
6. **Verify on a real iPhone:** the Korean Shortcut action names, Health reads while locked, and steps/sleep double counting (see `research/06-health-sync.md`). Re-check catalog upper limits against the NIH ODS pages.
7. **K-PSS-10 wording check.** Replace the Korean PSS-10 items with the validated K-PSS-10 text, and confirm PSS-10 licensing (Mapi Trust) before the paid launch.
8. **Phase-completion recap** on days 28, 56 and 84: before/after numbers plus "What helped most?", saved to a note.
9. **Chronotype timing.** A free-day sleep question in the profile that shifts light, caffeine and training suggestions.
10. **Edit and skip habits.** Hide habits that don't apply and add custom ones, stored as overrides in settings with a data migration.
11. **Doctor-ready summary.** A print view (save as PDF) of measurements, PSS-10, supplements with warnings, and the tests list.
12. **CSV export** of daily check-ins and weekly measurements.
13. **Gentle milestones:** 10 resets, 30 check-ins, first 1 cm off the waist. Celebrate quietly; never show a lost streak.
14. **Automated accessibility check**: bundle axe-core into the test only (not the app) and fail on serious WCAG 2.1 AA issues; also screenshot at 200% text zoom.
15. **Spanish store listing**: app-store / PWA listing copy and screenshots in Spanish (wellness-only wording).

## Gated (owner must mark `[approved]` first)
- Native Spanish review of `research/12-spanish-review.md` before the Spanish-market launch (needs a native speaker; owner to arrange).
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
- v13: Spanish (es.js, catalog.es.js, sync.es.js, privacy section); es-US → imperial and es-US dates; translation guard in the smoke test for every language (keys, {placeholders}, HTML tags, claim wording; proved by planting errors); English Zone 2 lesson reworded.
- v12: accessibility — in-app Motion (Reduce) and Vibration (Off) settings in Plan → Settings (html.rm mirrors the reduced-motion CSS; both vibration call sites honour the setting); spoken summaries on all 3 line charts and 4 sparklines (EN/KO); 8 new smoke checks.
- v11: fonts bundled (Fraunces + Inter Latin WOFF2, OFL licences in `fonts/`, preloaded, in the offline cache); Google preconnects removed; privacy page updated (EN/KO); smoke test checks zero off-origin requests, font loading and a 480 KB offline-size budget.
- v10: sleep debt (14-night balance vs the profile's need, last week in full and the week before at half weight, long nights pay it back, missing nights skipped, 0–20 h), shown on Progress with Reset and in the morning briefing, where high debt tempers "Ready".
- v9: calendar reminders (`.ics` built on the device, 4 daily alarms timed to the schedule, floating local times, RFC 5545 line folding), a one-time Today prompt from day 2, and safety updates for berberine (heart flag) and turmeric (Health Canada label).
- v8: onboarding ends in a guided 60-second first win (Start/Skip on one card; counts the morning-breathing habit), an honest "what to expect" pace line, and an Add to Home Screen tip (iPhone steps, or the browser's Install button), dismissible for good.
- v7: store-readiness pack (manifest description/categories/screenshots/shortcuts, Open Graph tags + og.jpg, `privacy.html` EN/KO linked from Settings), `#sos`/`#checkin` links that also work while the app is open, a one-time day-7 "Is Ebb helping?" check, a rest-day briefing fix, and a melatonin safety update (2026 heart-failure signal; clashes with the heart flag).
- v6: 30-second daily lesson (28 lessons, EN/KO) and a "Share my week" canvas card (local PNG, waist change off by default); ashwagandha note updated with the 2026 UK/German regulator advice.
- v5: two-minute habits (a "2 min" chip on each habit; counts half, or fully on easy days) and gentle catch-up (welcome-back after 2+ empty days: resume, or pause the program clock; then three easy days; no lost-streak wording).
- v4 (first evolution cycle): brew-timer UI craft (press feedback, view transitions, fewer borders with real elevation, haptics, score flash, drawn icons); code split into index.html / app.css / app.js; `tests/smoke.js` end-to-end test; "Stressed right now?" 1-minute reset with before/after tension and trigger tag; morning briefing card.
- v3: My supplements (79-item catalog in EN/KO with daily upper limits, safety-flag clashes, pairwise interactions, lab-test warnings, skip flags, program overlap) and Apple Health sync via a one-time Shortcut (clipboard or #sync link).
- v2: onboarding wizard (language, age/sex, units, schedule, lunch habit, existing activity and days, wearable, safety, personal summary); every habit timed from the user's day; training week built around the user's activity; English + Korean; lb/in support.
- v1: Today / Check-in / Breathe / Progress / Plan tabs, onboarding with a safety screen, tiered supplements, PSS-10, offline worker.
