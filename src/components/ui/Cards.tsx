import { GenresType, MovieType } from "@/data/MovieType";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Cards() {
  const [genres, setGenres] = useState<GenresType[]>([]);
  const [movies, setMovies] = useState<MovieType[]>([]);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NzkxZGVkOGQyOTFhNWExYTllYTAzNWU3YTUzNDU3MyIsIm5iZiI6MTc5Nzk5MTkzNS40NjUsInN1YiI6IjZiMmIyZGZmMDFiYmNlYjFjZWJjNjc2MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0np3ixMpI4sMS1rxlEXizJNFVETR5swnuBUbBS2W1I0",
    },
  };
  const exactGenre = genres.filter((genres) =>
    movies.genre_ids.includes(genres.id),
  );
  useEffect(() => {
    const getMovies = async () => {
      const movieData = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        options,
      ).then((res) => res.json());
      console.log("Data", movieData);
      setMovies(movieData.results);
    };
    const getGenres = async () => {
      const GenreData = await fetch(
        "https://api.themoviedb.org/3/genre/movie/list?language=en",
        options,
      ).then((res) => res.json());
      console.log("genre data", GenreData);
      setGenres(GenreData.genres);
    };
    getGenres();
    getMovies();
  }, []);

  return (
    <div className="flex flex-wrap gap-5 px-25">
      {movies.map((movie) => {
        return (
          <Link href={`/detail/${movie.id}`} key={movie.id}>
            <div className="w-56.75 h-111.25">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
              />
              <div>
                <h1 className="font-semibold text-[16px]">{movie.title}</h1>
              </div>
            </div>
            <div>
              {exactGenre.genre_ids.map((genre) => {
                return <div>{genre.name}</div>;
              })}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
