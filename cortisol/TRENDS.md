# Ebb trend log

The Living Bot adds a dated entry each run (see `LIVING_BOT.md`, step 4). Full first scan: `research/07-trends-2026-12.md`.

## 2026-12-24 — first scan
- **One score, one plan.** Bevel (Apple Watch App of the Year 2026) and Oura's Today tab turn data into one clear next step. *Fit: high.* Built as the morning briefing.
- **Stress apps act, not just measure.** StressWatch and Welltory prompt relief and ask what was happening; reviewers call a bare stress number "unhelpful". *Fit: high.* Built as "Stressed right now?" with before/after tension and a trigger tag.
- **Forgiving motivation.** Gentler Streak counts rest days, and habit apps add streak freezes. *Fit: high.* Next: gentle catch-up and two-minute habits.
- **Recaps and share cards.** Strava's 2026 Year in Sport added collectible and goal cards. *Fit: medium-high.* Next: weekly story and a "My 12 weeks" card, useful for the 84-day challenge.
- **Paywall fatigue and privacy worries.** Health app revenue keeps growing while paywall and data complaints top reviews. *Fit: this is Ebb's edge.* Keep the core free, private and offline.
- **Longevity and metabolic tools go mainstream:** labs, glucose sensors, GLP-1 companions, perimenopause. *Fit: gated.* Needs network or clinical review.

## 2026-12-26
- **On-device wellbeing timelines.** Gentler Streak 6.0 (12 Nov 2026) added a wellbeing timeline and a custom dashboard, with data on the device and no accounts or company servers. https://9to5mac.com/2026/11/12/gentler-streak-6-0-adds-a-new-wellbeing-timeline-and-customizable-dashboard/ *Fit: high.* It confirms Ebb's privacy-first approach; a timeline view is a candidate for Progress.
- **Daily micro-lessons.** Healthline's Daily Dose runs 700+ lessons across 14 health topics, with a daily learning streak. https://www.healthline.com/app/lesson/ra-stress/ *Fit: high.* Built as the 30-second daily lesson, without a streak.
- **Ashwagandha under regulatory review.** The UK FSA and Germany's BfR advise people with liver conditions and pregnant women to avoid it. The FDA classified a recall of 365 Whole Foods ashwagandha capsules (Salmonella risk) as Class I. https://hbw.citeline.com/RS154915/UK-Follows-EUs-Lead-In-Scrutinizing-Ashwagandha-Safety-In-Supplements · https://thehealthy.com/news/supplement-recall-fda-highest-risk-level-november-2026 *Fit: safety.* The catalog note is updated; Ebb already hides ashwagandha for both groups.

## 2026-12-27
- **Google Play rules for health apps:** every app needs the Health apps declaration and a public, non-PDF privacy policy URL, plus a link or text inside the app; medical claims need a disclaimer. https://support.google.com/googleplay/android-developer/answer/13996823 *Fit: required before a Play TWA.* Built `privacy.html`.
- **Rating prompts:** Apple says to ask only after real engagement and never during onboarding; the system shows its prompt at most 3 times a year. https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews · https://www.revenuecat.com/blog/engineering/dont-prompt-ratings-during-onboarding.md *Fit: high.* Built a one-time day-7 check with equal yes/not-yet answers (no rating gate until there's a store listing).
- **Safety (melatonin):** a preliminary 2025 observational study linked long-term melatonin use to heart failure; Saudi Arabia's drug regulator issued a formal safety signal in April 2026. https://www.sciencealert.com/a-common-supplement-displays-a-concerning-link-to-heart-failure *Fit: safety.* Melatonin note updated, and it now clashes with the heart safety answer.

## 2026-12-28
- **Value before asks.** RevenueCat's growth posts argue that the first "aha" should come before any paywall or signup, built from small confirmations; long health quizzes (Noom, ~113 screens) work only because value arrives early. https://www.revenuecat.com/blog/growth/why-your-onboarding-experience-might-be-too-short *Fit: high.* Built a guided 60-second first reset at the end of setup.
- **iOS still has no install prompt.** MDN: `beforeinstallprompt` isn't supported on iOS; Apple forum threads report that iOS 26 made Add to Home Screen take more taps, so most users never find it. https://developer.mozilla.org/en-US/docs/Web/Progressive_Web_Apps/Add_to_home_screen · https://developer.apple.com/forums/thread/801602 *Fit: high.* Built plain-text iPhone steps (no arrows pointing at browser UI, per the WebKit discussion) and the native Install button where the browser offers one.
- **Safety watch:** the FDA classified a recall of prescription-strength vitamin D (ergocalciferol 1.25 mg) capsules (Class III, 14 Dec 2026) after an anti-seizure drug was found with it. https://www.thehealthy.com/news/vitamin-d-recall-december-2026/ *Fit: none.* That's a prescription product; Ebb's catalog covers over-the-counter D3 and already flags doses above the 4,000 IU upper limit. No change.

