# 08 — The million-download gap: what 1M+ health apps share, and where Ebb falls short

*Growth Strategy team · researched 2026-12-24 · builds on `07-trends-2026-12.md` (product trends) and `business/04-growth-roadmap.md` (go-to-market). Neither is repeated here; this report is about **distribution, activation, retention, ratings, virality and trust mechanics**. The scored summary lives in [`../SCORECARD.md`](../SCORECARD.md).*

**Method.** Web search only (no page fetches), so every claim comes from search-result summaries. Download, revenue and retention numbers for private companies are third-party estimates and disagree; treat them as directional. Store rules change often: verify on Apple's and Google's own pages before acting. Sources are listed at the end by section.

---

## 0. The one-paragraph answer

The apps on the list (Finch, Calm, Headspace, Rise, Bevel, Welltory, Stoic, How We Feel, Gentler Streak, Zero, Noom, MacroFactor, Habitica, Streaks, Fabulous, Atoms) differ in almost everything except five things: **(1) they are in both app stores**, where nearly all health-app discovery happens; **(2) they deliver a felt result on day one**; **(3) they give the user a reason to come back that lives outside the app** (a notification, a widget, a pet that misses you); **(4) they ask for ratings at a success moment** and have 4.7+ averages with tens of thousands of ratings; **(5) they make the result shareable.** Ebb's product depth (score 4/5) is already competitive. Its distribution (1/5) and growth loops (1/5) are not. **A PWA on a GitHub sub-path cannot reach a million downloads; a Play Store listing plus a share loop is the minimum viable path.**

---

## 1. Distribution

### 1.1 Why stores matter
- Every 1M+ app in the comparison set is store-first. Finch alone is estimated at ~600K downloads a month with 315K ratings at 4.9 (Adapty paywall library estimate) and ~75% US users with "almost no ads" (Gamigion). Gentler Streak's growth came from Editors' Choice and an Apple Design Award. Bevel's spike came from Apple Watch App of the Year (07 report).
- Downloads in the category are flat (~3.96B in 2025, per 07), so new apps win share through **store features, store search and word of mouth**, not through the open web.
- Ebb today: `https://wookiesmon.github.io/brew-timer/cortisol/`. Problems:
  1. **Not brandable or memorable.** "brew-timer" in the URL confuses users and search engines.
  2. **Shared origin** with the brew timer, so storage, service-worker scope and permission prompts are shared.
  3. **A Trusted Web Activity can't be verified** on this URL: Digital Asset Links must be served at `https://<host>/.well-known/assetlinks.json`, i.e. the root of `wookiesmon.github.io`, which this repo doesn't control. Without verification the Play app falls back to a Custom Tab with a browser URL bar.

  **Fix:** a custom domain (e.g. `ebb.<tld>` or a short name; about $10–20 a year) pointed at GitHub Pages, so `/.well-known/` is under the owner's control. This is the first owner decision because everything else depends on it.

### 1.2 Google Play via Trusted Web Activity (recommended first store)
A TWA is an Android app that opens the PWA full-screen in Chrome with no URL bar. Google's official codelab "Adding your PWA to Google Play" and the Chrome TWA quick start cover the steps:

1. **Prerequisites.** Custom domain on HTTPS; manifest with 512 px and maskable icons (Ebb has both), `start_url`, `scope`, `display: standalone` (has these); Lighthouse PWA checks passing.
2. **Generate the Android project.** Either:
   - **Bubblewrap CLI** (`npm i -g @bubblewrap/cli`, `bubblewrap init --manifest https://<domain>/manifest.json`, `bubblewrap build`). It creates a signing key and an `.aab`. Current docs say Bubblewrap **no longer writes `assetlinks.json` for you**; use `bubblewrap fingerprint` to get the SHA-256.
   - **PWABuilder** (pwabuilder.com, free, MIT): paste the URL, download the Android package (it uses Bubblewrap internally) plus a pre-filled `assetlinks.json`. Lowest-effort path for a non-Android developer.
