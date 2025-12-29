import { api } from "../../lib/tmdb";
import MovieCard from "../../components/MovieCard";
import Navbar from "../../components/Navbar";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const getData = () => {
    switch (slug) {
      case 'trending': return api.trending();
      case 'popular': return api.popular();
      case 'premium': return api.premiumVIP();
      case 'nollywood': return api.nollywood();
      case 'kdrama': return api.kDrama();
      case 'anime': return api.anime();
      case 'sadrama': return api.saDrama();
      case 'action': return api.action();
      case 'horror': return api.horror();
      case 'blackshows': return api.blackShows();
      case 'tv': return api.westernTV();
      case 'animation': return api.animation();
      case 'adventure': return api.adventure();
      default: return api.trending();
    }
  };

  const data = await getData();
  const movies = data?.results || [];

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <div className="p-10 pt-24">
        <h1 className="text-3xl font-black uppercase mb-10 text-cyan-500">{slug}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {movies.map((m: any) => <MovieCard key={m.id} item={m} />)}
        </div>
      </div>
    </div>
  );
}