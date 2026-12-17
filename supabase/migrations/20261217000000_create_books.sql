create table if not exists public.books (
  id bigint generated always as identity primary key,
  title text not null,
  author text not null,
  genre text not null,
  publication_year integer not null,
  cover_gradient text not null,
  cover_url text,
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

notify pgrst, 'reload schema';
