import { Movie } from './tmdb';

export type Direction = 'left' | 'right';

/** Movie id to swipe direction: right is a like, left is a pass. */
export type Ratings = Record<string, Direction>;

/** Adds a rating. The first swipe on a movie wins, so a repeated swipe changes nothing. */
export function rate(ratings: Ratings, movieId: number, direction: Direction): Ratings {
  return movieId in ratings ? ratings : { ...ratings, [movieId]: direction };
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  ratings: Ratings;
}

// Made-up profiles for the demo
const mockUsers: Omit<User, 'ratings'>[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: '👩‍💼'
  },
  {
    id: '2',
    name: 'Mike Johnson',
    avatar: '👨‍💻'
  },
  {
    id: '3',
    name: 'Alex Rivera',
    avatar: '🧑‍🎨'
  },
  {
    id: '4',
    name: 'Priya Nair',
    avatar: '👩‍🔬'
  }
];

/** Percentage of the movies both people rated on which they agree. */
export function calculateMatchPercentage(mine: Ratings, theirs: Ratings): number {
  const shared = Object.keys(mine).filter(id => id in theirs);
  if (shared.length === 0) return 0;

  const agreed = shared.filter(id => mine[id] === theirs[id]);
  return Math.round((agreed.length / shared.length) * 100);
}

// Give each made-up profile a random like or pass for every movie
export function generateMockUserPreferences(allMovies: Movie[]): User[] {
  return mockUsers.map(user => ({
    ...user,
    ratings: Object.fromEntries(
      allMovies.map(movie => [movie.id, Math.random() > 0.5 ? 'right' : 'left'])
    )
  }));
}
