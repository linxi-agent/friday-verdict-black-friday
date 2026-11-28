// Friday Verdict — views: the list and the single-deal page.
// All prices come from data.js. The verdict badge is computed there, so a
// card can never claim a cut the numbers do not support.

import { checkedLabel, deals, discount, money, pct, saving, verdict } from "./data.js";

export const CATEGORIES = ["All", "TVs", "Audio", "Computing", "Gaming", "Home", "Kitchen", "Smart Home", "Wearables"];
export const STORES = ["All", "Amazon", "Walmart", "Best Buy", "Target", "Xbox", "PlayStation Store", "Steam", "Epic Games Store", "Nintendo eShop"];

export function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function card(d) {
  const v = verdict(d);
  return `<li class="card"><a class="cardlink" href="#/deal/${d.id}">
    <span class="eyebrow"><span>${esc(d.category)}</span><span>${esc(d.store)}</span></span>
    <span class="verdict ${v.cls}">${v.label} · ${pct(d)} OFF</span>
    <h2>${esc(d.title)}</h2>
    <span class="price-line"><span class="now">${money(d.price, d.cur)}</span><span class="was">${money(d.was, d.cur)}</span><span class="save">Save ${money(saving(d), d.cur)}</span></span>
    <p class="note">${esc(d.note)}</p>
    <p class="meta">${esc(checkedLabel(d))} · ${esc(d.source)}</p>
    <span class="store-link">View at ${esc(d.store)} →</span>
  </a></li>`;
}

export function statsBar(list) {
  const real = list.filter((d) => verdict(d).cls === "real").length;
  // Savings are summed per currency, never mixed: a yen saving is not dollars.
  const totals = {};
  for (const d of deals) {
    const c = d.cur || "USD";
    totals[c] = (totals[c] || 0) + saving(d);
  }
  const totalStr = Object.entries(totals)
    .map(([c, v]) => (c === "JPY" ? "¥" : "$") + Math.round(v).toLocaleString("en-US"))
    .join(" + ");
  const med = [...list].map(discount).sort((a, b) => a - b)[Math.floor(list.length / 2)];
  return `<div class="stats">
    <div class="stat"><div class="num">${deals.length}</div><div class="lab">Deals checked</div></div>
    <div class="stat"><div class="num">${real}</div><div class="lab">Real deals (40%+)</div></div>
    <div class="stat"><div class="num">${Math.round(med * 100)}%</div><div class="lab">Median discount</div></div>
    <div class="stat"><div class="num">${totalStr}</div><div class="lab">Total savings listed</div></div>
  </div>`;
}

export function listView(state) {
  const cats = CATEGORIES.map(
    (c) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c)}</button>`,
  ).join("");
  const stores = STORES.map((s) => `<option ${state.store === s ? "selected" : ""}>${esc(s)}</option>`).join("");
  return `<div class="legend">
      <span><b class="real">REAL DEAL</b> 40%+ off</span>
      <span><b class="good">GOOD DEAL</b> 25–39%</span>
      <span><b class="modest">MODEST</b> 15–24%</span>
      <span><b class="weak">WEAK</b> under 15%</span>
    </div>
    ${statsBar(deals)}
    <section class="controls" aria-label="Search and filter deals">
      <input type="search" id="q" placeholder="Search a product, store or category — try “OLED”, “Dyson” or “AirPods”" value="${esc(state.q)}" aria-label="Search deals">
      <div class="pills" id="cats">${cats}</div>
      <div class="row2">
        <label>Store <select id="store">${stores}</select></label>
        <label>Discount <select id="disc">
          <option value="0" ${state.disc === 0 ? "selected" : ""}>Any discount</option>
          <option value="40" ${state.disc === 40 ? "selected" : ""}>40% or more — real deals only</option>
          <option value="25" ${state.disc === 25 ? "selected" : ""}>25% or more</option>
          <option value="15" ${state.disc === 15 ? "selected" : ""}>15% or more</option>
        </select></label>
        <label>Sort <select id="sort">
          <option value="pct" ${state.sort === "pct" ? "selected" : ""}>Biggest % off</option>
          <option value="save" ${state.sort === "save" ? "selected" : ""}>Biggest $ saving</option>
          <option value="low" ${state.sort === "low" ? "selected" : ""}>Lowest price</option>
        </select></label>
        <span class="count" id="count"></span>
      </div>
    </section>
    <ul class="deals" id="grid"></ul>
    <p class="empty" id="empty" hidden>No deals match. Clear the search or pick another filter.</p>`;
}

export function detailView(d) {
  const v = verdict(d);
  const same = deals.filter((x) => x.title === d.title && x.id !== d.id);
  const compare = same.length
    ? `<section class="compare"><h2>Same product, other stores</h2><ul>${same
        .map(
          (x) =>
            `<li><a href="#/deal/${x.id}">${esc(x.store)} — ${money(x.price, x.cur)} (was ${money(x.was, x.cur)}, ${pct(x)} off)</a></li>`,
        )
        .join("")}</ul><p>When two stores match on price, buy where you already have an account. When they differ, the gap is the whole story.</p></section>`
    : `<section class="compare"><h2>Same product, other stores</h2><p>No other store on this board lists this exact product at a checked Black Friday price.</p></section>`;
  return `<article class="detail">
    <a class="back" href="#/">← Back to all deals</a>
    <span class="verdict ${v.cls}">${v.label} · ${pct(d)} OFF — ${esc(v.blurb)}</span>
    <h1>${esc(d.title)}</h1>
    <p class="fact">${esc(d.category)} · ${esc(d.store)} · ${esc(checkedLabel(d))}</p>
    <div class="big-price"><span class="now">${money(d.price, d.cur)}</span><span class="was">was ${money(d.was, d.cur)}</span><span class="save">You save ${money(saving(d), d.cur)} (${pct(d)})</span></div>
    <p>${esc(d.note)}</p>
    <p class="fact">Source: ${esc(d.source)}. Prices were live when checked; the store's checkout price is final, and stock can go at any time.</p>
    <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
    ${compare}
  </article>`;
}

export function missingView() {
  return `<article class="detail"><a class="back" href="#/">← Back to all deals</a><h1>Deal not found</h1><p>That link does not match a deal on this board. Go back and pick one from the list.</p></article>`;
}
