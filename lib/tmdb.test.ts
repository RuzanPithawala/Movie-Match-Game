import { afterEach, expect, test, vi } from 'vitest';
import { getPopularMovies } from './tmdb';

/** Stands in for TMDB: each page lists the given movie ids, or fails with a status code. */
function stubTmdb(pages: Record<string, number[] | number>) {
  vi.stubGlobal('fetch', async (url: string) => {
    const page = pages[new URL(url).searchParams.get('page')!];
    return typeof page === 'number'
      ? new Response('{}', { status: page })
      : Response.json({ results: page.map(id => ({ id })) });
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('combines three pages and drops movies listed on more than one', async () => {
  stubTmdb({ 1: [1, 2], 2: [2, 3], 3: [4] });
  expect((await getPopularMovies()).map(movie => movie.id)).toEqual([1, 2, 3, 4]);
});

test('returns no movies when TMDB rejects a request', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  stubTmdb({ 1: [1], 2: 401, 3: [3] });
  expect(await getPopularMovies()).toEqual([]);
  expect(log).toHaveBeenCalledOnce();
});
