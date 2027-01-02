// Ebb end-to-end smoke test. Run from the repo root:
//   node cortisol/tests/smoke.js
// It serves the repo itself, drives the app in Chromium (Playwright) at phone
// size, and exits non-zero on the first failure. The Living Bot runs this
// before and after every change; add a check here for anything you build.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..", "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok, detail }); console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`); };

function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p.endsWith("/")) p += "index.html";
      const file = path.join(ROOT, p);
      if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end("not found"); }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
      fs.createReadStream(file).pipe(res);
    }).listen(0, () => resolve(srv));
  });
}
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

// Every language must match English key-for-key, with the same {placeholders} and HTML tags, and no medical-claim wording.
function i18nChecks() {
  const vm = require("vm"), ctx = { window: {} }; vm.createContext(ctx);
  const dir = path.join(ROOT, "cortisol", "i18n");
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".js")).sort((x, y) => (x.split(".").length - y.split(".").length) || x.localeCompare(y))) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
  const all = ctx.window.EBB_I18N, en = all.en; // main files (en.js) load first, then catalog.* and sync.* add to them
  const ph = (v) => (String(v).match(/\{\w+\}/g) || []).sort().join(","), tags = (v) => (String(v).match(/<\/?[a-z][a-z0-9]*/gi) || []).map((x) => x.toLowerCase()).sort().join(",");
  const banned = { en: /\bcures?\b|burns? (belly )?fat|fat[- ]burning|lowers? cortisol|reduces? cortisol/i, ko: /완치|지방을 태|지방 연소|코르티솔을 (낮|줄)/, es: /\bcura(r|n)?\b|quema(r|n)? (la )?grasa|(baja|bajar|reduce|reducir|disminuye) (el|tu) cortisol/i };
  for (const l of Object.keys(all).filter((x) => x !== "en")) {
    const d = all[l], missing = Object.keys(en).filter((k) => !(k in d)), extra = Object.keys(d).filter((k) => !(k in en));
    check(`${l}: every English key is translated`, missing.length === 0 && extra.length === 0, (missing.slice(0, 5).join(",") + (extra.length ? " extra:" + extra.slice(0, 5).join(",") : "")) || Object.keys(d).length + " keys");
    const badPh = Object.keys(en).filter((k) => k in d && ph(en[k]) !== ph(d[k]));
    check(`${l}: {placeholders} match English`, badPh.length === 0, badPh.slice(0, 5).join(","));
    const badTags = Object.keys(en).filter((k) => k in d && tags(en[k]) !== tags(d[k]));
    check(`${l}: HTML tags match English`, badTags.length === 0, badTags.slice(0, 5).join(","));
  }
  for (const l of Object.keys(all)) {
    const re = banned[l]; if (!re) { check(`${l}: has a claim-wording rule`, false); continue; }
    const hits = Object.entries(all[l]).filter(([, v]) => re.test(v)).map(([k]) => k);
    check(`${l}: no medical-claim wording`, hits.length === 0, hits.slice(0, 5).join(","));
  }
}

