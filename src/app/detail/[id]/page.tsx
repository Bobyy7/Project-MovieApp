"use client";
import { MovieType } from "@/data/MovieType";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import Link from "next/link";

const Detail = () => {
  const params = useParams();
  const [movie, setMovie] = useState<MovieType>();
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NzkxZGVkOGQyOTFhNWExYTllYTAzNWU3YTUzNDU3MyIsIm5iZiI6MTc5Nzk5MTkzNS40NjUsInN1YiI6IjZiMmIyZGZmMDFiYmNlYjFjZWJjNjc2MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0np3ixMpI4sMS1rxlEXizJNFVETR5swnuBUbBS2W1I0",
    },
  };
  useEffect(() => {
    const getMovie = async () => {
      if (params.id) {
        const movieData = await fetch(
          `https://api.themoviedb.org/3/movie/${params.id}?language=en-US`,
          options,
        ).then((res) => res.json());
        console.log("movie data", movieData);
        setMovie(movieData);
      }
    };
    getMovie();
  }, [params]);

  return (
    <div>
      <Link href={`/`}>Back to the main Page</Link>
      <img
        src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path}`}
        alt=""
      />
      <div className="flex">
        <img
          src={`https://image.tmdb.org/t/p/w200${movie?.poster_path}`}
          alt=""
        />
        <div className="flex flex-col">
          <h1 className="text-4xl">{movie?.title}</h1>
          <div className="flex gap-10">
            <p>{movie?.vote_average}</p>
            <p className="flex gap-2">
              <Clock className="w-4" />
              {`${movie?.runtime} min`}
            </p>
            <p></p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Detail;
