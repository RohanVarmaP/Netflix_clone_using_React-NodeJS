import React, { useEffect } from 'react'
import { useParams } from 'react-router';
import {Play} from 'lucide-react'

const MoviePage = () => {
    const movieId = useParams().id;
    const [movieData, setMovieData] = React.useState<any>(null);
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
    },[])
    if(!movieData) {
        return (
        <div className='flex items-center justify-center h-screen text-white'>
            <span className='text-lg text-red-500'>Loading...</span>
        </div>);
    }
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
            <div className='absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent'>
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
                        <span class>⭐{movieData?.vote_average?.toFixed(1)}</span>
                        <span>{movieData?.release_date}</span>
                        <span>{movieData?.runtime} min</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {movieData.genres?.map((genre:any)=>(
                            <span key={genre.id}
                            className="bg-gray-800 py-3 px-4 rounded-full text-sm">{genre.name}</span>
                        ))}
                    </div>
                    <p className="text-gray-300 max-w-2xl">{movieData?.overview}</p>
                        <button className="bg-[#e50914] hover:bg-red-700 text-white flex items-center px-3 py-4 rounded-full cursor-pointer text-sm md:text-base mt-2 md:mt-4">
                            <Play className="mr-2 w-4 h-5 md:w-5 md:h-5" />
                            Watch now
                        </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default MoviePage

