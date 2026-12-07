# 🎬 Movie Match Game

Swipe through popular movies from TMDB, then see a demo of match scoring. Built with Next.js 15.

[Live site](https://movie-match-game.vercel.app)

![A movie card with pass and like buttons](docs/screenshot.png)

## ✨ Features

- **Swiping** - Drag the card, use the buttons, or press the left and right arrow keys
- **Popular movies** - About 60 titles from The Movie Database (TMDB), refreshed hourly
- **Match demo** - Scores your ratings against four made-up profiles (see below)
- **Server-side API key** - TMDB is only called from the server, so the key never reaches the browser

## 🤝 How matching works

Each swipe is stored as a like or a pass. To compare two people, the app takes the movies both have rated and returns the percentage on which they agree. A shared pass counts as much as a shared like, and movies only one person rated are ignored.

The four profiles are made up and rate every movie at random, so the percentages are only a demo of the calculation. There are no accounts or real users yet.

The scoring and swipe rules are in [`lib/matchCalculator.ts`](lib/matchCalculator.ts).

## 🚀 Tech stack

- **Next.js 15** (App Router, Turbopack) and **TypeScript**
- **Tailwind CSS 4** for styling, **Framer Motion** for animation, **Lucide React** for icons
- **Vitest** for tests, **GitHub Actions** for CI

## 📦 Setup

You need Node.js 22 (22.12 or later) and a free [TMDB API key](https://www.themoviedb.org/settings/api).

```bash
git clone https://github.com/RuzanPithawala/Movie-Match-Game.git
cd Movie-Match-Game
npm install
```

Create `.env.local` with your key (the v3 "API Key", not the read access token):

```bash
TMDB_API_KEY=your_api_key_here
```

Start the development server and open http://localhost:3000:

```bash
npm run dev
```

## ✅ Checks

CI runs these on every pull request:

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.
