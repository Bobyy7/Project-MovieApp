import { Movies } from "@/data/MovieData";
import { MoviesData } from "@/data/MovieDatatype";
export function Card({ movie }: { movie: MoviesData }) {
  return <div>{movie.title}</div>;
}
