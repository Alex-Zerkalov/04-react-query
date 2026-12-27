export interface Movie {
  id: number;
  // TMDB повертає null, якщо зображення немає
  poster_path: string | null;
  backdrop_path: string | null;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
}
