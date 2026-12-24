import { MovieType } from "@/data/MovieType";
import { useEffect, useState } from "react";

export default function HeaderCard() {
  const [movies, setMovies] = useState<MovieType[]>([]);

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

      const movieData = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        options,
      ).then((res) => res.json());
      console.log("Data", movieData);
      setMovies(movieData.results);
    };
  }, []);

  return <div></div>;
}
