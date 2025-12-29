import { api } from "../lib/tmdb";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";

// Next.js 15: searchParams is a Promise!
export default async function SearchPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ q: string }> 
}) {
  // 1. Await the searchParams first
  const resolvedParams = await searchParams;
  const q = resolvedParams.q;

  // 2. Fetch the data using the query
  const data = await api.search(q); 
  const movies = data.results || [];

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <div className="p-10 pt-24">
        <h1 className="text-2xl font-bold mb-10 text-white">
          Results for: "{q}"
        </h1>
        
        {movies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {movies.map((m: any) => (
              <MovieCard key={m.id} item={m} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-20">No movies found matching your search.</p>
        )}
      </div>
    </div>
  );
}