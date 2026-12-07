import { connection } from 'next/server';
import { getPopularMovies } from '@/lib/tmdb';
import MovieStack from '@/components/MovieStack';

export default async function Home() {
  // Render per request, so a TMDB failure during a build is never deployed as the page.
  await connection();
  const movies = await getPopularMovies();

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🎬 Movie Match Game
          </h1>
          <p className="text-xl text-gray-300">
            Swipe or use the arrow keys: right to like, left to pass
          </p>
        </div>

        {/* Movie Stack */}
        <div className="flex-1 flex items-start justify-center">
          {movies.length > 0 ? (
            <MovieStack initialMovies={movies} />
          ) : (
            <p role="alert" className="text-xl text-white">
              Couldn&apos;t load movies right now.{' '}
              <a href="" className="underline">Try again</a>
            </p>
          )}
        </div>

        <footer className="mt-12 text-center text-sm text-gray-400">
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </footer>
      </div>
    </main>
  );
}