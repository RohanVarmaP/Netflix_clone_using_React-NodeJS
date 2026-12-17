import React, { useEffect } from 'react'
// import movie_poster from '../assets/movie_poster.jpg'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper/modules';
import {Link} from 'react-router';

// type dataType = {
//   id: number;
//   title: string;
//   desc: string;
//   imageUrl: string;
// };
type listDataType = {
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    softcore: boolean;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
};
type CardListProps = {
  title: string;
  category: string;
};

const CardList = ({title, category}: CardListProps) => {
    const [listData,setListdata] = React.useState<listDataType[]>([]);
    const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmOGJhMWY3MDlmMDMyOGE5Mjg4MmJlYjg2MDM4NjAwNSIsIm5iZiI6MTc5NzQ5MDczNS43MTUwMDAyLCJzdWIiOiI2YjIzODgyZmM4NjEzZDI4NzUxZmQxNjEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Q_CkKqIgidmzBCGVsCx9zNKCdaCZaPi3zIA5CMUD6IM'
    }
    };

    useEffect(()=>{
        fetch(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
        .then(res => res.json())
        .then(res => {
            if(res.results && res.results.length > 0) {
                setListdata(res.results);
            }
        })
        .catch(err => console.error(err));
    },[])
  return (
    <div className='text-white md:px-4'>
      <h2 className='pt-10 pb-5 text-lg font-medium'>{title}</h2>
      <div className='flex'>
        <Swiper
            slidesPerView={5}
            spaceBetween={15}
            watchOverflow={true}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
        >
            {listData.map((item:listDataType, index:number)=>(
                <SwiperSlide key={index} className='max-w-72'>
                    <Link to={`/movies/${item?.id}`}>
                        <img src={`https://image.tmdb.org/t/p/w500/${item?.backdrop_path}`} alt="movie poster" className='h-44 w-full object-center object-cover' />
                        <p className='text-center pt-2'>{item.title}</p>
                    </Link>
            </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </div>
  )
}

export default CardList
