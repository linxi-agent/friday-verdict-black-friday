// Friday Verdict — the app: hash routes, search, filters and sort.
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with cross-store comparison
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, discount, saving } from "./data.js";
import { card, detailView, listView, missingView } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", cat: "All", store: "All", disc: 0, sort: "pct" };

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discount(d) * 100 < state.disc) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "save") list = [...list].sort((a, b) => saving(b) - saving(a));
  else if (state.sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  else list = [...list].sort((a, b) => discount(b) - discount(a));
  return list;
}

function paintGrid() {
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  if (!grid) return;
  const list = filtered();
  grid.innerHTML = list.map(card).join("");
  empty.hidden = list.length !== 0;
  count.textContent = `Showing ${list.length} of ${deals.length} deals`;
}

function wireList() {
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    state.q = q.value;
    paintGrid();
  });
  document.getElementById("cats").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    document.querySelectorAll("#cats button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    paintGrid();
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    paintGrid();
  });
  document.getElementById("disc").addEventListener("change", (e) => {
    state.disc = Number(e.target.value);
    paintGrid();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    paintGrid();
  });
  // Keep the search box focused after typing: re-render only the grid.
  paintGrid();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Verdict`;
    app.innerHTML = found ? detailView(found) : missingView();
  } else {
    document.title = "Friday Verdict — Real Black Friday Deals, Checked";
    app.innerHTML = listView(state);
    wireList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
