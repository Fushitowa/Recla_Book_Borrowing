import { useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";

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
];

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

function App() {
  const [books, setBooks] = useState([]);
  const [activeGenre, setActiveGenre] = useState("All");
  const [query, setQuery] = useState("");
  const [loadError, setLoadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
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

      const { data, error } = await supabase
        .from("books")
        .select("title, author, genre, publication_year, cover_gradient, available")
        .order("title");

      if (error) {
        setLoadError(error.message);
      } else {
        setBooks(data ?? []);
      }
      setIsLoading(false);
    }

    loadBooks();
  }, []);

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

  function clearSearch() {
    setQuery("");
    setActiveGenre("All");
    searchRef.current?.focus();
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Lasuta Librow home">
            <span className="brand-mark" aria-hidden="true">L</span>
            <span className="brand-copy">
              <strong>Lasuta Librow</strong>
              <small>Neighborhood library</small>
            </span>
          </a>

          <form
            className="search-bar"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" />
            </svg>
            <input
              ref={searchRef}
              type="search"
              aria-label="Search books, authors, or genres"
              placeholder="Search books, authors, or genres"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <kbd aria-hidden="true">Ctrl K</kbd>
          </form>

          <div className="header-note">
            <span className="status-dot" aria-hidden="true" />
            <span>
              <small>Library status</small>
              <strong>Open for browsing</strong>
            </span>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span />Curated for every kind of reader
            </p>
            <h1 id="hero-title">
              Find your next
              <br />
              <span>great story.</span>
            </h1>
            <p className="hero-description">
              Browse a thoughtfully selected collection and discover a book that
              feels made for you.
            </p>
            <a className="hero-action" href="#collection">
              Explore the collection <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="book-stack">
              <span className="book book-one" />
              <span className="book book-two" />
              <span className="book book-three" />
            </div>
            <div className="hero-stat">
              <strong>{books.length}</strong>
              <span>Books ready to discover</span>
            </div>
          </div>
        </section>

        <section
          className="browse-panel"
          id="collection"
          aria-labelledby="collection-title"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">The collection</p>
              <h2 id="collection-title">Browse by genre</h2>
              <p className="section-description">
                Choose a genre or search for a title, author, or keyword.
              </p>
            </div>
            <span className="results-count" aria-live="polite">
              {isLoading
                ? "Loading..."
                : `${filteredBooks.length} ${
                    filteredBooks.length === 1 ? "book" : "books"
                  }`}
            </span>
          </div>

          <nav className="category-list" aria-label="Book categories">
            {genres.map((genre) => (
              <button
                key={genre}
                className={`category ${activeGenre === genre ? "active" : ""}`}
                type="button"
                aria-pressed={activeGenre === genre}
                onClick={() => setActiveGenre(genre)}
              >
                {genre === "All" ? "All books" : genre}
              </button>
            ))}
          </nav>

          {!isLoading && !loadError && filteredBooks.length > 0 && (
            <div className="book-grid">
              {filteredBooks.map((book) => (
                <article className="book-card" key={`${book.title}-${book.author}`}>
                  <div
                    className="cover"
                    style={{ "--cover": book.cover_gradient }}
                  >
                    <span className="cover-title">{book.title}</span>
                    <span className="cover-genre">{book.genre}</span>
                  </div>
                  <div className="book-info">
                    <h3>{book.title}</h3>
                    <p className="book-author">by {book.author}</p>
                    <div className="book-meta">
                      <span>{book.publication_year}</span>
                      <span className="availability">
                        {book.available ? "Available" : "Borrowed"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!isLoading && (loadError || filteredBooks.length === 0) && (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">⌕</span>
              <h3>{loadError ? "Unable to load the collection" : "No books found"}</h3>
              <p>
                {loadError ||
                  "Try a different title, author, or genre."}
              </p>
              {!loadError && (
                <button type="button" onClick={clearSearch}>
                  Clear search
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      <footer>
        <span>Lasuta Librow</span>
        <p>A quiet place for curious minds.</p>
      </footer>
    </>
  );
}

export default App;
