import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router';
import {Play} from 'lucide-react'

type movieDataType = {
    adult: boolean;
    backdrop_path: string;
    belongs_to_collection: {backdrop_path:string, id:number, name:string, poster_path:string}[];
    budget: number;
    genres: { id: number; name: string }[];
    homepage: string;
    id: number;
    imdb_id: string;
    origin_country: string[];
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    production_companies: { id: number; logo_path: string; name: string; origin_country: string }[];
    production_countries: { iso_3166_1: string; name: string }[];
    release_date: string;
    revenue: number;
    runtime: number;
    softcore: boolean;
    spoken_languages: { iso_639_1: string; name: string }[];
    status: string;
    tagline: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
};

type movieRecommendationType = {
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    id: number;
    title:string;
    original_language: string;
    original_title:string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    softcore: boolean;
    video: boolean;
    vote_average: number;
    vote_count: number;
    media_type: string;
};

type movieVideoType = {
      iso_639_1: string;
      iso_3166_1: string;
      name: string;
      key: string;
      site: string;
      size: number;
      type: string;
      official: boolean;
      id: string;
      published_at: string;
    }

const MoviePage = () => {
    const movieId = useParams().id;
    const [movieData, setMovieData] = React.useState<movieDataType | null>(null);
    const [recommendations, setRecommendations] = React.useState<movieRecommendationType[]>([]);
    const [trailerKey, setTrailerKey] = React.useState<string | null>(null);

    const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmOGJhMWY3MDlmMDMyOGE5Mjg4MmJlYjg2MDM4NjAwNSIsIm5iZiI6MTc5NzQ5MDczNS43MTUwMDAyLCJzdWIiOiI2YjIzODgyZmM4NjEzZDI4NzUxZmQxNjEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Q_CkKqIgidmzBCGVsCx9zNKCdaCZaPi3zIA5CMUD6IM'
    }
    };
    useEffect(()=>{
            fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`, options)
            .then(res => res.json())
            .then(res => {
                if(res) {
                    setMovieData(res);
                }
            })
            .catch(err => console.error(err));
            fetch(`https://api.themoviedb.org/3/movie/${movieId}/recommendations?language=en-US&page=1`, options)
            .then(res => res.json())
            .then(res => {
                if(res) {
                    setRecommendations(res.results);
                }
            })
            .catch(err => console.error(err));
            fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, options)
            .then(res => res.json())
            .then(res => {
                const trailer = res.results?.find(
                    (video: movieVideoType) =>
                        video.type === 'Trailer' && video.site === 'YouTube'
                );
                setTrailerKey(trailer?.key ?? null);
            })
            .catch(err => console.error(err));
    },[movieId])
    if(!movieData) {
        return (
        <div className='flex items-center justify-center h-screen text-white'>
            <span className='text-lg text-red-500'>Loading...</span>
        </div>);
    }
    // console.log(movieData);
  return (
    <div className='min-h-screen bg-[#181818] text-white'>
        <div
            className="relative w-full h-[60vh] overflow-hidden bg-cover bg-center"
            style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${movieData?.backdrop_path})`,backgroundSize: 'cover', 
                backgroundPosition: 'center', 
                backgroundRepeat: 'no-repeat'
            }}
            >
            <div className='absolute inset-0 bg-linear-to-t from-[#181818] via-transparent to-transparent'>
            </div>
            <div className="relative z-10 flex items-end p-8 gap-8">
                <img
                src={`https://image.tmdb.org/t/p/w500${movieData?.poster_path}`}
                alt={movieData?.title}
                className="rounded-lg shadow-lg w-48 hidden md:block"
                />
                <div>
                    <h1 className="text-4xl font-bold mb-2">{movieData?.title}</h1>
                    <div className="flex items-center gap-4 text-sm  mb-4">
                        <span>⭐{movieData?.vote_average?.toFixed(1)}</span>
                        <span>{movieData?.release_date}</span>
                        <span>{movieData?.runtime} min</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {movieData.genres?.map((genre:{ id: number; name: string })=>(
                            <span key={genre.id}
                            className="bg-gray-800 py-3 px-4 rounded-full text-sm">{genre.name}</span>
                        ))}
                    </div>
                    <p className="text-gray-300 max-w-2xl">{movieData?.overview}</p>
                    <Link to={trailerKey ? `https://www.youtube.com/watch?v=${trailerKey}` : '#'} target="_blank" rel="noopener noreferrer">
                        <button className="bg-[#e50914] hover:bg-red-700 text-white flex items-center px-3 py-4 rounded-full cursor-pointer text-sm md:text-base mt-2 md:mt-4">
                            <Play className="mr-2 w-4 h-5 md:w-5 md:h-5" />
                            Watch now
                        </button>
                    </Link>
                </div>
            </div>
        </div>
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-4">Details</h2>
            <div className="bg-[#232323] rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                    <ul className="text-grey-300 space-y-3">
                        <li><span className="font-semibold text-white">Status: </span><span className="ml-2">{movieData?.status}</span></li>
                        <li><span className="font-semibold text-white">Release Date: </span><span>{movieData?.release_date}</span></li>
                        <li><span className="font-semibold text-white">Original Language: </span><span>{movieData?.original_language?.toLocaleUpperCase()}</span></li>
                        <li><span className="font-semibold text-white">Budget: </span><span>{movieData.budget ? `$${movieData.budget.toLocaleString()}` : 'N/A'}</span></li>
                        <li><span className="font-semibold text-white">Revenue: </span><span>{movieData.revenue ? `$${movieData.revenue.toLocaleString()}` : 'N/A'}</span></li>
                        <li><span className="font-semibold text-white">Production Company: </span>
                        <span>{movieData.production_companies && movieData.production_companies.length > 0 
                        ? movieData.production_companies.map((company:{ id: number; logo_path: string; name: string; origin_country: string })=>(
                            company.name
                        )).join(', ')
                        : 'N/A'}</span></li>
                        <li><span className="font-semibold text-white">Production Country: </span>
                        <span>{movieData.production_countries && movieData.production_countries.length > 0 
                        ? movieData.production_countries.map((country:{ iso_3166_1: string; name: string })=>(
                            country.name
                        )).join(', ')
                        : 'N/A'}</span></li>
                        <li><span className="font-semibold text-white">Spoken Languages: </span>
                        <span>{movieData.spoken_languages && movieData.spoken_languages.length > 0 
                        ? movieData.spoken_languages.map((language:{ iso_639_1: string; name: string })=>(
                            language.name
                        )).join(', ')
                        : 'N/A'}</span></li>
                    </ul>
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-white mb-2">Tagline</h3>
                    <p className="text-gray-400 italic mb-6">{movieData.tagline ? movieData.tagline : 'N/A'}</p>
                    <h3 className="font-semibold text-white mb-2">OverView</h3>
                    <p className="text-gray-300 mb-6">{movieData.overview ? movieData.overview : 'N/A'}</p>
                </div>
            </div>
        </div>
        {recommendations.length > 0 && (
            <div className="p-8">
                <h2 className="text-2xl font-semibold mb-4">You might also Like</h2>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {recommendations.slice(0,10).map((rec:movieRecommendationType)=>(
                        <div key={rec.id} className="bg-[#232323] rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                            <Link to={`/movies/${rec.id}`}>
                                <img src={`https://image.tmdb.org/t/p/w500${rec.poster_path}`} alt={rec.title} className="w-full h-48 object-cover"/>
                                <div className="p-4">
                                    <h3 className="font-semibold text-sm">{rec.title}</h3>
                                    <span className="text-gray-400 text-xs">{rec.release_date.slice(0,4)}</span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        )}
    </div>
  )
}

export default MoviePage

