const SUBJECTS = [
  "All",
  "Data Structures",
  "Database Systems",
  "Java",
  "Operating Systems",
  "Computer Networks"
];

const app = document.getElementById("app");
const form = document.getElementById("search-form");
const search = document.getElementById("search");

const COVER = {
  "Data Structures": "ds",
  "Database Systems": "db",
  Java: "java",
  "Operating Systems": "os",
  "Computer Networks": "cn"
};

function readRoute() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  return {
    q: params.get("q") || "",
    subject: params.get("subject") || "All",
    book: params.get("book") || "",
    issued: params.get("issued") === "1"
  };
}

function go(hash) {
  location.hash = hash;
}

function copiesLeft(book, issued) {
  if (!issued) return book.copies;
  return Math.max(book.copies - 1, 0);
}

function statusOf(copies) {
  if (copies === 0) return { label: "Issued out", className: "out" };
  if (copies <= 2) return { label: "Few copies", className: "few" };
  return { label: "Available", className: "ok" };
}

function matches(book, needle) {
  const hay = [book.title, book.author, book.subject, book.summary]
    .join(" ")
    .toLowerCase();
  return hay.includes(needle);
}

function coverClass(subject) {
  return COVER[subject] || "db";
}

function bookCard(book) {
  const status = statusOf(book.copies);
  return `
    <button class="card" data-book="${book.id}">
      <div class="cover ${coverClass(book.subject)}">
        <b>${book.shelf.split("-")[1]}</b>
        <span>${book.shelf}</span>
      </div>
      <div class="meta">
        <h3>${book.title}</h3>
        <p class="author">${book.author}</p>
        <div class="row">
          <span class="tag">${book.subject}</span>
          <span class="status ${status.className}">${status.label} · ${book.copies}</span>
        </div>
      </div>
    </button>`;
}

function filterBar(active) {
  const buttons = SUBJECTS.map((subject) => {
    const on = subject === active ? "active" : "";
    return `<button type="button" class="${on}" data-subject="${subject}">${subject}</button>`;
  }).join("");
  return `<div class="filters">${buttons}</div>`;
}

function renderHome(route) {
  const needle = route.q.trim().toLowerCase();
  let books = BOOKS;
  if (route.subject !== "All") {
    books = books.filter((book) => book.subject === route.subject);
  }
  if (needle) books = books.filter((book) => matches(book, needle));

  const heading = needle
    ? `Search results for “${route.q.trim()}”`
    : route.subject === "All"
      ? "Semester 3 shelf"
      : route.subject;

  const lead = needle
    ? books.length
      ? `${books.length} book${books.length === 1 ? "" : "s"} matched part of that word.`
      : "No title, author, or subject contains that word."
    : "Books used in Data Structures, Database Systems, Java, Operating Systems, and Computer Networks.";

  const grid = books.length
    ? `<div class="grid">${books.map(bookCard).join("")}</div>`
    : `<div class="empty"><h2>No book matches that word</h2><p>Try a shorter word, such as data, java, or network.</p></div>`;

  app.innerHTML = `
    <div class="wrap">
      <div class="intro"><h2>${heading}</h2><p>${lead}</p></div>
      ${filterBar(route.subject)}
      ${grid}
    </div>`;
}

function renderBook(route) {
  const book = BOOKS.find((item) => item.id === route.book);
  if (!book) {
    app.innerHTML = `<div class="wrap"><div class="empty"><h2>That book is not on this shelf</h2></div></div>`;
    return;
  }

  const left = copiesLeft(book, route.issued && book.copies > 0);
  const status = statusOf(left);
  const canIssue = left > 0 && !route.issued;
  const issuedNote = route.issued && book.copies > 0
    ? `<p class="note">One copy is marked issued for 14 days. This catalogue keeps that mark only on this page.</p>`
    : "";

  const button = book.copies === 0
    ? `<button type="button" disabled>All copies are issued</button>`
    : route.issued
      ? `<button type="button" class="ghost" id="return-book">Return this copy</button>`
      : `<button type="button" id="issue-book" ${canIssue ? "" : "disabled"}>Issue this book</button>`;

  app.innerHTML = `
    <div class="wrap">
      <button class="back" id="back" type="button">← All books</button>
      <article class="detail">
        <div class="cover ${coverClass(book.subject)}">
          <b>${book.shelf.split("-")[1]}</b>
          <span>${book.subject}</span>
        </div>
        <div>
          <p class="kicker">${book.subject}</p>
          <h2>${book.title}</h2>
          <p class="by">${book.author}</p>
          <p class="summary">${book.summary}</p>
          <ul class="facts">
            <li><strong>Shelf</strong>${book.shelf}</li>
            <li><strong>Copies on shelf</strong>${left} of ${book.total}</li>
            <li><strong>Status</strong><span class="status ${status.className}">${status.label}</span></li>
          </ul>
          <div class="actions">${button}</div>
          ${issuedNote}
        </div>
      </article>
    </div>`;

  document.getElementById("back").addEventListener("click", () => go(""));
  const issue = document.getElementById("issue-book");
  const ret = document.getElementById("return-book");
  if (issue) issue.addEventListener("click", () => go(`book=${book.id}&issued=1`));
  if (ret) ret.addEventListener("click", () => go(`book=${book.id}`));
}

function render() {
  const route = readRoute();
  search.value = route.q;
  if (route.book) renderBook(route);
  else renderHome(route);

  app.querySelectorAll("[data-book]").forEach((card) => {
    card.addEventListener("click", () => go(`book=${card.dataset.book}`));
  });
  app.querySelectorAll("[data-subject]").forEach((button) => {
    button.addEventListener("click", () => {
      const subject = button.dataset.subject;
      go(subject === "All" ? "" : `subject=${encodeURIComponent(subject)}`);
    });
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = search.value.trim();
  go(term ? `q=${encodeURIComponent(term)}` : "");
});

window.addEventListener("hashchange", render);
render();
