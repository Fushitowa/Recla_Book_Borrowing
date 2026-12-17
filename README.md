# Bensel Book Borrowing

Bensel Book Borrowing is a responsive web application for browsing and borrowing books from a community library collection.

## About the Project

I created this project for my classmates because I wanted to help them while gaining more experience in web development. As someone who loves programming, I enjoy turning ideas into practical applications and learning new skills through hands-on projects.

The application presents a polished catalog of novels, manga, comics, and other reading materials. It includes search, genre filters, real cover artwork, availability information, and a borrowing interaction designed for a professional user experience.

## Features

- Responsive React and Vite interface
- 70-book catalog across multiple genres
- Real book cover artwork sourced from Open Library
- Search by title, author, or genre
- Genre-based filtering
- Grid-style book display
- Availability status for each title
- Borrow confirmation dialog
- Borrowing state saved in the browser
- Automatic fallback catalog when Supabase has not yet been seeded
- Supabase integration for database-backed book records

## Technology

- React 19
- Vite
- JavaScript and JSX
- CSS
- Supabase
- Open Library cover images

## Getting Started

### Requirements

- Node.js 18 or newer
- npm
- A Supabase project, optional for database-backed records

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Fushitowa/Recla_Book_Borrowing.git
   cd Recla_Book_Borrowing
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

4. Add your Supabase project values to `.env`:

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local address shown by Vite in your browser.

## Supabase Setup

The application can display its built-in catalog without a database connection. To use Supabase records, run the SQL in `supabase/complete_setup.sql` in the Supabase SQL Editor.

The setup script:

- Creates the `books` table if it does not exist
- Adds the `cover_url` column
- Enables public read access through Row Level Security
- Inserts and updates the full book catalog

For a new database, `supabase/complete_setup.sql` is the recommended setup file. The files in `supabase/migrations/` are intended for incremental schema changes.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
src/
  App.jsx          Main React application and interface
  catalog.js       Built-in catalog and database merge logic
  main.jsx         React entry point
supabase/
  complete_setup.sql
  seed.sql
  migrations/
styles.css         Application styling
.env.example       Environment variable template
vite.config.js     Vite and React configuration
```

## Borrowing Behavior

The borrowing dialog records selections in the browser's `localStorage`. This provides a simple demonstration of borrowing behavior without requiring authentication or a backend write policy.

For a production library, borrowing records should be stored in a protected database table and connected to authenticated users.

## Environment and Security

Never commit `.env` or real private credentials. The Supabase publishable key is intended for client-side use, but service-role keys and other private credentials must remain on a secure server and never be added to this project.

## License

This project is intended for educational and portfolio purposes.