3. **Digital Asset Links.** Publish `/.well-known/assetlinks.json` with the package name and **both** SHA-256 fingerprints: the local upload key **and** the Play App Signing key from Play Console (they differ; a missing one is the most common cause of the URL bar showing). With GitHub Pages, add an empty `.nojekyll` (already present at the repo root) so `.well-known` is served.
4. **Play Console.** One-time **$25** registration fee and identity verification.
   - A **personal** account created after 13 Nov 2023 must run a **closed test with at least 12 testers opted in for 14 continuous days** before it can apply for production. Internal and open testing don't count. Budget about 3 weeks for the first launch.
   - An **organization** account skips this but needs a D-U-N-S number (up to ~30 days).
   - Practical path for Ebb: personal account, recruit 12+ testers from the founder's audience and the Korean Kakao room (they become the first raters).
5. **Listing.** Data-safety form (Ebb: no data collected or shared, if fonts are self-hosted, see §6), content rating questionnaire, health-app declaration, privacy policy URL (required), 2–8 phone screenshots, feature graphic (1024×500), short description (80 chars), full description (4,000 chars).
6. **Updates.** Web updates ship instantly without store review; only manifest/icon/package changes need a new `.aab`.

**Effort:** 1–2 dev-days for the package and asset links + 1 day for the listing + the 14-day test window. **Cost:** $25 + domain.

Bonus: the same PWABuilder run produces a **Microsoft Store** package (one-time fee for a developer account, PWAs accepted as hosted apps). Low effort, small audience; do it after Play.

### 1.3 Apple App Store (later, with native value)
- Apple doesn't accept PWAs as-is. Options: **PWABuilder's experimental iOS package** (WKWebView Xcode project) or **Capacitor** (already in the business plan). Since 28 April 2026 submissions must be built with Xcode 26 / iOS 26 SDK (per a 2026 guide), so a Mac is needed.
- **Guideline 4.2 (Minimum Functionality)** is the real barrier. Developer-forum reports show thin wrappers rejected even with location, clipboard or push added: "if the app can run in a browser as web pages, it does not meet minimum functionality."
- What makes an Ebb iOS build defensible: **HealthKit read** (replaces the Shortcut bridge, research/06), **local notifications** (no server), **a home-screen/lock-screen widget** (Calm Score, "I'm stressed" button), a breathing **Live Activity**, and haptics. These are the same features that drive Finch's retention, so the native build pays twice.
- **Cost:** Apple Developer Program $99 a year (verify current price); Small Business Program cuts the commission to 15% under $1M revenue. **Effort:** 5–8 dev-days for the shell + store listing (growth roadmap §3.3), +4–6 days for HealthKit and widgets.
- **Gate:** the business plan already says go native when D30 ≥ 15% or MRR ≥ $1k. Recommend a softer gate for iOS: **once the Play listing has 4.6+ and the share card exists**, because store presence itself is the biggest download lever and the US launch market is iPhone-heavy.

### 1.4 Web SEO and a landing page
- Ebb is a single-page app whose meaningful content is rendered by JavaScript. Google renders JS, but the app shell model can leave the initial HTML without real content, and content behind buttons or hash fragments is weak for indexing (Google JS SEO basics; web.dev). The app itself shouldn't be the SEO surface.
- **Landing page** (static HTML, no JS needed): one page per language (`/`, `/ko/`, later `/es/`) with `hreflang` alternates, a title like "Free 12-week stress belly reset, no signup", the three proof points (free & private, measured with a tape, honest), 3 screenshots, an FAQ that answers the searches in growth-roadmap §1.5 ("does cortisol cause belly fat", "cortisol face", "magnesium for stress"), "Open the app" and store badges, and the privacy summary.
- **Evergreen articles** (static, `/learn/...`): myth-vs-evidence posts reusing `PLAN.md` and `research/` content. These capture the "cortisol" search wave the business plan describes.
- **Share meta:** Open Graph and Twitter Card tags with a 1200×630 image on both the landing page and the app, so every shared link previews well. The app currently has none.
- **Effort:** landing page 1–2 days; OG meta 1 hour. Both are BUILD-NOW once a domain exists (the meta tags can ship today).

