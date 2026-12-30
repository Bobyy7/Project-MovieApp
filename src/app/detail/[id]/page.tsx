"use client";
import { MovieType, TrailerType } from "@/data/MovieType";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { TrailerDialog } from "@/components/ui/TrailerDialog";

const Detail = () => {
  const params = useParams();
  const [movie, setMovie] = useState<MovieType>();
  const [trailer, setTrailer] = useState();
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
        const trailerData = await fetch(
          `https://api.themoviedb.org/3/movie/${params.id}/videos?language=en-US`,
          options,
        ).then((res) => res.json());

        console.log("movie data", movieData);

        const foundTrailer = trailerData.results.find(
          (trailer: TrailerType) => trailer.type === "Trailer",
        );
        console.log("found trailer", foundTrailer);
        setTrailer(foundTrailer);

        console.log("trailer data ", trailerData);
        setMovie(movieData);
      }
    };
    getMovie();
  }, [params]);

  return (
    <div>
      <Link href={`/`} className="flex gap-2">
        <ArrowLeft className="w-4" /> Back to the main Page
      </Link>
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
          <div className="flex flex-wrap gap-2 my-2">
            {movie?.genres.map((genre) => (
              <span key={genre.id}>{genre.name} </span>
            ))}
          </div>
        </div>
      </div>
      <TrailerDialog trailer={trailer} />
    </div>
  );
};
export default Detail;
