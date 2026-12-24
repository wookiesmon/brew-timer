# Ebb backlog

The Living Bot takes items from the top of **Next** (see `LIVING_BOT.md`). The owner can reorder this list, add items, or mark a gated item `[approved]`.

## Next
1. **Spanish (es).** Add `i18n/es.js` (plus catalog and sync files) with the same keys as `en.js`; Latin-American Spanish, wellness-only wording, Latin-friendly food examples. Add "es" to `LANGS` in `app.js` and the files to `SHELL` in `sw.js`.
2. **Gentle catch-up** (trend: forgiving motivation). After 2+ days with no activity, Today offers "Pick up where you left off" or "Pause the program clock" (shifts the start date), then three days of two-minute habits. Never show a lost streak.
3. **Two-minute habits.** Each habit gets a tiny version (e.g. 1 breath cycle, 2-min walk); doing the tiny version counts 0.5 toward the score. Store as `done[id] = 0.5` through `normalize()`.
4. **Sleep-debt tracker** (trend: Rise). A weighted 14-night estimate against the sleep need from the profile, capped at 20 h, with a Reset link. Show it in the morning briefing.
5. **Recovery reserve** (trend: one score, one plan). HRV, resting HR and sleep against the user's own 28-day baseline; appears only after 7 days of data; clearly labelled as not a hormone reading. Feeds the briefing's readiness word.
6. **Weekly story recap** (trend: recaps). 3–5 swipeable cards on Progress comparing this week with last: stress, sleep, habits %, waist, best reset. Replaces the plain weekly recap idea.
7. **"My 12 weeks" share card.** Canvas PNG of progress (waist change off by default), for the founder's 84-day challenge and New Year. Uses `navigator.share` when available.
8. **Calendar reminders.** Download an .ics with the day's key times (caffeine cutoff, workout, wind-down) as alarms that the phone's own calendar fires offline. Replaces the local-notifications idea: iPhone web apps can't schedule notifications without a server.
9. **Verify on a real iPhone:** the Korean Shortcut action names, Health reads while locked, and steps/sleep double counting (see `research/06-health-sync.md`). Re-check catalog upper limits against the NIH ODS pages.
10. **K-PSS-10 wording check.** Replace the Korean PSS-10 items with the validated K-PSS-10 text, and confirm PSS-10 licensing (Mapi Trust) before the paid launch.
11. **Phase-completion recap** on days 28, 56 and 84: before/after numbers plus "What helped most?", saved to a note.
12. **Chronotype timing.** A free-day sleep question in the profile that shifts light, caffeine and training suggestions.
13. **Edit and skip habits.** Hide habits that don't apply and add custom ones, stored as overrides in settings with a data migration.
14. **Doctor-ready summary.** A print view (save as PDF) of measurements, PSS-10, supplements with warnings, and the tests list.
15. **CSV export** of daily check-ins and weekly measurements.
16. **Gentle milestones:** 10 resets, 30 check-ins, first 1 cm off the waist. Celebrate quietly; never show a lost streak.
17. **Quick-log shortcuts.** Manifest `shortcuts` (Android long-press) for Stressed-now (`#sos`) and Check-in.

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
- v4 (first evolution cycle): brew-timer UI craft (press feedback, view transitions, fewer borders with real elevation, haptics, score flash, drawn icons); code split into index.html / app.css / app.js; `tests/smoke.js` end-to-end test; "Stressed right now?" 1-minute reset with before/after tension and trigger tag; morning briefing card.
- v3: My supplements (79-item catalog in EN/KO with daily upper limits, safety-flag clashes, pairwise interactions, lab-test warnings, skip flags, program overlap) and Apple Health sync via a one-time Shortcut (clipboard or #sync link).
- v2: onboarding wizard (language, age/sex, units, schedule, lunch habit, existing activity and days, wearable, safety, personal summary); every habit timed from the user's day; training week built around the user's activity; English + Korean; lb/in support.
- v1: Today / Check-in / Breathe / Progress / Plan tabs, onboarding with a safety screen, tiered supplements, PSS-10, offline worker.
