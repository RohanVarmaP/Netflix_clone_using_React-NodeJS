import React, { useEffect, useState } from "react";
import { Link } from "react-router";

type props = {
  movieTitleList: string[];
};

type movieType = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  softcore: boolean;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

const RecommendedMovies = ({ movieTitleList }: props) => {
  const [movie, setMovie] = useState<movieType[]>([]);
  const [loading, setLoading] = useState(false);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmOGJhMWY3MDlmMDMyOGE5Mjg4MmJlYjg2MDM4NjAwNSIsIm5iZiI6MTc5NzQ5MDczNS43MTUwMDAyLCJzdWIiOiI2YjIzODgyZmM4NjEzZDI4NzUxZmQxNjEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Q_CkKqIgidmzBCGVsCx9zNKCdaCZaPi3zIA5CMUD6IM",
    },
  };

  const fetchMovieByTitle = async (title: string) => {
    const encodedTitle = encodeURIComponent(title);
    const URL = `https://api.themoviedb.org/3/search/movie?query=${encodedTitle}&include_adult=false&language=en-US&page=1`;

    try {
      const response = await fetch(URL, options);
      const data = await response.json();
      return data.results?.[0] || null;
    } catch (error) {
      console.log("Error while fetching Movie: ", error);
      return null;
    }
  };

  useEffect(() => {
    const loadmovies = async () => {
      setLoading(true);
      const results = await Promise.all(
        movieTitleList.map((title) => fetchMovieByTitle(title)),
      );
      setMovie(results.filter(Boolean));
      setLoading(false);
    };
    if (movieTitleList?.length) {
      loadmovies();
    }
  }, [movieTitleList]);

  return (
    <div>
      {loading && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            {/* Loading Spinner */}
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-600 border-t-red-500"></div>

            <p className="text-lg font-semibold text-white">
              Generating your movie recommendations By Titles...
            </p>

            <p className="text-sm text-gray-400">Finding movies you'll love!</p>
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {movie.map((movie) => (
          <Link
            to={`/movies/${movie.id}`}
            key={movie.id}
            className="bg-[#232323] rounded-lg overflow-hidden"
          >
            {movie.backdrop_path ? (
              <img
                src={`https://image.tmdb.org/t/p/original/${movie?.backdrop_path}`}
                className="w-full h-48 object-cover"
              />
            ) : (
              <>No image</>
            )}
            <div className="p-2">
              <h3 className="text-sm font-semibold text-white truncate">
                {movie.title}
              </h3>
              <p className="text-xs text-gray-400">
                {movie.release_date ? movie.release_date.slice(0, 4) : "N/A"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecommendedMovies;
