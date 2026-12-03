const app = document.getElementById("app");
const form = document.getElementById("search-form");
const searchBox = document.getElementById("search");

let openTopic = 0;

function readRoute() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  return {
    unit: Number(params.get("unit")) || null,
    q: params.get("q") || "",
    open: params.get("open")
  };
}

function go(unit, query, open) {
  const params = new URLSearchParams();
  if (unit) params.set("unit", String(unit));
  if (query) params.set("q", query);
  if (open != null) params.set("open", String(open));
  location.hash = params.toString();
}

function renderHome() {
  app.innerHTML = `
    <section class="intro">
      <div>
        <h2>Nine units. One place to revise.</h2>
        <p>Open a unit, or search for a word such as mole, bond, or pH.</p>
      </div>
    </section>
    <section class="grid">
      ${UNITS.map((unit) => `
        <button class="unit-card" data-unit="${unit.id}">
          <span class="unit-no">Unit ${unit.id}</span>
          <h3>${unit.title}</h3>
          <p>${unit.summary}</p>
        </button>
      `).join("")}
    </section>
  `;

  app.querySelectorAll(".unit-card").forEach((card) => {
    card.addEventListener("click", () => go(card.dataset.unit, "", 0));
  });
}

function renderUnit(id) {
  const unit = UNITS.find((item) => item.id === id);
  if (!unit) {
    renderHome();
    return;
  }

  app.innerHTML = `
    <button class="back" id="back">← All units</button>
    <section class="intro">
      <div>
        <h2>Unit ${unit.id}. ${unit.title}</h2>
        <p>${unit.summary}</p>
      </div>
    </section>
    ${unit.topics.map((topic, index) => `
      <article class="topic">
        <button data-index="${index}">${topic.title}</button>
        ${index === openTopic ? `<ul>${topic.points.map((point) => `<li>${point}</li>`).join("")}</ul>` : ""}
      </article>
    `).join("")}
  `;

  document.getElementById("back").addEventListener("click", () => go(null, ""));
  app.querySelectorAll(".topic button").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      openTopic = openTopic === index ? -1 : index;
      renderUnit(id);
    });
  });
}

function renderSearch(query) {
  const needle = query.trim().toLowerCase();
  const hits = [];

  UNITS.forEach((unit) => {
    unit.topics.forEach((topic) => {
      const inTitle = topic.title.toLowerCase().includes(needle);
      const matched = topic.points.filter((point) => point.toLowerCase().includes(needle));
      if (inTitle || matched.length) {
        hits.push({
          unit: unit.title,
          topic: topic.title,
          text: (matched[0] || topic.points[0])
        });
      }
    });
  });

  app.innerHTML = `
    <button class="back" id="back">← All units</button>
    <section class="intro">
      <div>
        <h2>Results for “${query}”</h2>
        <p>${hits.length} matching topic${hits.length === 1 ? "" : "s"}. Partial words are enough.</p>
      </div>
    </section>
    ${hits.length ? hits.map((hit) => `
      <article class="match">
        <p class="where">${hit.unit}</p>
        <h3>${hit.topic}</h3>
        <p>${hit.text}</p>
      </article>
    `).join("") : `<div class="empty">No topic contains “${query}”. Try mole, bond, benzene, or pH.</div>`}
  `;

  document.getElementById("back").addEventListener("click", () => {
    searchBox.value = "";
    go(null, "");
  });
}

function draw() {
  const route = readRoute();
  searchBox.value = route.q;
  if (route.open != null && route.open !== "") openTopic = Number(route.open);
  if (route.q) renderSearch(route.q);
  else if (route.unit) renderUnit(route.unit);
  else renderHome();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = searchBox.value.trim();
  if (term) go(null, term);
});

window.addEventListener("hashchange", draw);
draw();
