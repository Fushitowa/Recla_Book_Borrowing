create table if not exists public.books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  genre text not null,
  publication_year integer not null,
  cover_gradient text not null,
  available boolean not null default true,
  created_at timestamptz not null default now(),
  constraint books_title_author_key unique (title, author)
);

alter table public.books enable row level security;

drop policy if exists "Public can read books" on public.books;
create policy "Public can read books"
  on public.books
  for select
  to anon, authenticated
  using (true);

insert into public.books (title, author, genre, publication_year, cover_gradient)
values
  ('The Midnight Library', 'Matt Haig', 'Fiction', 2020, 'linear-gradient(145deg, #1d4d76, #0a2542)'),
  ('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 1937, 'linear-gradient(145deg, #bb754a, #743e35)'),
  ('Pride and Prejudice', 'Jane Austen', 'Romance', 1813, 'linear-gradient(145deg, #dc9f9c, #8f5b68)'),
  ('The Silent Patient', 'Alex Michaelides', 'Mystery', 2019, 'linear-gradient(145deg, #4f5d70, #253141)'),
  ('Dune', 'Frank Herbert', 'Sci-Fi', 1965, 'linear-gradient(145deg, #d99855, #854a35)'),
  ('Sapiens', 'Yuval Noah Harari', 'History', 2011, 'linear-gradient(145deg, #d6a457, #88652d)'),
  ('Atomic Habits', 'James Clear', 'Non-Fiction', 2018, 'linear-gradient(145deg, #d7d2ca, #87827e)'),
  ('The Little Prince', 'Antoine de Saint-Exupery', 'Children', 1943, 'linear-gradient(145deg, #79b5d8, #3f719a)'),
  ('The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 1925, 'linear-gradient(145deg, #4e7598, #1e3f61)'),
  ('The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 2007, 'linear-gradient(145deg, #6e8a77, #2f4d45)'),
  ('The Seven Husbands', 'Taylor Jenkins Reid', 'Romance', 2017, 'linear-gradient(145deg, #dc8b79, #9a4f50)'),
  ('The Martian', 'Andy Weir', 'Sci-Fi', 2011, 'linear-gradient(145deg, #ba6547, #653c34)')
on conflict (title, author) do update set
  genre = excluded.genre,
  publication_year = excluded.publication_year,
  cover_gradient = excluded.cover_gradient;

notify pgrst, 'reload schema';