## 2026-12-29
- **Predictable reminder timing.** A registered 2025–26 field experiment is testing whether consistent reminder times build habits better than varied ones; a 2026 case study found Headspace and 7Mind both use fixed, user-set times. https://www.socialscienceregistry.org/trials/17273 · https://www.wr-publishing.org/index.php/ijmat/article/view/898 *Fit: high.* Built calendar reminders at fixed times from the user's own schedule (no push server needed; iPhone web apps can't rely on push).
- **Safety (berberine):** ConsumerLab reports a case linking berberine to abnormal heart rhythm, and 9 of 15 US products held 33–89% of the labelled amount. https://www.consumerlab.com/berberine *Fit: safety.* Berberine now clashes with the heart safety answer, and its note mentions the report.
- **Safety (turmeric):** Health Canada now requires a liver-injury warning on turmeric and curcumin products. *Fit: safety.* The note cites it; turmeric was already hidden for the liver flag.

## 2026-12-30
- **Sleep debt as a core number.** Rise builds its app around sleep need and a 14-night sleep debt, weighting recent nights more, with no composite score. Its own data puts the median sleep need at 8 h (range 5–11.5 h). App Store reviewers ask for a debt reset. https://www.risescience.com/blog/rise-app-review · https://apps.apple.com/us/app/rise-sleep-tracker/id1453884781 *Fit: high.* Built a 14-night sleep debt (recent week in full, older week at half), with a Reset button, free and offline.
- **Safety watch:** the late-2026 FDA recalls (a Class I sexual-enhancement product, and products with undeclared stimulants or phenibut) aren't in Ebb's catalog. No change.

## 2026-12-31
- **Self-hosted fonts.** Google's own Fonts FAQ says self-hosting avoids sending user data to Google. A Munich court found Google Fonts transfers without consent breached the GDPR, and browsers' partitioned caches mean a shared font CDN no longer saves anything. 31.5% of desktop sites self-host (Web Almanac 2025). https://developers.google.com/fonts/faq/privacy · https://usercentrics.com/knowledge-hub/google-fonts-gdpr-compliant/ · https://www.corewebvitals.io/pagespeed/self-host-google-fonts *Fit: high.* Bundled subset WOFF2 with preload; the privacy page no longer has to mention a Google request.
- **Safety watch:** no new December warnings. High-dose omega-3 and irregular heartbeat: fish oil is already hidden for the heart flag. Creatine gummies under-dosed (ConsumerLab, June 2026): a quality issue, not safety; noted, no change.

## 2027-01-01
- **Accessible charts.** Chart guidance converges on one named graphic (`role="img"` + label) with a one-to-two-sentence summary for simple charts, plus a data table for complex ones; ARIA support in SVG is still uneven, so the summary text matters most. https://design.morningstar.com/systems/data-visualization/guidelines/accessibility · https://apexcharts.com/blog/charting-library-accessibility-audit/ · https://sarasoueidan.com/blog/accessible-data-charts-for-khan-academy-2018-annual-report/ *Fit: high.* Shipped spoken summaries on all charts.
- **Safety watch:** only male-enhancement recalls (10 Day Forecast, Class I, 1 Dec 2026). Nothing in Ebb's catalog; no change. https://www.hmpgloballearningnetwork.com/site/pln/news/dietary-supplement-10-day-forecast-recalled-due-cross-contamination

## 2027-01-02
- **Spanish.** Third launch market (US Hispanic first, then Latin America). Localized apps report ~2x downloads per localized country (see Content row). Shipped `es` end to end; native review list in research/12-spanish-review.md.
- **Wording rule check:** the new claim scan found "fat-burning fitness" in the English Zone 2 lesson; reworded to "trains your body to use fat for fuel".
- **Safety watch:** no new supplement warnings since 2027-01-01 (only male-enhancement recalls, not in the catalog).