### 1.5 Store listing (ASO) basics
- iOS: name 30 chars, subtitle 30, keyword field 100. Apple ignores keyword density, so don't repeat words across the three. Google Play indexes the full description.
- The **first three screenshots** carry most of the conversion; make each a single benefit with a caption, not a UI dump.
- Suggested EN listing: **Name** "Ebb: Stress & Belly Reset" · **Subtitle** "12-week calm habits, no signup" · **Keywords** cortisol, waist, breathing, sleep, HRV, magnesium, habit, tracker, anxiety, relax, wellness, men, women, 40s, 50s.
- Screenshot order: (1) Today ring + "One plan built around your day"; (2) "Stressed? 60-second reset" with the before/after tension; (3) "Measured with a tape, not a gimmick" (Progress); (4) supplement safety check; (5) "No account. Data stays on your phone."
- Localize the listing into KO and ES before translating more of the app: Noom localized its **listing** into 11 languages but its app into only 5 and saw +80% international Android revenue and +480% in Japan; a widely cited (older) Distomo study found ~128% more downloads per localized country.
- Use App Store product-page experiments / Play store-listing experiments, one element at a time.

---

## 2. Activation: the day-one "aha"

- **Length is not the enemy; emptiness is.** Noom's quiz runs 77–113 screens and converts because each screen feeds a visible prediction (the goal date). RevenueCat argues onboarding is often *too short* and should be judged on what happens after it, not on completion.
- **Give value during onboarding, not after.** Finch hands you a pet; Calm plays a session; How We Feel offers a strategy right after the first check-in.
- **Ebb today:** a 7-step wizard ending on a personal summary, then the Today tab. Good personalization; no first win.
- **Fixes (BUILD-NOW):**
  1. **Finish onboarding with a 60-second guided reset** (the SOS flow already exists): tension before → breathe → tension after → "Your tension dropped 3 points. That's what the next 12 weeks build on." First Calm Score segment fills with a flash.
  2. **Show a predicted outcome line** in the summary, Noom-style but honest: "By week 4 most people notice better sleep first; the waist follows by week 8–12" (wording reviewed against the wellness-only rules).
  3. **Ask for one measurement** (waist) as the last step, optional, so the day-84 comparison exists from day one.
  4. **Offer home-screen install** right after the first win (Android `beforeinstallprompt`; iOS instructions sheet), because installed PWAs retain far better than tabs and only installed iOS PWAs can ever receive push.

---

## 3. Retention

### 3.1 Benchmarks (health & fitness)
| Source | D1 | D7 | D30 |
|---|---|---|---|
| UXCam 2026 (AppsFlyer 2025 data), median | ~25% | ~10% | ~5% |
| UXCam 2026, strong performers | 35–45% | 15–22% | 8–12% |
| Sendbird (via Lovable guide) | 20–27% | ~7% | ~3% |
| Adjust (via Business of Apps) | ~27% | — | ~8% |
| Braze | — | — | 3.9% iOS / 3.4% Android |
| **Finch (estimate, Deconstructor of Fun)** | **54%** | **37%** | — |

Fitness has the largest seasonal swing (January spike), so a **New Year launch window matters**; Ebb's 12 weeks from early January end in late March, a natural "spring reset" second wave.

