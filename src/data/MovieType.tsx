export type MovieType = {
  id: number;
  adult: boolean;
  backdrop_path: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore: boolean;
  title: string;
  video: false;
  vote_average: number;
  vote_count: number;
  runtime: number;
  genres: number;
};

export type GenresType = {
  id: number;
  name: string;
};
