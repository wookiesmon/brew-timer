# Ebb scorecard: the gap to 1 million downloads

A living benchmark. The Living Bot re-reads this file at the start of every run, re-scores **only the areas on today's rotation**, updates "Ebb today", the score and the next fix, and appends a line to the log at the bottom. Full analysis and sources: [`research/08-million-download-gap.md`](research/08-million-download-gap.md).

**Scale:** 1 = missing or far behind · 2 = basic · 3 = on par with a typical indie app · 4 = on par with 1M+ apps · 5 = a reason people pick Ebb over them.
**BUILD-NOW** = offline, no network, vanilla JS, no new dependencies (the bot may build it). **OWNER** = needs money, accounts, a store, a backend or a legal sign-off (goes to BACKLOG → Gated).

*Baseline scored 2026-12-24 against v4. Last update 2026-12-31 (Thu: UI polish & speed). Total 29/50.*

## Scores

| Area | What 1M+ apps do | Ebb today | Score | Biggest gap | Next concrete fix |
|---|---|---|---|---|---|
| **Distribution** | Store listings are the default discovery path: Finch (~600K downloads/month, est.), Calm, Headspace, Bevel and Gentler Streak all live in both stores, with Editors' Choice and awards driving spikes. Noom localized its store listing into 11 languages. | Web only, under a timer repo's address. Store-ready manifest (shipped 2026-12-27): description, categories, two screenshots, two shortcuts (#sos, #checkin), lang/dir; Open Graph/Twitter link previews with a 1200×630 image. Separate `tidely` repo created; waiting for Claude GitHub access. | **2** | Still in no store, and the address isn't brandable. Play requires a privacy policy URL (now done) and a Health apps declaration. | OWNER: give Claude access to `tidely`, then buy the domain. BUILD-NOW after that: move the app, rename it to Tidely, set up `assetlinks.json` for a Play TWA. |
| **Activation / onboarding** | Noom runs a long (77–113 screen) personalization quiz that ends in a predicted goal date; Finch hands you a pet in minute one; Calm says "press play" on day one. All give a first win before any ask. | 7-step wizard with no signup that ends with an honest "what to expect" line, then a guided 60-second first reset (shipped 2026-12-28) with Start and Skip on one card; finishing it ticks the morning-breathing habit. Then an Add to Home Screen tip: iPhone steps, or the browser's Install button where offered. | **4** | No personal goal or predicted date (Noom-style); the summary is a list rather than a plan you can see. | BUILD-NOW: a "your next 12 weeks" visual plan on the summary step (phase dates, first check-in day). |
| **Retention / habit loop** | Finch D1/D7 ≈ 54%/37% (est.), driven by home-screen widgets and a forgiving pet. Duolingo's Streak Wager added +14% D7, and freezes lifted daily actives. Gentler Streak counts rest days. Category median D1/D7/D30 ≈ 25%/10%/5%. | Time-of-day habit slots, Calm Score ring, morning briefing, SOS reset, daily lesson, two-minute habits, gentle catch-up. Calendar reminders (shipped 2026-12-29): a locally built `.ics` of 4 daily alarms timed to the schedule (morning light, last caffeine, dim lights + check-in linking to `#checkin`, wind-down linking to `#sos`), offered once from day 2 and kept on Plan. | **3** | Reminders are fixed once downloaded (a schedule change means downloading again); no weekly recap or milestones. | BUILD-NOW: the weekly story recap, then gentle milestones. |
| **Core value / features** | One score + one plan (Bevel, Oura Today), stress → action (Welltory, How We Feel), honest free tiers. | 12-week program timed to the user's day, check-ins, PSS-10, breathing presets, insights, 79-item supplement catalog with safety checks, Apple Health via Shortcut, SOS reset, two-minute habits, daily lesson, calendar reminders. Sleep debt (shipped 2026-12-30): a 14-night balance against the profile's sleep need, shown on Progress with a Reset button and in the morning briefing, where high debt tempers "Ready". | **4** | No single readiness word that combines sleep, HRV and resting HR against the user's own baseline; the plan can't be edited. | BUILD-NOW: Recovery Reserve, then edit/skip habits. |
| **UI polish & speed** | Native-feel motion, instant launch, widgets and lock-screen surfaces (Finch, Strava), calm design (Smashing 2026). | Brew-timer craft: press feedback, view transitions, drawn icons, light/dark. Fonts bundled (shipped 2026-12-31): Fraunces 500/600 and Inter 400/500/600 as Latin-subset WOFF2 (108 KB), preloaded and cached offline; zero off-origin requests on load. Offline app 398 KB with a 480 KB budget enforced by the smoke test. | **4** | No widgets or lock-screen surface (a web app can't have them); no real-device speed numbers yet. | BUILD-NOW: measure first paint on a mid-range phone after the Tidely move; OWNER: native wrapper (Capacitor) later for widgets. |
| **Accessibility** | How We Feel ships reduce-motion and haptics-off; Apple Design Award winners (Gentler Streak) are VoiceOver-clean. The EU Accessibility Act (June 2025) points to EN 301 549 / WCAG 2.1 AA. | 44 px targets, focus kept after re-renders, `prefers-reduced-motion`, `aria-live` breathing cue, `lang` set per language. | **3** | No in-app reduce-motion / haptics-off / larger-text settings; no automated a11y check; charts have no text alternative. | BUILD-NOW: Settings toggles for reduce motion and haptics; `aria-label` summaries on sparklines ("Stress down 1.2 over 4 weeks"). |
| **Growth / virality** | Strava Year in Sport collectible cards; Calm shares a session with a 30-day guest pass after "Nice work!"; Headspace found incentive-free referrals work best. | "Share my week" card on Progress (shipped 2026-12-26): a locally drawn PNG with days showed up, average Calm Score, plan %, resets, and an optional waist change (off by default), sent through `navigator.share` or saved. | **2** | No invite or challenge link yet, and the card isn't offered at the right moments (after a reset, days 7/28/56/84). | BUILD-NOW: "reset with me" (`#sos`) and 84-day challenge (`#challenge`) links, and offer the card at milestones. |
| **Ratings & trust** | Rating prompts after a success moment (Apple shows at most 3 per year; Play has a hidden quota). Privacy labels; Bevel, Oura and WHOOP show clinicians or advisors. | Honest wellness-only copy, evidence grades, safety screen, no account. `privacy.html` (shipped 2026-12-27) in EN/KO, linked from Settings, honest about the Google Fonts request. One-time day-7 "Is Ebb helping?" check: yes → share, not yet → feedback page. | **3** | No "About and evidence" page and no medical-reviewer badge. Ratings need a store listing first. | BUILD-NOW: an About and evidence sheet. OWNER: medical reviewer. |
| **Content & localization** | Noom: 5 app languages, 11 listing languages, +480% Japan revenue. Localization studies report ~2× downloads per localized country. Calm/Headspace drip new content weekly. | EN + KO, fully localized including catalog and sync. A 30-second daily lesson (28 lessons, EN/KO, shipped 2026-12-26) explains the why behind each habit. Safety watch 2026-12-26: ashwagandha note updated with the UK FSA and German BfR advice. | **3** | Only two languages; the 28 lessons repeat three times over 12 weeks; nothing new after week 12. | BUILD-NOW: Spanish (`i18n/es.js`), then a second lesson set for weeks 5–12. |
| **Monetization readiness** | Free core + paid depth, web checkout to avoid store fees; RevenueCat/Adapty paywalls; H&F paywall conversion ~3–7%. | Everything free; no license key, no analytics, no payments. Plan exists in `BUSINESS_PLAN.md`. | **1** | Not needed for downloads, but needed to fund store fees and a medical reviewer. | OWNER: approve license-key Plus tier and privacy-safe analytics. Bot keeps the free core intact. |

**Total: 23 / 50.** Biggest levers for downloads: Distribution (1), Growth (1). Biggest lever for retention: Retention (2).

## Rotation

The bot runs every day; on each run it reviews the areas for that weekday (local date), re-scores them, and picks its 1–2 build items from those areas first (after test failures and user feedback, per `LIVING_BOT.md`).

| Day | Areas reviewed | Typical questions |
|---|---|---|
| **Mon** | Activation / onboarding | Can a new user get a first win in under 2 minutes? How many taps from first open to first logged action? |
| **Tue** | Retention / habit loop | What brings a user back tomorrow, on day 7, on day 30? Is anything punishing a missed day? |
| **Wed** | Core value / features | Does every score lead to an action? What would a Bevel/Welltory user miss? |
| **Thu** | UI polish & speed · Accessibility | Bytes shipped, first paint, third-party requests, 390 px light/dark screenshots, VoiceOver labels, reduce-motion. |
| **Fri** | Growth / virality · SEO | Is there a shareable moment this week? Meta tags, landing copy, keywords from `business/04-growth-roadmap.md` §1.5. |
| **Sat** | Content & localization · Safety | String coverage per language, new-language readiness, safety watch on catalog items, wording rules. |
| **Sun** | Distribution · Store readiness · Ratings & trust | Manifest/PWABuilder readiness, privacy page, store screenshots and copy, rating/feedback flow, owner-decision status. |

## North-star metrics

Ebb has **no analytics** (gated in BACKLOG). Until the owner approves privacy-safe analytics, use the proxies below. None of them send health data anywhere.

| Metric | Definition | Category benchmark | Ebb target (90 days after store launch) | Privacy-safe proxy today |
|---|---|---|---|---|
| **Activation** | % of first opens that finish onboarding **and** log one action (check-in, reset, habit) within 24 h | No public H&F median; strong apps report 40–60% | **≥ 50%** | Anonymous cookieless page counter on the landing page (owner) vs. Play Console installs; in-app, an on-device "first action" flag the user can see in Settings ("Your stats") |
| **D1 retention** | % of activated users active on day 1 | Median ~25%; strong 35–45%; Finch ~54% (est.) | **≥ 40%** | Play Console / App Store Connect retention (no SDK needed, aggregate) once in stores |
| **D7 retention** | Active on day 7 (±1) | Median ~10%; strong 15–22%; Finch ~37% (est.) | **≥ 22%** | Same store consoles; voluntary opt-in "send anonymous weekly ping" only after analytics is approved |
| **D30 retention** | Active on day 30 (±2) | Median 3–8% depending on source; strong 8–12% | **≥ 12%** (also the gate for a native iOS build) | Store consoles; cohort members' self-reports in Kakao/Discord |
| **Weekly active loggers** (north star) | Users logging ≥ 3 days in a week | n/a | **≥ 30% of monthly actives** | Store "monthly active" vs. founder's cohort spot checks; in-app the user sees their own "days logged this week" |
| **12-week completion** | % of activated users who log the day-84 checkpoint | Most programs < 10% | **≥ 6% of all users, ≥ 40% of cohort members** | Count of public share cards / "I finished" posts using the challenge hashtag; cohort roll calls |
| **Store rating** | Average rating, both stores | Finch 4.9, Calm/Headspace ~4.8, Bevel ~4.8 | **≥ 4.7 with ≥ 500 ratings** by month 3 | Pre-store: feedback-email ratio of happy vs. unhappy replies from the day-7 sheet |

Rule for the bot: never add a tracking SDK, beacon or network call to reach these numbers. Proxies must be either aggregate store-console data, voluntary user actions (sharing, email), or on-device stats the user can see.

## Log

- 2026-12-24: Baseline (23/50). Top fixes queued: store-ready manifest + meta, first-win onboarding finish, catch-up + `.ics` reminders, share card, self-hosted fonts, privacy page. Owner decisions: custom domain + Play TWA, App Store wrap, analytics.
