const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

export interface TMDBResponse {
  results: Movie[];
  page: number;
  total_pages: number;
}

async function fetchPopularPage(page: number): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`,
    { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) }
  );

  if (!response.ok) {
    throw new Error(`TMDB responded with ${response.status}`);
  }

  const data: TMDBResponse = await response.json();
  return data.results;
}

/** The first three pages (about 60 movies), or an empty list if TMDB fails. */
export async function getPopularMovies(): Promise<Movie[]> {
  try {
    const pages = await Promise.all([1, 2, 3].map(fetchPopularPage));
    // The ranking can shift between requests, so a movie can appear on two pages.
    return [...new Map(pages.flat().map(movie => [movie.id, movie])).values()];
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

export function getImageUrl(path: string | null, size: string = 'w500'): string {
  if (!path) return '/placeholder-movie.svg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}