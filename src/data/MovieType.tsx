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
  genre_ids: number[];
  genres: GenresType[];
};

export type GenresType = {
  id: number;
  name: string;
};
export type TrailerType = {
  id: number;
  title: string;
  type: string;
  key: string;
};
