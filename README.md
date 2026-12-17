# Bensel Book Borrowing

This is a book borrowing website that I made for my classmate. I wanted to help them, and at the same time, I wanted to gain more experience in web development.

I enjoy programming, so I decided to turn this idea into a real project. The website lets people browse a collection of books, search for titles, filter them by genre, view their covers, and borrow a book through a simple confirmation screen.

## What I Built

The project is a responsive React website with a clean library-style design. It has a collection of 70 books, including novels, manga, comics, and other reading materials.

Some of the features are:

- A responsive layout for desktop, tablet, and mobile screens
- Search by title, author, or genre
- Genre filters for Fiction, Fantasy, Romance, Mystery, Sci-Fi, History, Non-Fiction, Children, Manga, and Comics
- Real book cover images
- Availability status for every book
- A grid-style book collection
- A borrow confirmation dialog
- Borrowing information saved in the browser
- Supabase support for database-backed book records

## Why I Made It

I made this project mainly to help my classmate, but I also wanted to improve my skills in web development. Building it helped me practice React, Vite, JavaScript, CSS, environment variables, Supabase, and working with a real data collection.

I also wanted the project to look professional, not just work. I focused on the layout, spacing, colors, responsive behavior, and the overall user experience.

## Tools I Used

- React 19
- Vite
- JavaScript and JSX
- CSS
- Supabase
- Open Library cover images

## Running the Project

You need Node.js and npm installed on your computer.

First, install the project dependencies:

```bash
npm install
```

Then, copy the environment example:

```bash
cp .env.example .env
```

Add your Supabase information to `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Start the development server:

```bash
npm run dev
```

Vite will show the local address in the terminal. Open that address in your browser.

## Using Supabase

The website already has a built-in catalog, so it can still display books without Supabase. If you want to connect it to a database, open `supabase/complete_setup.sql` and run it in the Supabase SQL Editor.

The setup script:

- Creates the `books` table
- Adds the cover image column
- Enables public reading access
- Inserts the full book collection

I recommend using `supabase/complete_setup.sql` when setting up a new database. The migration files are for making smaller database changes over time.

## Commands

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
```

## Project Files

```text
src/
  App.jsx       Main React interface
  catalog.js    Built-in book catalog and database merge logic
  main.jsx      React entry point

supabase/
  complete_setup.sql
  seed.sql
  migrations/

styles.css      Website styling
.env.example    Environment variable template
vite.config.js  Vite configuration
```

## How Borrowing Works

When you click **Borrow this book**, the website opens a confirmation dialog. After confirming, the book is marked as borrowed on that browser.

I saved this state in `localStorage` so the borrowing example works without a login system. For a real library application, I would connect this feature to authenticated users and store the borrowing records in a protected database table.

## A Note About the Environment File

Do not upload your `.env` file to GitHub. It contains your local project settings and should stay private.

The Supabase publishable key is meant to be used by a client application, but private keys and service-role keys should never be placed in the frontend.

## Final Note

This project is mainly for learning and educational purposes. I made it because I wanted to help my classmate and become a better web developer through practice.
