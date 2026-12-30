"use client";

import { MovieType } from "@/data/MovieType";
import { useEffect, useState } from "react";
import { Star, Ticket, CalendarDays, ArrowRight } from "lucide-react";

export default function HeaderCard() {
  const [movie, setMovie] = useState<MovieType>();

  useEffect(() => {
    const getMovies = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3NzkxZGVkOGQyOTFhNWExYTllYTAzNWU3YTUzNDU3MyIsIm5iZiI6MTc5Nzk5MTkzNS40NjUsInN1YiI6IjZiMmIyZGZmMDFiYmNlYjFjZWJjNjc2MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0np3ixMpI4sMS1rxlEXizJNFVETR5swnuBUbBS2W1I0",
        },
      };

      try {
        const movieData = await fetch(
          "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
          options,
        ).then((res) => res.json());

        setMovie(movieData.results[0]);
      } catch (error) {
        console.log(error);
      }
    };

    getMovies();
  }, []);

  return (
    <div className="px-10 py-8">
      {movie ? (
        <div className="relative min-h-175 rounded-[28px] bg-black">
          <img
            className="absolute w-full h-full object-cover"
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
          />

          <div className="absolute from-black " />

          <div className="absolute from-black " />

          <div className="relative z-10 min-h-175 flex flex-col justify-center px-8 md:px-16 py-12">
            <p className="text-white text-[12px] font-semibold tracking-[3px] mb-6">
              <span className="">━━</span> FEATURED SCREENING
            </p>

            <h1 className="text-white text-[72px] font-black max-w-162.5 ">
              {movie.title}
            </h1>

            <div className="flex items-center gap-4 mb-5 text-white">
              <Star className="w-3.5 h-3.5 fill-white" />

              <span className="font-bold">{movie.vote_average}</span>

              <span className="text-gray-400">|</span>

              <span className="text-[#d4d4d8]">{movie.release_date}</span>
            </div>

            <p className="text-[#d4d4d8] text-[14px] max-w-175 mb-9 font-normal">
              {movie.overview}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="flex items-center gap-3 bg-[#82181A] hover:bg-red-900 text-white px-8 py-5 rounded-xl font-semibold transition">
                <Ticket className="w-5 h-5" />
                Get tickets
                <ArrowRight className="w-5 h-5" />
              </button>

              <button className="flex items-center gap-3 border border-white text-white px-8 py-5 rounded-xl font-semibold ">
                <CalendarDays className="w-5 h-5" />
                Browse lineup
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-175 rounded-[28px] bg-muted animate-pulse" />
      )}
    </div>
  );
}
