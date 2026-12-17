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
insert into public.books (
  title,
  author,
  genre,
  publication_year,
  cover_gradient,
  cover_url,
  available
)
values
  ('The Midnight Library', 'Matt Haig', 'Fiction', 2020, 'linear-gradient(145deg, #1d4d76, #0a2542)', 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg', true),
  ('The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 1925, 'linear-gradient(145deg, #4e7598, #1e3f61)', 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg', true),
  ('To Kill a Mockingbird', 'Harper Lee', 'Fiction', 1960, 'linear-gradient(145deg, #ba6f50, #6b3c31)', 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg', true),
  ('The Alchemist', 'Paulo Coelho', 'Fiction', 1988, 'linear-gradient(145deg, #c58a39, #774922)', 'https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg', true),
  ('Where the Crawdads Sing', 'Delia Owens', 'Fiction', 2018, 'linear-gradient(145deg, #6e8e70, #365943)', 'https://covers.openlibrary.org/b/isbn/9780735219090-L.jpg', true),
  ('A Man Called Ove', 'Fredrik Backman', 'Fiction', 2012, 'linear-gradient(145deg, #d57a55, #7d493d)', 'https://covers.openlibrary.org/b/isbn/9781476738024-L.jpg', true),
  ('The Kite Runner', 'Khaled Hosseini', 'Fiction', 2003, 'linear-gradient(145deg, #c79255, #66502f)', 'https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg', true),
  ('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 1937, 'linear-gradient(145deg, #bb754a, #743e35)', 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg', true),
  ('The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 2007, 'linear-gradient(145deg, #6e8a77, #2f4d45)', 'https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg', true),
  ('Harry Potter and the Sorcerer''s Stone', 'J.K. Rowling', 'Fantasy', 1997, 'linear-gradient(145deg, #685f73, #2a2638)', 'https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg', true),
  ('A Wizard of Earthsea', 'Ursula K. Le Guin', 'Fantasy', 1968, 'linear-gradient(145deg, #678a96, #304d59)', 'https://covers.openlibrary.org/b/isbn/9780547773742-L.jpg', true),
  ('The Fifth Season', 'N.K. Jemisin', 'Fantasy', 2015, 'linear-gradient(145deg, #8e5b49, #3f302d)', 'https://covers.openlibrary.org/b/isbn/9780316229296-L.jpg', true),
  ('The Cruel Prince', 'Holly Black', 'Fantasy', 2018, 'linear-gradient(145deg, #5f6f54, #263429)', 'https://covers.openlibrary.org/b/isbn/9780316310317-L.jpg', true),
  ('Mistborn: The Final Empire', 'Brandon Sanderson', 'Fantasy', 2006, 'linear-gradient(145deg, #8c7d72, #45403d)', 'https://covers.openlibrary.org/b/isbn/9780765350381-L.jpg', true),
  ('A Game of Thrones', 'George R.R. Martin', 'Fantasy', 1996, 'linear-gradient(145deg, #7c6d63, #3a302d)', 'https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg', true),
  ('Pride and Prejudice', 'Jane Austen', 'Romance', 1813, 'linear-gradient(145deg, #dc9f9c, #8f5b68)', 'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg', true),
  ('The Seven Husbands of Evelyn Hugo', 'Taylor Jenkins Reid', 'Romance', 2017, 'linear-gradient(145deg, #dc8b79, #9a4f50)', 'https://covers.openlibrary.org/b/isbn/9781501161933-L.jpg', true),
  ('The Notebook', 'Nicholas Sparks', 'Romance', 1996, 'linear-gradient(145deg, #8ba2a8, #425e68)', 'https://covers.openlibrary.org/b/isbn/9781455582877-L.jpg', true),
  ('Me Before You', 'Jojo Moyes', 'Romance', 2012, 'linear-gradient(145deg, #729bb8, #3e5f78)', 'https://covers.openlibrary.org/b/isbn/9780143124542-L.jpg', true),
  ('Red White & Royal Blue', 'Casey McQuiston', 'Romance', 2019, 'linear-gradient(145deg, #d57a72, #6f3e55)', 'https://covers.openlibrary.org/b/isbn/9781250316776-L.jpg', true),
  ('Outlander', 'Diana Gabaldon', 'Romance', 1991, 'linear-gradient(145deg, #946f61, #493c39)', 'https://covers.openlibrary.org/b/isbn/9780440212560-L.jpg', true),
  ('The Love Hypothesis', 'Ali Hazelwood', 'Romance', 2021, 'linear-gradient(145deg, #e5a387, #aa4e65)', 'https://covers.openlibrary.org/b/isbn/9780593336823-L.jpg', true),
  ('The Silent Patient', 'Alex Michaelides', 'Mystery', 2019, 'linear-gradient(145deg, #4f5d70, #253141)', 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg', true),
  ('Gone Girl', 'Gillian Flynn', 'Mystery', 2012, 'linear-gradient(145deg, #61705f, #2e3d31)', 'https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg', true),
  ('And Then There Were None', 'Agatha Christie', 'Mystery', 1939, 'linear-gradient(145deg, #a19383, #50483f)', 'https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg', true),
  ('The Girl with the Dragon Tattoo', 'Stieg Larsson', 'Mystery', 2005, 'linear-gradient(145deg, #729491, #354c50)', 'https://covers.openlibrary.org/b/isbn/9780307454546-L.jpg', true),
  ('The Da Vinci Code', 'Dan Brown', 'Mystery', 2003, 'linear-gradient(145deg, #a16d48, #4f392d)', 'https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg', true),
  ('Big Little Lies', 'Liane Moriarty', 'Mystery', 2014, 'linear-gradient(145deg, #7f9da1, #405c60)', 'https://covers.openlibrary.org/b/isbn/9780425274866-L.jpg', true),
  ('The Thursday Murder Club', 'Richard Osman', 'Mystery', 2020, 'linear-gradient(145deg, #c18a5f, #76513e)', 'https://covers.openlibrary.org/b/isbn/9781984880963-L.jpg', true),
  ('Dune', 'Frank Herbert', 'Sci-Fi', 1965, 'linear-gradient(145deg, #d99855, #854a35)', 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg', true),
  ('The Martian', 'Andy Weir', 'Sci-Fi', 2011, 'linear-gradient(145deg, #ba6547, #653c34)', 'https://covers.openlibrary.org/b/isbn/9780553418026-L.jpg', true),
  ('Neuromancer', 'William Gibson', 'Sci-Fi', 1984, 'linear-gradient(145deg, #3f6662, #182b2c)', 'https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg', true),
  ('Ender''s Game', 'Orson Scott Card', 'Sci-Fi', 1985, 'linear-gradient(145deg, #6f8aa3, #2d4157)', 'https://covers.openlibrary.org/b/isbn/9780812550702-L.jpg', true),
  ('The Handmaid''s Tale', 'Margaret Atwood', 'Sci-Fi', 1985, 'linear-gradient(145deg, #b25849, #5f3031)', 'https://covers.openlibrary.org/b/isbn/9780385490818-L.jpg', true),
  ('The Left Hand of Darkness', 'Ursula K. Le Guin', 'Sci-Fi', 1969, 'linear-gradient(145deg, #8d9da5, #46555c)', 'https://covers.openlibrary.org/b/isbn/9780441478125-L.jpg', true),
  ('Ready Player One', 'Ernest Cline', 'Sci-Fi', 2011, 'linear-gradient(145deg, #d9844a, #70433a)', 'https://covers.openlibrary.org/b/isbn/9780307887436-L.jpg', true),
  ('Sapiens', 'Yuval Noah Harari', 'History', 2011, 'linear-gradient(145deg, #d6a457, #88652d)', 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg', true),
  ('A People''s History of the United States', 'Howard Zinn', 'History', 1980, 'linear-gradient(145deg, #b86855, #573d37)', 'https://covers.openlibrary.org/b/isbn/9780062397344-L.jpg', true),
  ('The Diary of a Young Girl', 'Anne Frank', 'History', 1947, 'linear-gradient(145deg, #bc8f60, #5d4939)', 'https://covers.openlibrary.org/b/isbn/9780553577129-L.jpg', true),
  ('Guns, Germs, and Steel', 'Jared Diamond', 'History', 1997, 'linear-gradient(145deg, #788a6b, #3d4c3a)', 'https://covers.openlibrary.org/b/isbn/9780393317558-L.jpg', true),
  ('The Silk Roads', 'Peter Frankopan', 'History', 2015, 'linear-gradient(145deg, #bd8751, #654837)', 'https://covers.openlibrary.org/b/isbn/9781101912379-L.jpg', true),
  ('The Warmth of Other Suns', 'Isabel Wilkerson', 'History', 2010, 'linear-gradient(145deg, #cf965e, #6b4937)', 'https://covers.openlibrary.org/b/isbn/9780679763888-L.jpg', true),
  ('Atomic Habits', 'James Clear', 'Non-Fiction', 2018, 'linear-gradient(145deg, #d7d2ca, #87827e)', 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', true),
  ('Educated', 'Tara Westover', 'Non-Fiction', 2018, 'linear-gradient(145deg, #5b7a88, #283d49)', 'https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg', true),
  ('Thinking, Fast and Slow', 'Daniel Kahneman', 'Non-Fiction', 2011, 'linear-gradient(145deg, #7a8d8e, #3d4c50)', 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg', true),
  ('The Body Keeps the Score', 'Bessel van der Kolk', 'Non-Fiction', 2014, 'linear-gradient(145deg, #81554c, #3c3030)', 'https://covers.openlibrary.org/b/isbn/9780143127741-L.jpg', true),
  ('Quiet', 'Susan Cain', 'Non-Fiction', 2012, 'linear-gradient(145deg, #a4a9a1, #68716c)', 'https://covers.openlibrary.org/b/isbn/9780307352156-L.jpg', true),
  ('The Psychology of Money', 'Morgan Housel', 'Non-Fiction', 2020, 'linear-gradient(145deg, #c49b60, #68553b)', 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg', true),
  ('The Little Prince', 'Antoine de Saint-Exupery', 'Children', 1943, 'linear-gradient(145deg, #79b5d8, #3f719a)', 'https://covers.openlibrary.org/b/isbn/9780156013925-L.jpg', true),
  ('Charlotte''s Web', 'E.B. White', 'Children', 1952, 'linear-gradient(145deg, #b89265, #705c43)', 'https://covers.openlibrary.org/b/isbn/9780064400558-L.jpg', true),
  ('Matilda', 'Roald Dahl', 'Children', 1988, 'linear-gradient(145deg, #d49a67, #7c523a)', 'https://covers.openlibrary.org/b/isbn/9780142410371-L.jpg', true),
  ('Wonder', 'R.J. Palacio', 'Children', 2012, 'linear-gradient(145deg, #7597a8, #3d5968)', 'https://covers.openlibrary.org/b/isbn/9780375869020-L.jpg', true),
  ('The Phantom Tollbooth', 'Norton Juster', 'Children', 1961, 'linear-gradient(145deg, #dc9d63, #805a3e)', 'https://covers.openlibrary.org/b/isbn/9780394820378-L.jpg', true),
  ('The Chronicles of Narnia', 'C.S. Lewis', 'Children', 1950, 'linear-gradient(145deg, #7695a3, #3d5362)', 'https://covers.openlibrary.org/b/isbn/9780064409391-L.jpg', true),
  ('Naruto, Vol. 1', 'Masashi Kishimoto', 'Manga', 1999, 'linear-gradient(145deg, #ef9f48, #b84632)', 'https://covers.openlibrary.org/b/isbn/9781569319000-L.jpg', true),
  ('One Piece, Vol. 1', 'Eiichiro Oda', 'Manga', 1997, 'linear-gradient(145deg, #e7c54f, #b56d2f)', 'https://covers.openlibrary.org/b/isbn/9781569319017-L.jpg', true),
  ('Attack on Titan, Vol. 1', 'Hajime Isayama', 'Manga', 2009, 'linear-gradient(145deg, #8d7a67, #41403d)', 'https://covers.openlibrary.org/b/isbn/9781612620244-L.jpg', true),
  ('Death Note, Vol. 1', 'Tsugumi Ohba', 'Manga', 2003, 'linear-gradient(145deg, #747977, #262a2c)', 'https://covers.openlibrary.org/b/isbn/9781421501680-L.jpg', true),
  ('Demon Slayer, Vol. 1', 'Koyoharu Gotouge', 'Manga', 2016, 'linear-gradient(145deg, #6f9691, #294b4d)', 'https://covers.openlibrary.org/b/isbn/9781974700523-L.jpg', true),
  ('Tokyo Ghoul, Vol. 1', 'Sui Ishida', 'Manga', 2011, 'linear-gradient(145deg, #576b75, #252e35)', 'https://covers.openlibrary.org/b/isbn/9781421580364-L.jpg', true),
  ('My Hero Academia, Vol. 1', 'Kohei Horikoshi', 'Manga', 2014, 'linear-gradient(145deg, #75a7c6, #3f5d79)', 'https://covers.openlibrary.org/b/isbn/9781421582696-L.jpg', true),
  ('Dragon Ball, Vol. 1', 'Akira Toriyama', 'Manga', 1984, 'linear-gradient(145deg, #e58a42, #9c4931)', 'https://covers.openlibrary.org/b/isbn/9781569319208-L.jpg', true),
  ('Maus I: A Survivor''s Tale', 'Art Spiegelman', 'Comics', 1986, 'linear-gradient(145deg, #8d9898, #4b5558)', 'https://covers.openlibrary.org/b/isbn/9780394747231-L.jpg', true),
  ('Persepolis', 'Marjane Satrapi', 'Comics', 2000, 'linear-gradient(145deg, #7b8583, #394344)', 'https://covers.openlibrary.org/b/isbn/9780375714573-L.jpg', true),
  ('Watchmen', 'Alan Moore', 'Comics', 1986, 'linear-gradient(145deg, #d4b343, #6a4d2b)', 'https://covers.openlibrary.org/b/isbn/9781401245252-L.jpg', true),
  ('The Sandman, Vol. 1', 'Neil Gaiman', 'Comics', 1989, 'linear-gradient(145deg, #737e90, #303640)', 'https://covers.openlibrary.org/b/isbn/9781401225759-L.jpg', true),
  ('Batman: Year One', 'Frank Miller', 'Comics', 1987, 'linear-gradient(145deg, #5f6d75, #293238)', 'https://covers.openlibrary.org/b/isbn/9781401207526-L.jpg', true),
  ('Fun Home', 'Alison Bechdel', 'Comics', 2006, 'linear-gradient(145deg, #9b9b87, #52574e)', 'https://covers.openlibrary.org/b/isbn/9780618871711-L.jpg', true),
  ('Blankets', 'Craig Thompson', 'Comics', 2003, 'linear-gradient(145deg, #7a98a6, #3d5662)', 'https://covers.openlibrary.org/b/isbn/9781891830433-L.jpg', true),
  ('V for Vendetta', 'Alan Moore', 'Comics', 1989, 'linear-gradient(145deg, #be6353, #5c3031)', 'https://covers.openlibrary.org/b/isbn/9781401207922-L.jpg', true)
on conflict (title, author) do update set
  genre = excluded.genre,
  publication_year = excluded.publication_year,
  cover_gradient = excluded.cover_gradient,
  cover_url = excluded.cover_url,
  available = excluded.available;
