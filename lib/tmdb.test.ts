import { afterEach, expect, test, vi } from 'vitest';
import { getPopularMovies } from './tmdb';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('loads one page of movies', async () => {
  const fetch = vi.fn(async () => Response.json({ results: [{ id: 1 }, { id: 2 }] }));
  vi.stubGlobal('fetch', fetch);
  expect((await getPopularMovies()).map(movie => movie.id)).toEqual([1, 2]);
  expect(fetch).toHaveBeenCalledOnce();
});

test('returns no movies when TMDB rejects the request', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubGlobal('fetch', async () => new Response('{}', { status: 401 }));
  expect(await getPopularMovies()).toEqual([]);
  expect(log).toHaveBeenCalledOnce();
});
