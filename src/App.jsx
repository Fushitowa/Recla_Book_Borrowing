import { useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { mergeDatabaseBooks } from "./catalog";

const genres = [
  "All",
  "Fiction",
  "Fantasy",
  "Romance",
  "Mystery",
  "Sci-Fi",
  "History",
  "Non-Fiction",
  "Children",
  "Manga",
  "Comics",
];

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

function App() {
  const [books, setBooks] = useState([]);
  const [activeGenre, setActiveGenre] = useState("All");
  const [query, setQuery] = useState("");
  const [loadError, setLoadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [borrowedBooks, setBorrowedBooks] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("bensel-borrowed") ?? "[]"));
    } catch (error) {
      console.error("Could not read saved borrows.", error);
      return new Set();
    }
  });
  const searchRef = useRef(null);

  useEffect(() => {
    async function loadBooks() {
      if (!supabase) {
        setLoadError(
          "Missing Supabase environment variables. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.",
        );
        setIsLoading(false);
        return;
      }

      const result = await supabase
        .from("books")
        .select(
          "id, title, author, genre, publication_year, cover_gradient, available",
        )
        .order("title");

      const { data, error } = result;

      if (error) {
        setLoadError(error.message);
      } else {
        setBooks(mergeDatabaseBooks(data ?? []));
      }
      setIsLoading(false);
    }

    loadBooks();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "bensel-borrowed",
      JSON.stringify([...borrowedBooks]),
    );
  }, [borrowedBooks]);

  useEffect(() => {
    function focusSearch(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }

    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, []);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return books.filter((book) => {
      const matchesGenre =
        activeGenre === "All" || book.genre === activeGenre;
      const searchable =
        `${book.title} ${book.author} ${book.genre}`.toLowerCase();
      return matchesGenre && searchable.includes(normalizedQuery);
    });
  }, [activeGenre, books, query]);

  function clearFilters() {
    setQuery("");
    setActiveGenre("All");
    searchRef.current?.focus();
  }

  function confirmBorrow() {
    if (!selectedBook) return;
    setBorrowedBooks((current) => new Set([...current, selectedBook.id]));
    setSelectedBook(null);
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Bensel Book Borrowing home">
          <span className="brand-symbol" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>
            <strong>Bensel</strong>
            <small>Book Borrowing</small>
          </span>
        </a>

        <nav className="topnav" aria-label="Primary navigation">
          <a href="#collection">Collection</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <a className="availability-pill" href="#collection">
          <span />
          Browse available books
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              <span>01</span>
              Community library
            </p>
            <h1>
              Stories worth
              <br />
              <em>borrowing.</em>
            </h1>
            <p className="hero-description">
              A considered collection for curious readers. Discover your next
              book, browse by mood, and borrow something memorable.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#collection">
                Explore the collection
                <ArrowIcon />
              </a>
              <span className="hero-note">
                <strong>{books.length || "—"}</strong>
                titles in the collection
              </span>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-frame">
              <span className="frame-label">Selected reading</span>
              <div className="book-object book-object-one">
                <span>B</span>
              </div>
              <div className="book-object book-object-two">
                <span>Read<br />well</span>
              </div>
              <div className="book-object book-object-three">
                <span>Stories<br />inside</span>
              </div>
              <div className="visual-caption">
                <span>01</span>
                <p>Books selected for every kind of reader.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="catalog" id="collection" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div>
              <p className="section-number">02 / Collection</p>
              <h2 id="catalog-title">Find a book to borrow</h2>
            </div>
            <p>
              Search the full collection or narrow it down by genre.
            </p>
          </div>

          <div className="catalog-toolbar">
            <form
              className="search-field"
              role="search"
              onSubmit={(event) => event.preventDefault()}
            >
              <SearchIcon />
              <input
                ref={searchRef}
                type="search"
                aria-label="Search books, authors, or genres"
                placeholder="Search title, author, or genre..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <kbd>Ctrl K</kbd>
            </form>

            <span className="result-count" aria-live="polite">
              {isLoading
                ? "Loading collection"
                : `${filteredBooks.length} ${
                    filteredBooks.length === 1 ? "title" : "titles"
                  }`}
            </span>
          </div>

          <div className="genre-row" aria-label="Filter books by genre">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={activeGenre === genre ? "active" : ""}
                aria-pressed={activeGenre === genre}
                onClick={() => setActiveGenre(genre)}
              >
                {genre === "All" ? "All titles" : genre}
              </button>
            ))}
          </div>

          {isLoading && (
            <div className="loading-state" aria-live="polite">
              <span />
              Preparing the collection...
            </div>
          )}

          {!isLoading && !loadError && filteredBooks.length > 0 && (
            <div className="book-grid">
              {filteredBooks.map((book, index) => {
                const isBorrowed =
                  !book.available || borrowedBooks.has(book.id);

                return (
                  <article
                    className="book-card"
                    key={book.id ?? `${book.title}-${book.author}`}
                  >
                    <div
                      className="book-cover"
                      style={{ "--cover": book.cover_gradient }}
                    >
                      {book.cover_url ? (
                        <img
                          className="cover-photo"
                          src={book.cover_url}
                          alt={`Cover of ${book.title}`}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.hidden = true;
                          }}
                        />
                      ) : null}
                      <span className="cover-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="cover-title">{book.title}</span>
                      <span className="cover-rule" />
                      <span className="cover-author">{book.author}</span>
                    </div>
                  <div className="book-details">
                    <div>
                      <p>{book.genre}</p>
                      <h3>{book.title}</h3>
                      <span>by {book.author}</span>
                    </div>
                    <div className="book-status">
                      <span className={isBorrowed ? "borrowed" : "available"} />
                      {isBorrowed ? "Borrowed" : "Available"}
                    </div>
                  </div>
                    <button
                      className="borrow-button"
                      type="button"
                      disabled={isBorrowed}
                      onClick={() => setSelectedBook(book)}
                    >
                      {isBorrowed ? "Already borrowed" : "Borrow this book"}
                      {!isBorrowed && <ArrowIcon />}
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {!isLoading && (loadError || filteredBooks.length === 0) && (
            <div className="empty-state">
              <span className="empty-mark">B</span>
              <div>
                <h3>{loadError ? "The collection could not be loaded" : "No matching titles"}</h3>
                <p>
                  {loadError ||
                    "Try another search or reset the current genre filter."}
                </p>
              </div>
              {!loadError && (
                <button type="button" onClick={clearFilters}>
                  Reset filters
                </button>
              )}
            </div>
          )}
        </section>

        <section className="how-it-works" id="how-it-works">
          <p className="section-number">03 / Borrowing guide</p>
          <div className="steps">
            <div>
              <span>01</span>
              <h3>Find your title</h3>
              <p>Browse the collection and search by title, author, or genre.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Check availability</h3>
              <p>Each listing shows whether a book is ready to borrow.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Visit the library</h3>
              <p>Come by and borrow your selected title from the collection.</p>
            </div>
          </div>
        </section>
      </main>

      {selectedBook && (
        <div
          className="borrow-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="borrow-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedBook(null);
          }}
        >
          <div className="borrow-dialog">
            <p className="section-number">Borrow request</p>
            <h2 id="borrow-title">Reserve “{selectedBook.title}”?</h2>
            <p>
              Confirm this borrow to mark the title unavailable on this device.
              You can return it by clearing your saved borrowing list.
            </p>
            <div className="borrow-dialog-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setSelectedBook(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary-dialog-button"
                onClick={confirmBorrow}
              >
                Confirm borrow
              </button>
            </div>
          </div>
        </div>
      )}

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-symbol" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>
            <strong>Bensel</strong>
            <small>Book Borrowing</small>
          </span>
        </a>
        <p>A thoughtful library for the community.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