### 3.2 What moves the numbers
- **A reason to return that lives outside the app.** Finch's retention is credited largely to **home-screen widgets** that keep the pet visible. Rise, Bevel and Streaks use notifications and widgets. Ebb has neither; an iOS PWA can't schedule local notifications without a push server. **BUILD-NOW stand-in:** `.ics` calendar reminders (BACKLOG #8), plus `navigator.setAppBadge()` where supported. **OWNER:** web push (needs a sender) or the native build (local notifications, widgets).
- **Streaks, but forgiving.** Duolingo's Streak Wager A/B test raised D7 by 14%; letting learners hold two freezes raised daily actives by 0.38% (small per user, large at scale); separating streak from daily goal gave +3.3% D14. Gentler Streak counts rest days and has sick/vacation states. For a stress app, Ebb should use a **"days shown up this week" count with built-in rest days** plus the gentle catch-up flow (shipped 2026-12-24), never a breakable streak.
- **Content drip.** Calm and Headspace add content weekly; Fabulous drips "journeys". Ebb's program changes by phase but has no daily novelty. **BUILD-NOW:** a "today's tip" pool (2–3 per program week, EN/KO/ES) drawn from `PLAN.md`, shown in the briefing.
- **Recaps.** Weekly story recap (BACKLOG #6) and phase recaps (#11) give a reason to open on day 7, 28, 56, 84, which are exactly the retention checkpoints.
- **Social accountability.** Habitica parties, Ladder teams. Needs accounts → OWNER (the Kakao/Discord cohorts in the business plan are the no-code version and should start now).
- **Rewards.** Finch's pet and Habitica's RPG are the extreme; for Ebb's brand, **quiet milestones** (BACKLOG #16) and collectible phase cards are the right dose.

---

## 4. Ratings and reviews

- **Apple:** `SKStoreReviewController` / `requestReview` shows at most **3 times per 365 days**; Apple decides whether it actually appears. Don't prompt twice for the same version.
- **Google:** the In-App Review API has an unpublished, time-bound quota (calling more than once in under a month may show nothing), reports nothing back, and Google warns **against a button that triggers it**.
- **Pattern used by top apps:** ask **right after a success moment**, never on launch or after an error, and only after the user has experienced the app. Many apps add a soft pre-question ("How's Ebb going?") and route unhappy users to feedback instead.
- **For Ebb (BUILD-NOW, store-agnostic):** on day 7+ after a completed reset where tension dropped, or after viewing a recap, show a one-time sheet: "Is Ebb helping?" → **Yes**: "Share your card" + (when in a store) "Rate Ebb"; **Not yet**: "Tell us why" (mailto with no data attached). Store the "asked" date in settings; never ask more than once per 120 days. In the TWA, a "Rate" link opens the Play listing (the in-app API needs native code; a plain link is allowed and safe).
- Seed ratings from the 12+ closed testers and the founder's audience at launch; target **4.7+ with 500 ratings by month 3**.

---

## 5. Virality

- **Share cards.** Strava's 2026 Year in Sport cards and Spotify-style "Wrapped" formats are the cheapest growth loop (07, T4). Ebb has no share action at all.
- **Calm's guest pass:** after a completed session, share it **bundled with a 30-day free pass**, which removes the social risk of recommending a paid app. Ebb is free, so the equivalent is "Do this 60-second reset with me" sharing a link that opens the reset directly (`#sos`).
- **Headspace:** referrals with **no incentive** worked best for them, which suits Ebb (no accounts, no credits). The thank-you copy ("That was kind of you") matters.
- **Challenge mechanics.** The founder's filmed 84-day challenge is Ebb's best viral asset. Give viewers a **"Start the 84-day challenge with me"** link (e.g. `?challenge=84` sets the start date to the next Monday and shows the founder's week number next to theirs, all local) and a weekly share card in a matching template so their posts look like his.
- **BUILD-NOW order:** (1) share card on canvas with `navigator.share({files})` and PNG fallback; (2) "reset with me" deep link; (3) challenge link. All offline; nothing is uploaded by Ebb.

---

## 6. Trust

- **Privacy labels.** App Store privacy labels and Play's data-safety form are self-reported; a study found 97% of apps labelled "Data Not Collected" had privacy policies saying otherwise. Being one of the few that is **actually** true is a differentiator if it's visible and verifiable.
  - Ebb nearly qualifies, but **loads fonts from Google** (`fonts.googleapis.com`, `fonts.gstatic.com`), which sends the user's IP to a third party on every uncached load. **Self-host the fonts** (also faster, see §7) and then Ebb can honestly claim "no third-party requests."
  - Publish a short `privacy.html` (required URL for both stores): what is stored (localStorage, on this device only), what is sent (nothing), export/delete instructions, contact.
- **Expert review badges.** Bevel, Oura and WHOOP show clinicians and advisors; Noom shows psychologists. The business plan already budgets a doctor or dietitian review before monetization (~$2–7k). A dated **"Content reviewed by [name, credential], [month year]"** line on the landing page, store listing and About sheet is the single biggest trust upgrade for a health app. OWNER decision (cost); the bot can build the About/evidence sheet now with a placeholder that only renders when a reviewer is set.
- **Evidence page.** Ebb already grades evidence; expose it in an "Why we recommend this" sheet with citations from `research/`. Few competitors do this; it is a brand moat.

---

## 7. Speed, accessibility and localization reach

- **Speed.** Ebb is ~220 KB uncompressed with an offline worker, which is already lighter than most native apps. The one avoidable cost is render-blocking Google Fonts. Self-host subset WOFF2 (Fraunces 500/600, Inter 400/500/600, Latin + Korean fallback to system fonts) and add them to `SHELL`. Add a byte budget (e.g. app.js + app.css + en.js ≤ 150 KB) to `tests/smoke.js` so it can't regress.
- **Accessibility.** The EU Accessibility Act (in force 28 June 2025) points to EN 301 549 / WCAG 2.1 AA for consumer digital services; microenterprises (<10 staff, <€2M) are exempt for services, but app-store reviewers and award juries (Gentler Streak's Apple Design Award) reward it anyway. Ebb has 44 px targets, focus retention, reduced-motion support and an `aria-live` cue. Gaps: in-app **reduce-motion and haptics-off toggles** (How We Feel added both), **text alternatives for charts**, a check that layouts survive 200% text size, and a contrast check in both themes.
- **Localization reach.** Noom: +480% Japan revenue after localizing. The US-first plan is right, but the **listing** should ship in EN, KO and ES from day one (cheap), with the ES app next (BACKLOG #1). After that, by market size for health apps and the founder's plan: Portuguese (Brazil), Japanese, German. Health data is special-category data under GDPR, which matters only once anything leaves the device.

---

## 8. Where Ebb stands (summary of the scorecard)

| Area | Score | Gap in one line |
|---|---|---|
| Distribution | 1 | No store, unbrandable URL, no landing page or OG tags |
| Activation | 3 | Personal wizard, but no first win on day 1 |
| Retention | 2 | Nothing brings the user back |
| Core value | 4 | Deep, honest program; a few trend features missing |
| UI polish & speed | 3 | Polished; third-party fonts, no budget |
| Accessibility | 3 | Good basics; no in-app motion/haptics settings, chart text |
| Growth / virality | 1 | No share action |
| Ratings & trust | 2 | No privacy page, no reviewer, no rating flow |
| Content & localization | 3 | EN/KO done; ES next; no daily novelty |
| Monetization readiness | 1 | Gated by owner |

---

## 9. 30-day roadmap

### 9.1 BUILD-NOW (offline, no network, vanilla JS; the bot can ship these)

Ranked by expected impact on downloads and retention. Effort is in dev-days for the bot. Impact: ★★★ = large, ★★ = medium, ★ = small.

| # | Item | Area | Effort | Downloads | Retention | Notes |
|---|---|---|---|---|---|---|
| 1 | **Share card + "reset with me" / 84-day challenge links** (BACKLOG #7, extended) | Growth | 2 | ★★★ | ★★ | Canvas PNG, `navigator.share`, waist off by default; offered after a reset with a drop, at days 7/28/56/84; deep links `#sos` and `?challenge=84`. Feeds the founder's videos. |
| 2 | **Store-readiness pack**: manifest `description`, `categories` (health, lifestyle), `screenshots` (narrow + wide), `shortcuts` (#sos, #log, #breathe; BACKLOG #17), `lang`; OG/Twitter meta + 1200×630 image; static `privacy.html`; About & evidence sheet | Distribution / Trust | 1.5 | ★★★ | ★ | Unblocks the Play TWA the day the owner has a domain; PWABuilder's report card uses these fields. |
| 3 | **`.ics` calendar reminders** (BACKLOG calendar item; gentle catch-up already shipped 2026-12-24) | Retention | 1 | ★ | ★★★ | The only reminder an offline iOS PWA can have. |
| 4 | **First-win onboarding finish**: 60-second reset as the last step, honest outcome line, optional waist, install prompt | Activation | 1.5 | ★ | ★★★ | Reuses SOS code. Moves activation and D1. |
| 5 | **Self-hosted fonts + byte budget test** | Speed / Trust | 0.5 | ★★ | ★ | Faster first paint; makes "no third-party requests" and "Data not collected" literally true for the store forms. |
| 6 | "Is Ebb helping?" day-7 sheet → share / rate / feedback email | Ratings | 0.5 | ★★ | ★ | Once per 120 days; rate link only when running in a store. |
| 7 | Weekly story recap (BACKLOG #6) | Retention | 2 | ★ | ★★ | Day-7 return reason; second share surface. |
| 8 | Spanish app + ES/KO listing copy (BACKLOG #1) | Localization | 2 | ★★ | ★ | US Hispanic market is part of the US launch. |
| 9 | Sleep debt + Recovery Reserve (two-minute habits shipped 2026-12-24) | Core / Retention | 2 | — | ★★ | Feeds the morning briefing's readiness word. |
| 10 | Reduce-motion and haptics-off toggles; chart `aria-label` summaries | Accessibility | 0.5 | ★ | ★ | Award- and reviewer-friendly. |
| 11 | "Today's tip" pool per program week | Content | 1 | — | ★ | Daily novelty in the briefing. |
| 12 | Static landing page (EN/KO) with FAQ and `hreflang` | Distribution / SEO | 1.5 | ★★ | — | Build once the domain exists; can be drafted in a branch now. |

**Suggested 30-day order:** week 1 → #5, #2, #4. Week 2 → #1, #6. Week 3 → #3, #9. Week 4 → #7, #10, #8 (start), #12 when the domain lands. That fits the bot's 2 items per run at ~15 runs a month.

### 9.2 OWNER decisions (gated; add to BACKLOG → Gated)

| # | Decision | Cost | Effort | Downloads | Retention | Recommendation |
|---|---|---|---|---|---|---|
| A | **Custom domain** for Ebb | ~$10–20/yr | 1 hour (DNS + GitHub Pages CNAME) | ★★ (enables everything below) | — | **Do now.** Required for TWA asset links; separates Ebb from the brew timer's origin. Note: moving origin means existing users' localStorage doesn't follow; add a one-time "Export → Import" banner on the old URL. |
| B | **Google Play listing via TWA** (PWABuilder or Bubblewrap) | $25 once | 2–3 dev-days + 14-day closed test with 12+ testers (~3 weeks elapsed) | ★★★ | ★ | **Do in January.** Biggest single download lever; web updates still ship instantly. Recruit testers from the founder's audience and Kakao room; they seed the first ratings. |
| C | **Apple App Store build** (Capacitor) with HealthKit read, local notifications, a Calm Score widget and an SOS widget | $99/yr (+ a Mac) | 10–14 dev-days (shell 5–8, native features 4–6) + review cycles | ★★★ (US launch market is iPhone-heavy) | ★★★ (notifications + widgets) | **After B shows 4.6+ and the share card ships.** A bare wrapper risks a 4.2 rejection; the native features are what make it approvable. |
| D | **Privacy-safe analytics** (cookieless Plausible on the landing page; PostHog anonymous mode with a fixed event list in-app, never health values) | $0–9/mo | 1–2 dev-days | — | ★★ (can't improve what isn't measured) | Approve landing-page analytics now (no health data, no app change). Defer in-app analytics until the privacy page and an opt-out exist; store-console retention covers the basics. |
| E | **Medical/dietitian content review** + dated badge | ~$2–7k (business plan) | 2–4 weeks elapsed | ★★ (store conversion, press) | ★ | Before paid launch; ideally before the App Store submission. |
| F | Web push sender (VAPID / OneSignal free tier) | $0 | 2–3 dev-days | — | ★★ | Only if C is delayed past Q1; installed iOS PWAs only. |
| G | Accounts / cloud backup / cohorts in-app | Supabase free tier → ~$25/mo | 10–12 dev-days | ★ | ★★ | Not needed for downloads; keep Kakao/Discord cohorts as the no-code version. |

---

## Sources

**Distribution: TWA and Google Play**
- Google codelab, Adding your PWA to Google Play: https://developers.google.com/codelabs/pwa-in-play
- Chrome, Trusted Web Activity quick start: https://developer.chrome.com/docs/android/trusted-web-activity/quick-start
- ChromeOS PWA-in-Play (Bubblewrap no longer writes assetlinks): https://developers.google.com/chromeos/app-development/publish/pwa-in-play?hl=it
- Play Console testing requirement (12 testers, 14 days): https://support.google.com/googleplay/android-developer/answer/14151465 · https://www.revenuecat.com/blog/engineering/google-play-14-day/ · https://www.androidauthority.com/google-play-app-testing-requirement-3510580 · https://dev.to/theionproject/the-12-tester-rule-that-quietly-adds-two-weeks-to-your-first-google-play-launch-4bp3
- PWAs in app stores / PWABuilder: https://web.dev/articles/pwas-in-app-stores · https://www.mobiloud.com/blog/publishing-pwa-app-store · https://capgo.app/solutions/pwabuilder-to-mobile/

**Distribution: Apple**
- Guideline 4.2 rejections for web wrappers: https://developer.apple.com/forums/thread/812889 · https://developer.apple.com/forums/thread/829592 · https://developer.apple.com/forums/thread/835422 · https://developer.apple.com/forums/thread/786954 · https://www.mobiloud.com/blog/app-store-review-guidelines-webview-wrapper · https://capgo.app/de/blog/how-to-pass-app-store-review-2026/
- Store fees / Small Business Program: https://adapty.io/blog/app-store-small-business-program/ · https://www.revenuecat.com/blog/engineering/app-store-fees.md · https://www.macrumors.com/2020/12/03/apple-developers-app-store-small-business/

**SEO and ASO**
- Google JavaScript SEO basics: https://developers.google.com/webmasters/ajax-crawling · https://web.dev/blog/javascript-and-google-search-io-2019 · https://seranking.com/blog/single-page-application-seo/
- ASO: https://www.apptweak.com/en/aso-blog/app-store-optimization-aso-checklist-for-ios · https://www.apptweak.com/en/aso-blog/app-store-product-page-optimization · https://www.semnexus.com/aso-for-wellness-apps-keyword-visual-patterns-drive-installs · https://cas.ai/wp-content/uploads/2026/07/the-ultimate-aso-launch-audit-checklist.pdf · https://www.gummicube.com/blog/best-practices-for-promoting-a-health-and-fitness-app

**Activation**
- Noom funnel: https://www.revenuecat.com/blog/growth/web-to-app-onboarding-funnel · https://www.rocketshiphq.com/noom-quiz-paywall-funnel-replication/ · https://www.healthline.com/health/cpm/noom-9
- Onboarding length: https://revenuecat.com/blog/growth/why-your-onboarding-experience-might-be-too-short · https://adapty.io/blog/markdown/how-to-personalize-onboarding-and-paywalls-in-your-mobile-app.md

**Retention**
- Benchmarks: https://uxcam.com/blog/mobile-app-retention-benchmarks/ · https://lovable.dev/guides/what-is-a-good-retention-rate-for-an-app · https://businessofapps.com/data/health-fitness-app-benchmarks · https://www.braze.com/resources/articles/mobile-app-retention · https://appsflyer.com/?p=453529
- Finch: https://www.deconstructoroffun.com/blog/x0hd2ssr80y5n7gv0w967pg7hwd7tl · https://adapty.io/paywall-library/finch/ · https://www.gamigion.com/?p=29800
- Duolingo streaks: https://blog.duolingo.com/improving-the-streak · https://blog.duolingo.com/how-duolingo-streak-builds-habit · https://blog.duolingo.com/duolingo-streak-research/ · https://www.lennysnewsletter.com/p/duolingo-streaks
- Gentler Streak 6.0: https://9to5mac.com/2026/11/12/gentler-streak-6-0-adds-a-new-wellbeing-timeline-and-customizable-dashboard/ · https://apps.apple.com/us/app/gentler-streak-workout-tracker/id1576857102

**Ratings**
- Apple: https://developer.apple.com/tutorials/data/documentation/storekit/requesting-app-store-reviews.md · https://developer.apple.com/app-store/responding-to-reviews/
- Google: https://developer.android.com/guide/playcore/in-app-review · https://medium.com/googleplaydev/demystifying-the-new-play-in-app-review-api-1a78e351db7a

**Virality**
- Calm guest pass / referrals: https://builtformars.com/design-examples/referral-program · https://slides.growth.design/louisxavier/cu-calm-growth-referral-tactics · https://builtformars.com/company/calm
- Headspace incentive-free referrals: https://revenuecat.com/blog/growth/podcast-shreya-oswal-keya-patel-headspace
- Strava recap cards: see `07-trends-2026-12.md` §T4 sources

**Trust**
- Privacy labels: https://developer.apple.com/support/app-privacy-on-the-app-store · https://arxiv.org/pdf/2306.17063 · https://images.apple.com/la/privacy/docs/Health_Fitness_Apps_Privacy_September_2025.pdf · https://www.apptweak.com/en/aso-blog/ios-nutrition-labels-how-to-respond-to-apple-s-privacy-questions

**Accessibility and localization**
- EU Accessibility Act: https://www.deque.com/blog/european-accessibility-act-eaa-top-20-key-questions-answered/ · https://www.levelaccess.com/blog/european-accessibility-act/ · https://www.gtlaw.com/en/insights/2025/7/european-accessibility-act-compliance-what-businesses-in-the-eu-market-need-to-know
- Localization: https://android-developers.googleblog.com/2016/10/android-developer-stories-drupe-and-noom-expand-globally-by-localising-their-apps-on-google-play.html · https://play.google.com/console/about/noom-casestudy/ · https://habr.com/en/companies/alconost/articles/468615/ · https://translated.com/resources/how-to-localize-fitness-apps
