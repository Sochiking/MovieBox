import { getMovieDetails } from "../../lib/tmdb";
import VideoPlayer from "../../components/VideoPlayer";
import Navbar from "../../components/Navbar";

// Ensure params is treated as a Promise
export default async function MoviePage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  // 1. Await the params to get the ID
  const resolvedParams = await params;
  const id = resolvedParams.id;

  // 2. Fetch the movie details
  const movie = await getMovieDetails(id);

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen bg-black text-white">
        <p className="text-xl font-bold">Movie or TV Show not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="p-6 md:p-12 max-w-6xl mx-auto pt-24">
        {/* Pass movie ID and Type (movie/tv) to player */}
        <VideoPlayer id={id} type={movie.type} />
        
        <div className="mt-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4 tracking-tighter">
            {movie.title || movie.name}
          </h1>
          <div className="flex gap-4 mb-6 text-cyan-500 font-bold text-sm">
            <span>{movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}</span>
            <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span className="text-gray-600">|</span>
            <span className="uppercase">{movie.type}</span>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed max-w-4xl">
            {movie.overview}
          </p>
        </div>
      </div>
    </div>
  );
}