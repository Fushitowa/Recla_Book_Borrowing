alter table public.books
add column if not exists cover_url text;

notify pgrst, 'reload schema';
