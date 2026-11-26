// Generates broadsheet.html (1024x1024) from stories.mjs and illustrations.mjs.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BRIEFS,
  KEY_NUMBERS,
  LEAD_STORIES,
  REGIONS,
  SECONDARY_STORIES,
  TIMELINE,
} from './stories.mjs';
import { getLeadSvg, getMiniSvg, getWorldMapSvg } from './illustrations.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const regionColorMap = Object.fromEntries(REGIONS.map((r) => [r.id, r.color]));
const totalStories = LEAD_STORIES.length + SECONDARY_STORIES.length + BRIEFS.length;

const regionBars = REGIONS.map(
  (r) => `<div class="reg-seg" style="flex:${r.count};background:${r.color}">${r.label} ${r.count}</div>`,
).join('');

const keyNumsHtml = KEY_NUMBERS.map(
  (k) => `<div class="kn-item">
    <div class="kn-num" style="color:${k.accent}">${k.num}</div>
    <div class="kn-lbl">${k.label.replace('\n', '<br/>')}</div>
  </div>`,
).join('');

const timelineHtml = TIMELINE.map(
  (t) => `<div class="tl-item"><span class="tl-utc">${t.utc}</span> ${t.text}</div>`,
).join('');

function badgeClass(badge) {
  if (badge === 'OFFICIAL' || badge === 'O') return 'b-off';
  if (badge === 'CLAIM') return 'b-clm';
  return 'b-rep';
}

const leadsHtml = LEAD_STORIES.map(
  (s) => `<article class="lead-card">
    <div class="lead-art">
      ${getLeadSvg(s.svgKey)}
      <span class="pin-num" style="background:${regionColorMap[s.region]}">${s.num}</span>
    </div>
    <div class="card-meta">
      <span class="place" style="color:${regionColorMap[s.region]}">${s.place}</span>
      <span class="ep-badge ${badgeClass(s.badge)}">${s.badge}</span>
    </div>
    <h2 class="lead-hl">${s.headline}</h2>
    <p class="lead-body">${s.body}</p>
    <div class="matters"><strong>WHY IT MATTERS</strong> ${s.matters}</div>
  </article>`,
).join('');

const secHtml = SECONDARY_STORIES.map(
  (s) => `<article class="sec-card">
    <div class="sec-art">
      ${getMiniSvg(s.svgKey)}
      <span class="pin-sm" style="background:${regionColorMap[s.region]}">${s.num}</span>
      <span class="stat-pill">${s.stat}</span>
    </div>
    <div class="card-meta">
      <span class="place-sm" style="color:${regionColorMap[s.region]}">${s.place}</span>
      <span class="ep-sm ${badgeClass(s.badge)}">${s.badge === 'OFFICIAL' ? 'O' : s.badge === 'CLAIM' ? 'CL' : 'R'}</span>
    </div>
    <h3 class="sec-hl">${s.headline}</h3>
    <p class="sec-body">${s.body}</p>
  </article>`,
).join('');

const half = Math.ceil(BRIEFS.length / 2);
const colA = BRIEFS.slice(0, half);
const colB = BRIEFS.slice(half);

function renderBriefs(list) {
  return list
    .map(
      (b) => `<div class="brief-row">
        <span class="b-num" style="background:${regionColorMap[b.region]}">${b.num}</span>
        <span class="b-txt"><strong>${b.city}</strong> ${b.text}${
          b.tag === 'CLAIM' ? ' <span class="ep-sm b-clm">CLAIM</span>' : ''
        }</span>
      </div>`,
    )
    .join('');
}

