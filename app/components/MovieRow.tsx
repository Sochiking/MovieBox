import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }: { title: string, movies: any[] }) {
  return (
    <div className="mb-10 px-6 md:px-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold uppercase tracking-widest">{title}</h2>
        <span className="text-cyan-500 text-xs cursor-pointer hover:underline">See All</span>
      </div>
      
      {/* Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {movies?.slice(0, 6).map((movie) => (
          <MovieCard key={movie.id} item={movie} />
        ))}
      </div>
    </div>
  );
}