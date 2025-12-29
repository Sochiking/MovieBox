"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import MovieCard from './MovieCard';
import Link from 'next/link';

import 'swiper/css';
import 'swiper/css/navigation';

export default function MovieSlider({ title, movies, category }: { title: string, movies: any[], category: string }) {
  return (
    <div className="mb-14 px-4 md:px-12 relative group"> {/* px-12 creates the safe zone */}
      <div className="flex justify-between items-center mb-6 px-2">
        <h2 className="text-xl font-black uppercase tracking-tighter">{title}</h2>
        <Link href={`/category/${category}`} className="text-cyan-500 text-[10px] font-bold uppercase hover:text-white">
          See All &gt;
        </Link>
      </div>

      <div className="relative">
        <Swiper
          modules={[Navigation]}
          navigation={true}
          spaceBetween={16}
          slidesPerView={2}
          slidesPerGroup={1}
          loop={true}
          breakpoints={{
            768: { slidesPerView: 3, slidesPerGroup: 2 },
            1024: { slidesPerView: 5, slidesPerGroup: 3 },
            1280: { slidesPerView: 6, slidesPerGroup: 3 },
          }}
          // This class helps us target the arrows in CSS
          className="movie-swiper-container !overflow-visible" 
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard item={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}