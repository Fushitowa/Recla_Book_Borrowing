const { url, anonKey } = window.SUPABASE_CONFIG;
const supabase = window.supabase.createClient(url, anonKey);

const grid = document.querySelector("#book-grid");
const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const categoryList = document.querySelector("#category-list");
const resultsCount = document.querySelector("#results-count");
const heroBookCount = document.query.querySelector("#hero-book-count");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyMessage = document.query.querySelector("#empty-message");
const clearSearch = document.querySelector("#clear-search");

let activeGenre = "All";
let books = [];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = books.filter((book) => {
    const matchesGenre = activeGenre === "All" || book.genre === activeGenre;
    const searchable = `${book.title} ${book.author} ${book.genre}`.toLowerCase();
    return matchesGenre && searchable.includes(query);
  });

  grid.innerHTML = filtered.map((book) => `
    <article class="book-card">
      <div class="cover" style="--cover: ${escapeHtml(book.cover_gradient)}">
        <span class="cover-title">${escapeHtml(book.title)}</span>
        <span class="cover-genre">${escapeHtml(book.genre)}</span>
      </div>
      <div class="book-info">
        <h3>${escapeHtml(book.title)}</h3>
        <p class="book-author">by ${escapeHtml(book.author)}</p>
        <div class="book-meta">
          <span>${escapeHtml(book.publication_year)}</span>
          <span class="availability">${book.available ? "Available" : "Borrowed"}</span>
        </div>
      </div>
    </article>
  `).join("");

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "book" : "books"}`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

async function loadBooks() {
  resultsCount.textContent = "Loading...";
  emptyState.hidden = true;
  grid.hidden = true;

  const { data, error } = await supabase
    .from("books")
    .select("title, author, genre, publication_year, cover_gradient, available")
    .order("title");

  if (error) {
    emptyState.hidden = false;
    emptyTitle.textContent = "Unable to load the collection";
    emptyMessage.textContent = error.message;
    resultsCount.textContent = "0 books";
    return;
  }

  books = data;
  heroBookCount.textContent = books.length;
  emptyTitle.textContent = "No books found";
  emptyMessage.textContent = "Try a different title, author, or genre.";
  renderBooks();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest(".category");
  if (!button) return;

  activeGenre = button.dataset.genre;
  categoryList.querySelectorAll(".category").forEach((category) => {
    const isActive = category === button;
    category.classList.toggle("active", isActive);
    category.setAttribute("aria-pressed", String(isActive));
  });
  renderBooks();
});

searchForm.addEventListener("submit", (event) => event.preventDefault());
searchInput.addEventListener("input", renderBooks);

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  activeGenre = "All";
  categoryList.querySelectorAll(".category").forEach((category) => {
    const isActive = category.dataset.genre === "All";
    category.classList.toggle("active", isActive);
    category.setAttribute("aria-pressed", String(isActive));
  });
  renderBooks();
  searchInput.focus();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

loadBooks();
