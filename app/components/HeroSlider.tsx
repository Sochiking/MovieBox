"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function HeroSlider({ movies }: { movies: any[] }) {
  return (
    <div className="relative h-[75vh] w-full">
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true} // Allows infinite sliding
        className="h-full w-full"
      >
        {movies?.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div className="relative h-full w-full">
              <img 
                src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} 
                className="absolute inset-0 w-full h-full object-cover -z-10"
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-20 left-10 max-w-2xl z-20">
                <h1 className="text-5xl md:text-7xl font-black uppercase mb-4 leading-tight">
                  {movie.title || movie.name}
                </h1>
                <p className="text-gray-300 text-lg line-clamp-2 mb-8">{movie.overview}</p>
                <Link href={`/movies/${movie.id}`} className="bg-cyan-500 text-black px-10 py-4 rounded-xl font-bold uppercase">
                  Play Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}