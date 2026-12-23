import { ENTRIES, MOD, SOURCE_NOTES } from "./data.js";

const app = document.querySelector("#app");
const langButtons = [...document.querySelectorAll("[data-lang]")];

const state = {
  lang: localStorage.getItem("dmd-lang") === "de" ? "de" : "en",
  query: "",
  kind: "all",
  energy: 0,
  stabilizers: 0,
  chat: "Right-click the generator to read its energy.",
};

function nameOf(entry) {
  return entry.names[state.lang];
}

function route() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const path = hash.split("?")[0];
  if (path === "/generator") return { page: "generator" };
  if (path === "/source") return { page: "source" };
  const match = path.match(/^\/entry\/(star|stabilizer|generator)$/);
  if (match) return { page: "entry", id: match[1] };
  return { page: "catalog" };
}

function setNav(page) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const current =
      link.dataset.nav === "catalog"
        ? page === "catalog" || page === "entry"
        : link.dataset.nav === page;
    if (current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function catalogView() {
  const q = state.query.trim().toLowerCase();
  const visible = ENTRIES.filter((entry) => {
    if (state.kind !== "all" && entry.kind !== state.kind) return false;
    if (!q) return true;
    const hay = [entry.names.en, entry.names.de, entry.registry, entry.summary].join(" ").toLowerCase();
    return hay.includes(q);
  });

  return `
    <section class="hero">
      <div>
        <p class="kicker">Minecraft ${MOD.minecraft} · Forge ${MOD.forge}</p>
        <h1>Dark Matter Domain</h1>
        <p class="lede">${MOD.description}. This guide lists the three things the mod registers, using the names, textures, and behavior in the source.</p>
      </div>
      <div class="meta">
        <div><span>Mod id</span>${MOD.modId}</div>
        <div><span>Version</span>${MOD.version}</div>
        <div><span>Loader</span>${MOD.loader}</div>
        <div><span>Entries</span>${ENTRIES.length}</div>
      </div>
    </section>
    <div class="toolbar">
      <input class="search" id="search" type="search" placeholder="Search star, stabilizer, generator" value="${escapeAttr(state.query)}" />
      <button class="chip" type="button" data-kind="all" aria-pressed="${state.kind === "all"}">All</button>
      <button class="chip" type="button" data-kind="item" aria-pressed="${state.kind === "item"}">Items</button>
      <button class="chip" type="button" data-kind="block" aria-pressed="${state.kind === "block"}">Blocks</button>
    </div>
    ${
      visible.length
        ? `<div class="grid">${visible.map(card).join("")}</div>`
        : `<p class="empty">No catalog entry matches that search.</p>`
    }
  `;
}

function card(entry) {
  return `
    <a class="card" href="#/entry/${entry.id}">
      <div class="thumb"><img class="pixel" src="${entry.texture}" alt="" width="64" height="64" /></div>
      <div class="tag">${entry.kind}</div>
      <h2>${nameOf(entry)}</h2>
      <p>${entry.summary}</p>
    </a>
  `;
}

function entryView(id) {
  const entry = ENTRIES.find((item) => item.id === id);
  return `
    <a class="back" href="#/">Back to catalog</a>
    <section class="detail">
      <div class="panel portrait">
        <img class="pixel" src="${entry.texture}" alt="${nameOf(entry)}" width="160" height="160" />
        <div class="tag">${entry.kind}</div>
        <h1>${nameOf(entry)}</h1>
        <p>${entry.names[state.lang === "en" ? "de" : "en"]}</p>
      </div>
      <div class="stack">
        <div class="panel">
          <p>${entry.summary}</p>
        </div>
        <div class="facts">
          ${entry.facts
            .map(
              ([label, value]) =>
                `<div class="fact"><span>${label}</span><span>${value}</span></div>`
            )
            .join("")}
        </div>
        <div class="panel notes">
          ${entry.notes.map((note) => `<p class="note">${note}</p>`).join("")}
        </div>
        ${
          entry.id === "generator"
            ? `<a class="primary" href="#/generator" style="text-decoration:none;display:inline-block;width:fit-content">Open the generator readout</a>`
            : ""
        }
      </div>
    </section>
  `;
}

function generatorView() {
  const entry = ENTRIES.find((item) => item.id === "generator");
  const max = 100000;
  const pct = Math.round((state.energy / max) * 100);
  const output = 20 + state.stabilizers * 10;
  return `
    <p class="kicker">Block entity</p>
    <h1>${nameOf(entry)} readout</h1>
    <p class="lede">The generator adds Forge Energy every tick. Touching stabilizers raise the output, and a Dark Matter Star can charge it in one use.</p>
    <section class="machine" style="margin-top:1.2rem">
      <button class="block-hit" id="use-generator" type="button">
        <img class="pixel" src="${entry.texture}" alt="Right-click the Dark Matter Generator" width="148" height="148" />
      </button>
      <div class="panel">
        <h2>Stored energy</h2>
        <p>Base output is 20 FE/tick. Each touching stabilizer adds 10 FE/tick. Default storage is 100000 FE.</p>
        <div class="meter" aria-hidden="true"><i style="width:${pct}%"></i></div>
        <p>${state.energy} / ${max} FE · ${output} FE/tick · ${state.stabilizers} stabilizers</p>
        <div class="chat" id="chat" role="status">${escapeHtml(state.chat)}</div>
        <div class="actions">
          <button class="primary" type="button" id="use-generator-btn">Right-click</button>
          <button class="ghost" type="button" id="run-tick">Run one tick</button>
          <button class="ghost" type="button" id="add-stabilizer">Add a touching stabilizer</button>
          <button class="ghost" type="button" id="use-star">Use a Dark Matter Star</button>
        </div>
      </div>
    </section>
  `;
}

function sourceView() {
  return `
    <p class="kicker">Repository notes</p>
    <h1>From the source</h1>
    <p class="lede">These notes describe the uploaded Dark Matter Domain project. They stay inside what that source actually contains.</p>
    <div class="notes" style="margin-top:1.2rem">
      ${SOURCE_NOTES.map(
        (note) => `
          <article class="panel">
            <h2>${note.title}</h2>
            <p style="margin-top:0.45rem">${note.body}</p>
          </article>
        `
      ).join("")}
    </div>
  `;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function render() {
  const current = route();
  setNav(current.page);
  langButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
  });
  document.documentElement.lang = state.lang;

  if (current.page === "entry") app.innerHTML = entryView(current.id);
  else if (current.page === "generator") app.innerHTML = generatorView();
  else if (current.page === "source") app.innerHTML = sourceView();
  else app.innerHTML = catalogView();

  bind();
}

