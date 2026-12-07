import { expect, test } from 'vitest';
import { rate } from './matchCalculator';

test('records a like and a pass by movie id', () => {
  expect(rate(rate({}, 1, 'right'), 2, 'left')).toEqual({ 1: 'right', 2: 'left' });
});

test('keeps the first rating when a movie is swiped twice', () => {
  expect(rate({ 1: 'right' }, 1, 'left')).toEqual({ 1: 'right' });
});