const mapLegend = REGIONS.map(
  (r) => `<span class="leg-item"><i style="background:${r.color}"></i>${r.label}</span>`,
).join('');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #f6f2e8;
    color: #141e28;
    font-family: "Segoe UI", Arial, sans-serif;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 0 12px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .kicker-bar {
    margin: 0 -12px;
    background: #141e28;
    color: #f6f2e8;
    padding: 4px 14px;
    display: flex;
    justify-content: space-between;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .masthead {
    text-align: center;
    padding: 3px 0 2px;
    border-bottom: 1.5px solid #141e28;
  }
  .masthead h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 46px;
    line-height: 1.02;
    font-weight: 900;
    letter-spacing: -0.01em;
    color: #121c26;
  }
  .subdeck {
    font-family: Georgia, serif;
    font-style: italic;
    font-size: 11.5px;
    color: #a8322a;
    margin-top: 1px;
  }
  .reg-bar {
    display: flex;
    gap: 2px;
    margin-top: 4px;
  }
  .reg-seg {
    color: #fff;
    font-size: 7.4px;
    font-weight: 800;
    letter-spacing: 0.03em;
    text-align: center;
    padding: 2.5px 2px;
    white-space: nowrap;
    overflow: hidden;
  }
  .kn-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 6px;
    padding: 4px 0;
    border-bottom: 1px solid #cfc5b2;
  }
  .kn-item {
    display: flex;
    align-items: center;
    gap: 5px;
    border-right: 1px solid #dfd7c7;
    padding-right: 4px;
  }
  .kn-item:last-child { border-right: none; }
  .kn-num {
    font-family: Georgia, serif;
    font-size: 18px;
    font-weight: 900;
    line-height: 1;
    white-space: nowrap;
  }
  .kn-lbl {
    font-size: 7.8px;
    line-height: 1.18;
    color: #36424e;
    font-weight: 600;
  }
  .tl-bar {
    background: #1d2a38;
    color: #e9eff5;
    padding: 3px 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7.8px;
    margin-top: 3px;
  }
  .tl-title {
    color: #f3b84b;
    font-weight: 800;
    letter-spacing: 0.06em;
    margin-right: 6px;
  }
  .tl-utc {
    color: #79c4eb;
    font-weight: 800;
    font-family: Consolas, monospace;
  }
  .lead-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 5px;
  }
  .lead-card {
    border-bottom: 1.5px solid #c9bfab;
    padding-bottom: 4px;
  }
  .lead-art {
    position: relative;
    height: 102px;
    border: 1px solid #bfb49e;
    overflow: hidden;
  }
  .lead-art svg { height: 102px; }
  .pin-num {
    position: absolute;
    left: 4px;
    bottom: 4px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    color: #fff;
    font-size: 10px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid #fff;
  }
  .card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 3px;
  }
  .place {
    font-size: 7.8px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }
  .ep-badge {
    font-size: 7px;
    font-weight: 800;
    padding: 1px 4px;
    border-radius: 2px;
    letter-spacing: 0.04em;
  }
  .b-off { background: #dce9f5; color: #1a4770; border: 1px solid #8eb1d1; }
  .b-rep { background: #e1efe6; color: #1c593e; border: 1px solid #8bc2a1; }
  .b-clm { background: #fbe3df; color: #9c251c; border: 1px solid #e09188; }
  .lead-hl {
    font-family: Georgia, serif;
    font-size: 15.2px;
    line-height: 1.12;
    font-weight: 800;
    margin-top: 2px;
    color: #111a24;
  }
  .lead-body {
    font-size: 9px;
    line-height: 1.25;
    color: #2e3a46;
    margin-top: 3px;
  }
  .matters {
    margin-top: 3px;
    font-size: 8.3px;
    color: #141e28;
    border-top: 1px dotted #c9bfab;
    padding-top: 2px;
  }
  .matters strong {
    color: #a8322a;
    font-size: 7.8px;
    letter-spacing: 0.04em;
    margin-right: 3px;
  }
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 7px;
    margin-top: 7px;
  }
  .sec-card {
    border-bottom: 1px solid #d4cab6;
    padding-bottom: 4px;
  }
  .sec-art {
    position: relative;
    height: 62px;
    border: 1px solid #c5ba9f;
    overflow: hidden;
  }
  .pin-sm {
    position: absolute;
    left: 3px;
    bottom: 3px;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #fff;
    font-size: 8.2px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #fff;
  }
  .stat-pill {
    position: absolute;
    left: 21px;
    bottom: 3px;
    background: rgba(16, 24, 34, 0.88);
    color: #fff;
    font-size: 7.4px;
    font-weight: 800;
    padding: 1.5px 4px;
    letter-spacing: 0.03em;
  }
  .place-sm {
    font-size: 6.9px;
    font-weight: 800;
    letter-spacing: 0.03em;
    white-space: nowrap;
    overflow: hidden;
  }
  .ep-sm {
    font-size: 6.5px;
    font-weight: 800;
    padding: 0.5px 3px;
    border-radius: 2px;
  }
  .sec-hl {
    font-family: Georgia, serif;
    font-size: 11px;
    line-height: 1.13;
    font-weight: 800;
    margin-top: 2px;
    color: #111a24;
  }
  .sec-body {
    font-size: 8px;
    line-height: 1.22;
    color: #34414e;
    margin-top: 2px;
  }
  .watch-box {
    margin-top: 6px;
    background: #141e28;
    color: #e9eff5;
    padding: 5px 8px;
    font-size: 7.5px;
    line-height: 1.35;
  }
  .watch-title {
    color: #f3b84b;
    font-weight: 800;
    letter-spacing: 0.06em;
    margin-bottom: 2px;
  }
  .bottom-zone {
    display: grid;
    grid-template-columns: 298px 1fr;
    gap: 10px;
    margin-top: 5px;
    align-items: start;
  }
  .sec-title {
    font-size: 8.2px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #141e28;
    border-bottom: 1.5px solid #141e28;
    padding-bottom: 2px;
    margin-bottom: 4px;
    display: flex;
    justify-content: space-between;
  }
  .sec-title span { font-weight: 600; color: #5a6672; letter-spacing: 0; }
  .map-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 3px 7px;
    margin-top: 4px;
    font-size: 7px;
    font-weight: 700;
    color: #3a4652;
  }
  .leg-item { display: inline-flex; align-items: center; gap: 3px; }
  .leg-item i { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
  .briefs-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px 10px;
  }
  .brief-row {
    display: flex;
    align-items: flex-start;
    gap: 4px;
    font-size: 7.55px;
    line-height: 1.22;
    padding: 0.8px 0;
  }
  .b-num {
    flex: 0 0 14px;
    height: 13px;
    border-radius: 50%;
    color: #fff;
    font-size: 7px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.5px;
  }
  .b-txt { color: #1e2934; }
  .b-txt strong { color: #111a24; }
  .date-check {
    margin-top: 4px;
    border-top: 1.5px solid #141e28;
    padding-top: 3px;
    font-size: 7.2px;
    line-height: 1.28;
    color: #33404d;
  }
  .dc-pill {
    background: #a8322a;
    color: #fff;
    font-weight: 800;
    padding: 1px 4px;
    margin-right: 4px;
    letter-spacing: 0.05em;
  }
  .dc-foot {
    display: flex;
    justify-content: space-between;
    margin-top: 2px;
    font-size: 6.9px;
    color: #4f5c68;
  }
</style>
</head>
<body>
  <div class="page">
    <div>
      <div class="kicker-bar">
        <span>THE WORLD IN ONE DAY</span>
        <span>${totalStories} STORIES · 9 REGIONS · 18 BEATS · ALL FIRST REPORTED ON WEDNESDAY 25 NOVEMBER 2026</span>
      </div>
      <header class="masthead">
        <h1>Wednesday 25 November 2026</h1>
        <div class="subdeck">US proposes Section 301 tariffs on 14 economies · AI doubts sink Asian chip stocks (Kospi −6.2%) · Pakistan’s first astronaut docks at Tiangong</div>
      </header>
      <div class="reg-bar">${regionBars}</div>
      <div class="kn-strip">${keyNumsHtml}</div>
      <div class="tl-bar"><span class="tl-title">THE DAY IN UTC</span>${timelineHtml}</div>
      <section class="lead-grid">${leadsHtml}</section>
      <section class="sec-grid">${secHtml}</section>
    </div>

    <div>
      <section class="bottom-zone">
        <div>
          <div class="sec-title">WHERE IT HAPPENED <span>pins = stories 1–13</span></div>
          ${getWorldMapSvg([...LEAD_STORIES, ...SECONDARY_STORIES], regionColorMap)}
          <div class="map-legend">${mapLegend}</div>
          <div class="watch-box">
            <div class="watch-title">NEXT · WHAT TO WATCH</div>
            <div>▸ <strong>Thu 26 Nov:</strong> US Thanksgiving markets shut · Shenzhou-24 orbital experiments</div>
            <div>▸ <strong>1 Jan 2027:</strong> UK Ofgem £2,166 cap starts · <strong>Jan 25:</strong> USTR 301 hearings</div>
          </div>
        </div>
        <div>
          <div class="sec-title">ALSO ON WEDNESDAY 25 NOVEMBER <span>${BRIEFS.length} more stories across all regions</span></div>
          <div class="briefs-cols">
            <div>${renderBriefs(colA)}</div>
            <div>${renderBriefs(colB)}</div>
          </div>
        </div>
      </section>

      <footer class="date-check">
        <div><span class="dc-pill">DATE CHECK</span><strong>Every story happened or was first reported on Wed 25 Nov 2026.</strong> Left out (earlier): Huawei verdict (Tue 24), Riyadh strike (Tue 24), Senegal AFCON (Tue 24), Nvidia surge (Mon 23). Not yet: US Thanksgiving (Thu 26), UK cap (1 Jan).</div>
        <div class="dc-foot">
          <span><strong class="ep-sm b-off">O / OFFICIAL</strong> official statement or record · <strong class="ep-sm b-rep">R / REPORTED</strong> wire/press report · <strong class="ep-sm b-clm">CLAIM</strong> one side’s unverified claim</span>
          <span>Sources: Reuters, AP, BBC, Al Jazeera, USTR, Ofgem, ABS, ESA, CMSA, UN · Original SVG art &amp; map</span>
        </div>
      </footer>
    </div>
  </div>
</body>
</html>`;

writeFileSync(join(here, 'broadsheet.html'), html, 'utf8');
console.log(`Generated broadsheet.html (${html.length} bytes, ${totalStories} stories)`);