function bind() {
  const search = document.querySelector("#search");
  if (search) {
    search.addEventListener("input", (event) => {
      state.query = event.target.value;
      const cursor = event.target.selectionStart;
      render();
      const next = document.querySelector("#search");
      next.focus();
      next.setSelectionRange(cursor, cursor);
    });
  }

  document.querySelectorAll("[data-kind]").forEach((button) => {
    button.addEventListener("click", () => {
      state.kind = button.dataset.kind;
      render();
    });
  });

  const status = () => {
    state.chat =
      state.lang === "de"
        ? `Dunkle-Materie-Generator: ${state.energy} / 100000 FE (${state.stabilizers} Stabilisatoren)`
        : `Dark Matter Generator: ${state.energy} / 100000 FE (${state.stabilizers} stabilizers)`;
    render();
  };
  document.querySelector("#use-generator")?.addEventListener("click", status);
  document.querySelector("#use-generator-btn")?.addEventListener("click", status);
  document.querySelector("#run-tick")?.addEventListener("click", () => {
    const output = 20 + state.stabilizers * 10;
    state.energy = Math.min(100000, state.energy + output);
    state.chat =
      state.lang === "de"
        ? `Ein Tick hat ${output} FE erzeugt.`
        : `One tick produced ${output} FE.`;
    render();
  });
  document.querySelector("#add-stabilizer")?.addEventListener("click", () => {
    if (state.stabilizers < 6) state.stabilizers += 1;
    state.chat =
      state.lang === "de"
        ? `${state.stabilizers} Stabilisatoren berühren den Generator.`
        : `${state.stabilizers} stabilizers are touching the generator.`;
    render();
  });
  document.querySelector("#use-star")?.addEventListener("click", () => {
    if (state.energy >= 100000) {
      state.chat =
        state.lang === "de"
          ? "Der Dunkle-Materie-Generator ist bereits voll."
          : "The Dark Matter Generator is already full.";
    } else {
      state.energy = Math.min(100000, state.energy + 5000);
      state.chat =
        state.lang === "de"
          ? `Der Dunkle-Materie-Stern hat den Generator auf ${state.energy} / 100000 FE aufgeladen.`
          : `The Dark Matter Star charged the generator to ${state.energy} / 100000 FE.`;
    }
    render();
  });
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    localStorage.setItem("dmd-lang", state.lang);
    render();
  });
});

window.addEventListener("hashchange", render);
render();