(async () => {
  i18nChecks();
  const srv = await serve();
  const URL = `http://localhost:${srv.address().port}/cortisol/`;
  const browser = await chromium.launch();
  try {
    // 1. Onboarding with a full profile (en-US → imperial units)
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US", permissions: ["clipboard-read", "clipboard-write"] });
    const p = await ctx.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    p.on("console", (m) => { if (m.type() === "error" && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL);
    check("onboarding opens on first visit", await p.isVisible("#onboard"));
    await p.click("#obNext");
    check("18+ confirmation is required", (await p.textContent("#obStep")).includes("1"));
    await p.check("#obAdult"); await p.click("#obNext");
    await p.fill("#obAge", "51"); await p.click("[data-o=sex][data-v=m]");
    await p.fill("#obFt", "5"); await p.fill("#obIn", "9"); await p.fill("#obWeight", "180"); await p.fill("#obWaist", "38");
    await p.click("#obNext");
    await p.fill("#obWake", "08:00"); await p.fill("#obBed", "00:00"); await p.fill("#obWs", "10:00"); await p.fill("#obWe", "18:00");
    await p.click("[data-o=lunch][data-v=out]"); await p.fill("#obDinner", "19:00"); await p.click("#obNext");
    await p.click("[data-o=act][data-v=yoga]"); for (const d of [1, 3, 5]) await p.click(`[data-o=day][data-v="${d}"]`);
    await p.fill("#obActT", "18:30"); await p.click("#obNext");
    await p.click("[data-o=wear][data-v=apple]"); await p.click("#obNext");
    check("pregnancy question hidden for men", !(await p.$("[data-obflag=preg]")));
    await p.click("#obNext");
    const summary = (await p.$$eval("#obBody li", (l) => l.map((x) => x.textContent))).join(" | ");
    check("summary times caffeine 10 h before bed", summary.includes("2:00 PM"), summary.slice(0, 80));
    check("summary sets an honest pace", summary.includes("What to expect"));
    await p.click("#obNext");

    // 1b. First win: setup ends on a guided 1-minute reset, not a list. Skip works; finishing counts.
    await p.waitForFunction(() => document.querySelector("#v-breathe").classList.contains("on"), null, { timeout: 3000 });
    check("setup ends on a 1-minute first win", (await p.textContent("#firstWin")).includes("first win") && await p.evaluate(() => bDur === 60));
    await p.click("[data-fwskip]");
    await p.waitForFunction(() => document.querySelector("#v-today.on"), null, { timeout: 3000 });
    check("'Skip for now' goes to Today", await p.evaluate(() => S.settings.firstWin === "skipped"));
    await p.evaluate(() => { S.settings.firstWin = null; startFirstWin(); });
    await p.waitForFunction(() => document.querySelector("#v-breathe").classList.contains("on"), null, { timeout: 3000 });
    await p.click("[data-fwstart]"); check("the card's Start button starts the reset", await p.evaluate(() => !!bRun));
    await p.evaluate(() => { bRun.start -= 61000; stopBreath(true); });
    check("finishing the first win counts it once", await p.evaluate(() => { renderBreathe(); return S.settings.firstWin === "done" && day(todayKey()).done.breath_am === true && document.querySelector("#firstWin").textContent.trim() === ""; }));
    await p.click("nav [data-tab=today]");

    // 1c. Calendar reminders: an .ics built on the device from the schedule (wake 8:00, bed 12:00 AM)
    await p.click("nav [data-tab=plan]");
    const calShown = await p.waitForFunction(() => document.querySelectorAll("#calCard [data-calk]").length === 4, null, { timeout: 3000 }).then(() => true, () => false);
    check("Plan offers 4 calendar reminders", calShown);
    const ics = await p.evaluate(() => icsText(CAL_KINDS));
    const starts = [...ics.matchAll(/DTSTART:\d{8}T(\d{4})00/g)].map((m) => m[1]);
    check("reminders follow the schedule", starts.join(",") === "0815,1400,2230,2330", starts.join(","));
    check("calendar file is valid and repeats daily with alarms", ics.startsWith("BEGIN:VCALENDAR\r\n") && ics.trim().endsWith("END:VCALENDAR") && (ics.match(/BEGIN:VEVENT/g) || []).length === 4 && (ics.match(/BEGIN:VALARM/g) || []).length === 4 && /RRULE:FREQ=DAILY;UNTIL=\d{8}T235959/.test(ics) && !/DTSTART:[^\r]*Z/.test(ics));
    const folded = await p.evaluate(() => icsFold("DESCRIPTION:" + "휴대폰 캘린더가 오프라인에서도 딱 맞는 시간에 알려 줘요. ".repeat(4)).split("\r\n").every((l) => new TextEncoder().encode(l).length <= 75));
    check("long (Korean) lines are folded to 75 bytes", folded);
    await p.uncheck('#calCard [data-calk="caffeine"]');
    const dl = p.waitForEvent("download", { timeout: 5000 }).catch(() => null);
    await p.click("#calAdd"); const file = await dl;
    check("Add to my calendar downloads ebb-reminders.ics", !!file && file.suggestedFilename() === "ebb-reminders.ics");
    check("chosen reminders are remembered", await p.evaluate(() => JSON.stringify(S.settings.cal.kinds) === '["morning","evening","winddown"]' && !!S.settings.cal.at));
    await p.click("nav [data-tab=today]");

    // 2. Today: habits timed from the schedule, score moves when ticked
    const labels = await p.$$eval(".habit .l", (l) => l.map((x) => x.textContent));
    check("habits are timed from the profile", labels.some((x) => x.includes("Up at 8:00 AM")) && labels.some((x) => x.includes("Lights out by 12:00 AM")));
    const before = await p.textContent("#score");
    await p.click(".habit >> nth=0"); await p.click(".habit >> nth=1");
    check("ticking habits raises the Calm Score", Number(await p.textContent("#score")) > Number(before));

    // 3. Daily check-in saves and shows on Today
    await p.click("#checkinCard [data-go]"); await p.click("#ciEnergy button >> nth=3"); await p.fill("#ciSleep", "7.5"); await p.click("#ciSave");
    const shown = await p.waitForFunction(() => document.querySelector("#checkinSummary").textContent.includes("7.5"), null, { timeout: 3000 }).then(() => true, () => false);
    check("check-in summary appears on Today", shown);

    // 4. Apple Health sync from the clipboard (region-formatted numbers)
    const y = ymd(new Date(Date.now() - 864e5));
    await p.evaluate((t) => navigator.clipboard.writeText(t), JSON.stringify({ ebb: 1, date: y, steps: "9,412", sleep: "7,3", hrv: "44", rhr: "57" }));
    await p.click("[data-sync=paste]"); await p.waitForTimeout(200);
    const synced = await p.evaluate((y) => JSON.parse(localStorage.getItem("ebb.v1")).days[y].health, y);
    check("Health sync parses 9,412 steps and 7,3 h sleep", synced && synced.steps === 9412 && synced.sleep === 7.3);

    // 5. My supplements: upper-limit and interaction warnings
    await p.click("nav [data-tab=plan]");
    const add = async (id, dose) => { await p.click("#stackAdd"); await p.click(`[data-pick=${id}]`); if (dose != null) await p.fill("#spDose", String(dose)); await p.click("#spSave"); };
    await add("vit_d3", 5000); await add("ginkgo"); await add("fish_oil");
    const card = await p.textContent("#stackCard");
    check("vitamin D over 4,000 IU is flagged", card.includes("upper limit"));
    check("ginkgo + fish oil bleeding warning", /thin the blood/.test(card));

    // 5b. Stressed-now reset: 1-minute preset, tension before/after, what was happening
    await p.click("nav [data-tab=today]"); await p.click("#sosBtn");
    await p.waitForFunction(() => document.querySelector("#v-breathe").classList.contains("on"));
    check("SOS opens a 1-minute reset", await p.evaluate(() => bDur === 60 && bPreset.id === "sigh"));
    await p.click('#tension [data-tk=pre][data-v="7"]'); await p.click("#bStart");
    await p.evaluate(() => { bRun.start -= 61000; stopBreath(true); });
    await p.click('#tension [data-tk=post][data-v="3"]'); await p.click("#tension [data-ttag=Work]");
    const sess = await p.evaluate(() => JSON.parse(localStorage.getItem("ebb.v1")).breath.slice(-1)[0]);
    check("reset saves tension 7 → 3 and the trigger", sess.pre === 7 && sess.post === 3 && sess.tag === "Work");

    // 5c. Daily lesson: shown on Today, then collapses once read
    await p.click("nav [data-tab=today]");
    await p.waitForFunction(() => document.querySelector("#v-today").classList.contains("on"));
    check("daily lesson card shows", (await p.textContent("#lessonCard")).includes("30-second lesson"));
    await p.click("[data-lesson]");
    check("lesson collapses after Got it", (await p.textContent("#lessonCard")).includes("Lesson read"));

    // 5d. Share my week: a PNG drawn locally, waist change off by default
    await p.click("nav [data-tab=progress]"); await p.click("#shareWeek");
    const shot = await p.evaluate(() => ({ src: document.querySelector("#shImg").src.slice(0, 22), waist: document.querySelector("#shWaist").checked, days: weekStats().days }));
    check("share card renders a PNG with this week's stats", shot.src === "data:image/png;base64," && shot.days >= 1, JSON.stringify(shot));
    check("waist change is off by default", shot.waist === false);
    await p.click("#shClose");

    // 6. Every tab renders in Korean
    await p.click("nav [data-tab=plan]"); await p.selectOption("#setLang", "ko");
    for (const tab of ["today", "checkin", "breathe", "progress", "plan"]) await p.click(`nav [data-tab=${tab}]`);
    check("Korean UI renders", (await p.textContent("nav [data-tab=today]")).includes("오늘"));

    // 7. Layout: no horizontal scroll at 320 px
    await p.setViewportSize({ width: 320, height: 700 });
    check("no horizontal scroll at 320 px", !(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)));

    // 8. Offline: the app reloads with the network off
    await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 5000 }).catch(() => {});
    await ctx.setOffline(true); await p.reload();
    check("app loads offline", (await p.title()).startsWith("Ebb"));
    await ctx.setOffline(false);

    check("no console errors", errs.length === 0, errs.slice(0, 3).join(" / "));
    await ctx.close();

    // 10. Gentle catch-up after 3 missed days, then a 2-minute habit during easy days
    const gctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US" });
    const g = await gctx.newPage();
    const noon = new Date(); noon.setHours(13, 0, 0, 0); await g.clock.install({ time: noon });
    const start = new Date(noon); start.setDate(start.getDate() - 10);
    const days = {}; for (let i = 0; i < 7; i++) { const d = new Date(start); d.setDate(d.getDate() + i); days[ymd(d)] = { done: { wake: true }, checkin: null }; }
    await g.addInitScript(([st, days]) => { if (!localStorage.getItem("ebb.v1")) localStorage.setItem("ebb.v1", JSON.stringify({ settings: { start: st, lang: "en" }, days, weekly: {}, pss: {}, breath: [], stack: [] })); }, [ymd(start), days]);
    await g.goto(URL);
    const back = await g.textContent("#backCard");
    check("welcome-back card after 3 missed days", back.includes("3 days"), back.slice(0, 60));
    check("no lost-streak wording", !/streak|missed|failed/i.test(back));
    await g.click("[data-back=pause]");
    check("pausing shifts the program clock", await g.evaluate(() => dayNum(todayKey()) === 8));
    check("easy days banner shows", (await g.textContent("#backCard")).includes("Easy days"));
    const first = await g.getAttribute("[data-tiny] >> nth=0", "data-tiny");
    const s0 = Number(await g.textContent("#score"));
    await g.click("[data-tiny] >> nth=0");
    const st = await g.evaluate((id) => ({ v: JSON.parse(localStorage.getItem("ebb.v1")).days[todayKey()].done[id], pressed: document.querySelector(`.habit[data-h="${id}"]`).getAttribute("aria-pressed") }), first);
    check("2-minute version saves as half and shows mixed state", st.v === 0.5 && st.pressed === "mixed");
    check("2-minute version raises the score", Number(await g.textContent("#score")) > s0);
    await gctx.close();

    // 10b. Speed & privacy: fonts are bundled, nothing is requested off-origin, and the offline app stays small
    const fctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US" });
    const fp = await fctx.newPage();
    const offOrigin = [];
    fp.on("request", (r) => { if (!r.url().startsWith(URL.replace(/cortisol\/$/, ""))) offOrigin.push(r.url()); });
    await fp.goto(URL, { waitUntil: "networkidle" });
    check("loading the app requests nothing off-origin", offOrigin.length === 0, offOrigin.slice(0, 2).join(" "));
    const fontsOk = await fp.evaluate(async () => { await document.fonts.ready; await Promise.all([document.fonts.load('600 20px "Fraunces"'), document.fonts.load('400 16px "Inter"')]); return document.fonts.check('600 20px "Fraunces"') && document.fonts.check('400 16px "Inter"') && [...document.fonts].some((f) => f.family.includes("Fraunces") && f.status === "loaded"); });
    check("bundled Fraunces and Inter load", fontsOk);
    const shell = await fp.evaluate(async () => { const src = await (await fetch("sw.js")).text(); const list = JSON.parse(src.match(/const SHELL = (\[[^\]]*\])/)[1]); let bytes = 0, missing = []; for (const f of list) { const r = await fetch(f); if (!r.ok) missing.push(f); bytes += (await r.arrayBuffer()).byteLength; } return { bytes, missing, fonts: list.filter((f) => f.endsWith(".woff2")).length }; });
    check("offline cache lists the 5 font files, all present", shell.fonts === 5 && shell.missing.length === 0, shell.missing.join(","));
    check("offline app stays under the 480 KB budget", shell.bytes < 480 * 1024, Math.round(shell.bytes / 1024) + " KB");
    await fctx.close();

    // 10c. Accessibility: charts have spoken summaries; in-app Reduce motion and Vibration off
    const actx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US" });
    const ap = await actx.newPage();
    const aStart = new Date(); aStart.setDate(aStart.getDate() - 21);
    const aDays = {}, aWeekly = {};
    for (let i = 0; i <= 21; i += 3) { const d = new Date(aStart); d.setDate(d.getDate() + i); aDays[ymd(d)] = { done: {}, checkin: { stress: 7 - Math.round(i / 7), sleep: 6 + i / 21 } }; }
    const w0 = new Date(aStart), w3 = new Date(aStart); w3.setDate(w3.getDate() + 21);
    aWeekly[ymd(w0)] = { waist: 95 }; aWeekly[ymd(w3)] = { waist: 93 };
    await ap.addInitScript(([st, d, w]) => {
      window.__vib = 0; try { Object.defineProperty(navigator, "vibrate", { value: () => { window.__vib++; return true; }, configurable: true }); } catch (e) {}
      if (!localStorage.getItem("ebb.v1")) localStorage.setItem("ebb.v1", JSON.stringify({ settings: { start: st, lang: "en", firstWin: "done", units: "metric" }, days: d, weekly: w, pss: {}, breath: [], stack: [] }));
    }, [ymd(aStart), aDays, aWeekly]);
    await ap.goto(URL);
    await ap.click("nav [data-tab=progress]");
    await ap.waitForFunction(() => document.querySelector("#chStress") && document.querySelector("#chStress").getAttribute("aria-label"));
    const chLabels = await ap.evaluate(() => ({ stress: document.querySelector("#chStress").getAttribute("aria-label"), sleep: document.querySelector("#chSleep").getAttribute("aria-label"), role: document.querySelector("#chStress").getAttribute("role"), sparks: [...document.querySelectorAll("svg.spark")].map((x) => x.getAttribute("aria-label") || "") }));
    check("stress chart has a spoken summary (down, right way)", chLabels.role === "img" && /^Stress.*: 7 to 4 over 3 weeks, down 3, going the right way\.$/.test(chLabels.stress), chLabels.stress);
    check("sleep chart summary says up and the right way", /up .*right way/.test(chLabels.sleep), chLabels.sleep);
    check("every sparkline has a summary; empty ones say so", chLabels.sparks.length === 4 && chLabels.sparks.every((x) => x.length > 10) && chLabels.sparks.some((x) => /not enough/.test(x)), chLabels.sparks.join(" | "));
    await ap.click("nav [data-tab=plan]");
    await ap.waitForSelector("#setMotion", { state: "visible" });
    check("Motion and Vibration settings have labels", await ap.evaluate(() => ["setMotion", "setHaptics"].every((id) => document.querySelector(`label[for=${id}]`) && document.querySelector(`label[for=${id}]`).textContent.trim())));
    await ap.selectOption("#setMotion", "reduce");
    check("Reduce motion turns on html.rm and is saved", await ap.evaluate(() => document.documentElement.classList.contains("rm") && JSON.parse(localStorage.getItem("ebb.v1")).settings.motion === "reduce"));
    check("with Reduce motion, transitions are off", await ap.evaluate(() => getComputedStyle(document.querySelector(".btn")).transitionDuration.split(",").every((x) => parseFloat(x) === 0)));
    await ap.selectOption("#setHaptics", "off");
    await ap.click("nav [data-tab=today]");
    await ap.waitForSelector(".habit", { state: "visible" });
    await ap.evaluate(() => { window.__vib = 0; });
    await ap.click(".habit");
    check("Vibration off: tapping a habit doesn't vibrate", await ap.evaluate(() => window.__vib === 0));
    await ap.reload();
    check("motion setting survives a reload", await ap.evaluate(() => document.documentElement.classList.contains("rm")));
    await actx.close();

    // 10d. Spanish: a US Spanish phone gets Spanish text, imperial units and lang="es"
    const ectx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "es-US" });
    const ep = await ectx.newPage();
    await ep.goto(URL);
    check("es-US phone opens in Spanish", await ep.evaluate(() => document.documentElement.lang === "es"));
    const langPicks = await ep.evaluate(() => [...document.querySelectorAll("[data-k=lang], [data-lang], .picks button")].map((b) => b.textContent.trim()).filter((x) => /English|한국어|Español/.test(x)));
    check("onboarding offers English, 한국어 and Español", ["English", "한국어", "Español"].every((x) => langPicks.includes(x)), langPicks.join(","));
    const untranslated = await ep.evaluate(() => [...document.querySelectorAll("[data-i18n]")].filter((el) => el.offsetParent && el.textContent.trim() && el.textContent.trim() === (window.EBB_I18N.en[el.dataset.i18n] || "").trim() && /[a-z]{4,}/i.test(el.textContent) && window.EBB_I18N.es[el.dataset.i18n] !== window.EBB_I18N.en[el.dataset.i18n]).map((el) => el.dataset.i18n));
    check("no visible English left on the first Spanish screen", untranslated.length === 0, untranslated.slice(0, 5).join(","));
    check("Spanish US defaults to imperial units", await ep.evaluate(() => typeof imperial === "function" ? imperial() : null) === true);
    const privEs = await (await ep.request.get(URL + "privacy.html")).text();
    check("privacy page has a Spanish section that keeps the disclaimer", privEs.includes('id="es"') && privEs.includes("no es una prueba de cortisol"));
    await ectx.close();

    // 11. Store readiness: manifest fields, privacy page, shortcuts
    const sctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US", userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" });
    const sp = await sctx.newPage();
    const man = await (await sp.request.get(URL + "manifest.json")).json();
    check("manifest is store-ready", !!man.description && man.categories.includes("health") && man.screenshots.length >= 2 && man.shortcuts.length >= 2);
    const shotsOk = await Promise.all(man.screenshots.map(async (s) => (await sp.request.get(URL + s.src)).ok()));
    check("manifest screenshots exist", shotsOk.every(Boolean));
    const priv = await sp.request.get(URL + "privacy.html");
    const privText = await priv.text();
    check("privacy page is reachable", priv.ok() && privText.includes("stays on your device"));
    check("privacy page no longer mentions a Google font request", !privText.includes("Google Fonts") && privText.includes("bundled"));

    // 12. Day-7 "Is it helping?" once, then a #checkin shortcut
    const n2 = new Date(); n2.setHours(13, 0, 0, 0); await sp.clock.install({ time: n2 });
    const st2 = new Date(n2); st2.setDate(st2.getDate() - 8);
    const d2 = {}; for (let i = 0; i <= 8; i++) { const d = new Date(st2); d.setDate(d.getDate() + i); d2[ymd(d)] = { done: { wake: true } }; }
    await sp.addInitScript(([st, d]) => { if (!localStorage.getItem("ebb.v1")) localStorage.setItem("ebb.v1", JSON.stringify({ settings: { start: st, lang: "en", flags: { heart: true } }, days: d, weekly: {}, pss: {}, breath: [], stack: [] })); }, [ymd(st2), d2]);
    await sp.goto(URL);
    check("day-7 helping check appears", (await sp.textContent("#helpCard")).includes("helping"));
    check("existing users skip the first win", await sp.evaluate(() => S.settings.firstWin === "skipped"));
    check("day 2+ offers calendar reminders once", (await sp.textContent("#calHintCard")).includes("nudge"));
    await sp.click("[data-calhide]");
    check("hiding the reminder tip sticks", (await sp.textContent("#calHintCard")).trim() === "" && await sp.evaluate(() => S.settings.calHint === "hidden"));
    check("iPhone gets Add to Home Screen steps", (await sp.textContent("#installCard")).includes("Add to Home Screen"));
    await sp.click("[data-install=hide]");
    check("'Not now' hides the install tip for good", (await sp.textContent("#installCard")).trim() === "" && await sp.evaluate(() => JSON.parse(localStorage.getItem("ebb.v1")).settings.installHint === "hidden"));
    await sp.click("[data-help=no]");
    check("'Not yet' offers feedback, not a rating", (await sp.textContent("#helpCard")).includes("Send feedback"));
    await sp.evaluate(() => { S.settings.helpDay = "2000-01-01"; renderToday(); });
    check("helping check never asks again", (await sp.textContent("#helpCard")).trim() === "");
    const mel = await sp.evaluate(() => { const c = catItem("melatonin"); return (c.avoid || []).filter((f) => S.settings.flags[f]); });
    check("melatonin clashes with the heart safety answer", mel.includes("heart"));
    check("berberine clashes with the heart safety answer", await sp.evaluate(() => (catItem("berberine").avoid || []).includes("heart")));
    await sp.goto(URL + "#checkin");
    const opened = await sp.waitForFunction(() => document.querySelector("#v-checkin").classList.contains("on"), null, { timeout: 3000 }).then(() => true, () => false);
    check("#checkin shortcut opens the check-in", opened);
    await sctx.close();

    // 9. Morning briefing at 9:15 after a short night, then hidden for the day
    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US" });
    const m = await mctx.newPage();
    const now = new Date(); now.setHours(9, 15, 0, 0);
    await m.clock.install({ time: now });
    const today = ymd(now);
    await m.addInitScript((today) => { if (!localStorage.getItem("ebb.v1")) localStorage.setItem("ebb.v1", JSON.stringify({ settings: { start: today, wake: "08:00", bed: "00:00", lang: "en" }, days: { [today]: { done: {}, checkin: { stress: 5, sleep: 6 } } }, weekly: {}, pss: {}, breath: [], stack: [] })); }, today);
    await m.goto(URL);
    const brief = await m.textContent("#briefCard");
    check("morning briefing shows sleep vs need", brief.includes("Slept 6 h") && brief.includes("8 h"), brief.slice(0, 60));
    check("short night reads as Go easy", brief.includes("Go easy"));
    await m.click("[data-brief=hide]");
    check("briefing hides for the day", (await m.textContent("#briefCard")).trim() === "");

    // 10. Sleep debt (need 8 h from wake 8:00 / bed 12:00 AM): 14-night balance, recent nights in full, older at half
    const debt = await m.evaluate(() => {
      const k = todayKey(), set = (vals) => { S.days = {}; vals.forEach((v, i) => { if (v != null) S.days[keyOf(addDays(parseKey(k), -i))] = { done: {}, checkin: { stress: 5, sleep: v } }; }); };
      const out = {};
      set([6, 6]); out.few = sleepDebt(k);
      set([6.5, 6.5, 6.5, 6.5, 6.5, 6.5, 6.5, 8, 8, 8, 8, 8, 8, 8]); out.week = sleepDebt(k).h;
      set([6.5, 6.5, 6.5, 6.5, 6.5, 6.5, 6.5, 6, 6, 6, 6, 6, 6, 6]); out.older = sleepDebt(k).h;
      set([10, 6.5, 6.5, 6.5, 6.5, 6.5, 6.5]); out.payback = sleepDebt(k).h;
      set(Array(14).fill(3)); out.cap = sleepDebt(k).h;
      set(Array(14).fill(9)); out.floor = sleepDebt(k).h;
      set([6.5, null, 6.5, null, 6.5]); out.gaps = sleepDebt(k).h;
      set(Array(7).fill(6.5)); S.settings.debtFrom = null; save(); out.level = sleepDebt(k).level;
      return out;
    });
    check("sleep debt needs 3 logged nights", debt.few === null);
    check("a week of 6.5 h nights is 10.5 h of debt", debt.week === 10.5, String(debt.week));
    check("nights 8-14 count at half weight", debt.older === 17.5, String(debt.older));
    check("a long night pays debt back", debt.payback === 7, String(debt.payback));
    check("sleep debt is capped at 20 h and never below 0", debt.cap === 20 && debt.floor === 0);
    check("missing nights are skipped, not guessed", debt.gaps === 4.5, String(debt.gaps));
    await m.click("nav [data-tab=progress]");
    const dShown = await m.waitForFunction(() => document.querySelector("#debtCard").textContent.includes("10.5"), null, { timeout: 3000 }).then(() => true, () => false);
    check("Progress shows the sleep debt card", dShown && debt.level === "high");
    const briefDebt = await m.evaluate(() => { day(todayKey()).brief = false; return briefHTML(todayKey()); });
    check("briefing mentions sleep debt and tempers 'Ready'", briefDebt.includes("Sleep debt: about 10.5 h") && !briefDebt.includes("Ready:"));
    await m.click("[data-debtreset]");
    check("Reset starts the count fresh", (await m.textContent("#debtCard")).includes("Log your sleep for 3 nights"));
    await mctx.close();
  } catch (e) {
    check("test run completed", false, e.message.split("\n")[0]);
  } finally {
    await browser.close(); srv.close();
  }
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})();
