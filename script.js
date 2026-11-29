const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Motivation" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "Motivation" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", category: "Motivation" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "Motivation" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin", category: "Success" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Success" },
  { text: "Fall seven times, stand up eight.", author: "Japanese proverb", category: "Success" },
  { text: "The unexamined life is not worth living.", author: "Socrates", category: "Life" },
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien", category: "Life" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu", category: "Wisdom" },
  { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche", category: "Wisdom" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds", category: "Tech" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Tech" },
  { text: "Premature optimization is the root of all evil.", author: "Donald Knuth", category: "Tech" },
  { text: "Programs must be written for people to read.", author: "Harold Abelson", category: "Tech" },
  { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra", category: "Tech" }
];

const $ = (id) => document.getElementById(id);
const state = { category: "All", query: "", favsOnly: false, current: null, favs: loadFavs() };

function loadFavs() {
  try { return JSON.parse(localStorage.getItem("favQuotes")) || []; }
  catch { return []; }
}
function saveFavs() {
  try { localStorage.setItem("favQuotes", JSON.stringify(state.favs)); } catch {}
}

const keyOf = (q) => q.text;
const isFav = (q) => state.favs.includes(keyOf(q));

function visibleQuotes() {
  const term = state.query.trim().toLowerCase();
  return quotes.filter((q) =>
    (state.category === "All" || q.category === state.category) &&
    (!state.favsOnly || isFav(q)) &&
    (!term || q.text.toLowerCase().includes(term) || q.author.toLowerCase().includes(term))
  );
}

function showQuote(q) {
  state.current = q;
  $("quoteText").textContent = q.text;
  $("quoteAuthor").textContent = q.author;
  $("quoteCat").textContent = q.category;
  $("shareBtn").href = "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(`"${q.text}" - ${q.author}`);
  updateLike();
}

function randomQuote() {
  const pool = visibleQuotes().length ? visibleQuotes() : quotes;
  let next;
  do { next = pool[Math.floor(Math.random() * pool.length)]; }
  while (pool.length > 1 && next === state.current);
  showQuote(next);
}

function updateLike() {
  const on = state.current && isFav(state.current);
  $("likeBtn").setAttribute("aria-pressed", on ? "true" : "false");
  $("likeBtn").textContent = on ? "Saved" : "Save";
  $("favCount").textContent = state.favs.length;
}

function renderChips() {
  const cats = ["All", ...new Set(quotes.map((q) => q.category))];
  $("chips").innerHTML = "";
  cats.forEach((c) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = c;
    b.setAttribute("aria-pressed", c === state.category);
    b.onclick = () => { state.category = c; renderChips(); renderList(); };
    $("chips").appendChild(b);
  });
}

function renderList() {
  const items = visibleQuotes();
  $("list").innerHTML = "";
  $("empty").hidden = items.length > 0;
  items.forEach((q) => {
    const li = document.createElement("li");
    li.tabIndex = 0;
    li.innerHTML = `<p class="t"></p><p class="a"></p>`;
    li.querySelector(".t").textContent = q.text;
    li.querySelector(".a").textContent = `${q.author} · ${q.category}`;
    const open = () => { showQuote(q); window.scrollTo({ top: 0, behavior: "smooth" }); };
    li.onclick = open;
    li.onkeydown = (e) => { if (e.key === "Enter") open(); };
    $("list").appendChild(li);
  });
}

function toast(msg) {
  $("toast").textContent = msg;
  setTimeout(() => { $("toast").textContent = ""; }, 2000);
}

$("newBtn").onclick = randomQuote;

$("copyBtn").onclick = async () => {
  const q = state.current;
  try {
    await navigator.clipboard.writeText(`"${q.text}" - ${q.author}`);
    toast("Copied to clipboard");
  } catch {
    toast("Couldn't copy. Select the text and copy it manually.");
  }
};

$("likeBtn").onclick = () => {
  const k = keyOf(state.current);
  state.favs = isFav(state.current) ? state.favs.filter((f) => f !== k) : [...state.favs, k];
  saveFavs();
  updateLike();
  if (state.favsOnly) renderList();
};

$("favToggle").onclick = () => {
  state.favsOnly = !state.favsOnly;
  $("favToggle").setAttribute("aria-pressed", state.favsOnly);
  renderList();
};

$("search").oninput = (e) => { state.query = e.target.value; renderList(); };

renderChips();
renderList();
randomQuote();
