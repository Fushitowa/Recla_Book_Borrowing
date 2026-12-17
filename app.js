const books = [
  { title: "The Midnight Library", author: "Matt Haig", genre: "Fiction", year: 2020, cover: "linear-gradient(145deg, #1d4d76, #0a2542)" },
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1937, cover: "linear-gradient(145deg, #bb754a, #743e35)" },
  { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", year: 1813, cover: "linear-gradient(145deg, #dc9f9c, #8f5b68)" },
  { title: "The Silent Patient", author: "Alex Michaelides", genre: "Mystery", year: 2019, cover: "linear-gradient(145deg, #4f5d70, #253141)" },
  { title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", year: 1965, cover: "linear-gradient(145deg, #d99855, #854a35)" },
  { title: "Sapiens", author: "Yuval Noah Harari", genre: "History", year: 2011, cover: "linear-gradient(145deg, #d6a457, #88652d)" },
  { title: "Atomic Habits", author: "James Clear", genre: "Non-Fiction", year: 2018, cover: "linear-gradient(145deg, #d7d2ca, #87827e)" },
  { title: "The Little Prince", author: "Antoine de Saint-Exupery", genre: "Children", year: 1943, cover: "linear-gradient(145deg, #79b5d8, #3f719a)" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiction", year: 1925, cover: "linear-gradient(145deg, #4e7598, #1e3f61)" },
  { title: "The Name of the Wind", author: "Patrick Rothfuss", genre: "Fantasy", year: 2007, cover: "linear-gradient(145deg, #6e8a77, #2f4d45)" },
  { title: "The Seven Husbands", author: "Taylor Jenkins Reid", genre: "Romance", year: 2017, cover: "linear-gradient(145deg, #dc8b79, #9a4f50)" },
  { title: "The Martian", author: "Andy Weir", genre: "Sci-Fi", year: 2011, cover: "linear-gradient(145deg, #ba6547, #653c34)" }
];

const grid = document.querySelector("#book-grid");
const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const categoryList = document.querySelector("#category-list");
const resultsCount = document.querySelector("#results-count");
const heroBookCount = document.querySelector("#hero-book-count");
const emptyState = document.querySelector("#empty-state");
const clearSearch = document.querySelector("#clear-search");
let activeGenre = "All";

function renderBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = books.filter((book) => {
    const matchesGenre = activeGenre === "All" || book.genre === activeGenre;
    const searchable = `${book.title} ${book.author} ${book.genre}`.toLowerCase();
    return matchesGenre && searchable.includes(query);
  });

  grid.innerHTML = filtered.map((book) => `
    <article class="book-card">
      <div class="cover" style="--cover: ${book.cover}">
        <span class="cover-title">${book.title}</span>
        <span class="cover-genre">${book.genre}</span>
      </div>
      <div class="book-info">
        <h3>${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <div class="book-meta">
          <span>${book.year}</span>
          <span class="availability">Available</span>
        </div>
      </div>
    </article>
  `).join("");

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "book" : "books"}`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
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

heroBookCount.textContent = books.length;
renderBooks();
