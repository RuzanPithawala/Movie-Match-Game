import { describe, expect, test } from 'vitest';
import { calculateMatchPercentage, generateMockUserPreferences, rate } from './matchCalculator';
import type { Movie } from './tmdb';

describe('rate', () => {
  test('records a like and a pass by movie id', () => {
    expect(rate(rate({}, 1, 'right'), 2, 'left')).toEqual({ 1: 'right', 2: 'left' });
  });

  test('keeps the first rating when a movie is swiped twice', () => {
    expect(rate({ 1: 'right' }, 1, 'left')).toEqual({ 1: 'right' });
  });
});

describe('calculateMatchPercentage', () => {
  test('counts shared passes as agreement, not only shared likes', () => {
    expect(calculateMatchPercentage({ 1: 'left', 2: 'left' }, { 1: 'left', 2: 'left' })).toBe(100);
  });

  test('counts a like against a pass as disagreement', () => {
    expect(calculateMatchPercentage(
      { 1: 'right', 2: 'left', 3: 'right' },
      { 1: 'right', 2: 'left', 3: 'left' },
    )).toBe(67);
  });

  test('ignores movies only one person rated', () => {
    expect(calculateMatchPercentage({ 1: 'right' }, { 1: 'right', 2: 'right', 3: 'left' })).toBe(100);
  });

  test('is 0 when no movie was rated by both', () => {
    expect(calculateMatchPercentage({ 1: 'right' }, { 2: 'right' })).toBe(0);
  });
});

test('demo profiles rate every movie, not just the start of the list', () => {
  const movies = Array.from({ length: 60 }, (_, i) => ({ id: i + 1 }) as Movie);
  for (const user of generateMockUserPreferences(movies)) {
    expect(Object.keys(user.ratings)).toHaveLength(60);
  }
});
