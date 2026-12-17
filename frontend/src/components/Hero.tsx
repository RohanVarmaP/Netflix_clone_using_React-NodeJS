import React, { useEffect } from 'react';
// import moviebackground from '../assets/moviebackground.jpg';
import {Bookmark, Play} from 'lucide-react';
import {Link} from 'react-router';

const Hero = () => {
  const [movie, setMovie] =React.useState<any>(null);
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmOGJhMWY3MDlmMDMyOGE5Mjg4MmJlYjg2MDM4NjAwNSIsIm5iZiI6MTc5NzQ5MDczNS43MTUwMDAyLCJzdWIiOiI2YjIzODgyZmM4NjEzZDI4NzUxZmQxNjEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Q_CkKqIgidmzBCGVsCx9zNKCdaCZaPi3zIA5CMUD6IM'
    }
  };

  useEffect(()=>{
    fetch('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1', options)
    .then(res => res.json())
    .then(res => {
      if(res.results && res.results.length > 0) {
        const randomIndex = Math.floor(Math.random() * res.results.length);
        setMovie(res.results[randomIndex]);
      }
    })
    .catch(err => console.error(err));
  },[])

  if(!movie) {
    return (<p className='text-white'>Loading...</p>);
  }
  return (
<div className="text-white relative w-full h-120 md:h-150 overflow-hidden rounded-2xl">

  <img
    src={`https://image.tmdb.org/t/p/original/${movie?.backdrop_path}`}
    className="absolute inset-0 w-full h-full object-fill"
    alt="Hero background"
  />
  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>

  {/* Buttons */}
  <div className="flex space-x-2 md:space-x-4 absolute bottom-3 left-4 md:bottom-8 md:left-10 font-medium">

    <button className="bg-white hover:bg-gray-200 text-[#e50914] flex items-center px-3 py-4 rounded-full cursor-pointer text-sm md:text-base">
      <Bookmark className="mr-2 w-4 h-5 md:w-5 md:h-5" />
      Save for later
    </button>
    <Link to={`/movies/${movie?.id}`}>
      <button className="bg-[#e50914] hover:bg-red-700 text-white flex items-center px-3 py-4 rounded-full cursor-pointer text-sm md:text-base">
        <Play className="mr-2 w-4 h-5 md:w-5 md:h-5" />
        Watch now
      </button>
    </Link>
  </div>
</div>
  )
}

export default Hero
