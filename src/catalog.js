import seedSql from "../supabase/seed.sql?raw";

const seedRowPattern =
  /\('((?:[^']|'')*)',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)',\s*(\d+),\s*'((?:[^']|'')*)',\s*'(https:\/\/[^']*)',\s*(true|false)\)/g;

function decodeSqlString(value) {
  return value.replaceAll("''", "'");
}

export const defaultBooks = [...seedSql.matchAll(seedRowPattern)].map(
  (match, index) => ({
    id: `catalog-${index + 1}`,
    title: decodeSqlString(match[1]),
    author: decodeSqlString(match[2]),
    genre: decodeSqlString(match[3]),
    publication_year: Number(match[4]),
    cover_gradient: decodeSqlString(match[5]),
    cover_url: match[6],
    available: match[7] === "true",
  }),
);

export function mergeDatabaseBooks(databaseBooks) {
  const databaseByKey = new Map(
    databaseBooks.map((book) => [
      `${book.title.toLowerCase()}|${book.author.toLowerCase()}`,
      book,
    ]),
  );

  return defaultBooks.map((fallbackBook) => {
    const databaseBook = databaseByKey.get(
      `${fallbackBook.title.toLowerCase()}|${fallbackBook.author.toLowerCase()}`,
    );

    if (!databaseBook) return fallbackBook;

    return {
      ...fallbackBook,
      id: databaseBook.id ?? fallbackBook.id,
      cover_url: databaseBook.cover_url || fallbackBook.cover_url,
      available: databaseBook.available,
    };
  });
}
