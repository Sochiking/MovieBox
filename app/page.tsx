import { api } from "./lib/tmdb";
import HeroSlider from "./components/HeroSlider";
import MovieSlider from "./components/MovieSlider";
import Navbar from "./components/Navbar";

export default async function Home() {
  const [
    trending, popular, upcoming, nollywood, kDrama, 
    anime, saDrama, action, horror, animation, 
    westernTV, blackShows, newSeries, adventure, premium
  ] = await Promise.all([
    api.trending(), api.popular(), api.upcoming(), api.nollywood(), api.kDrama(), 
    api.anime(), api.saDrama(), api.action(), api.horror(), api.animation(), 
    api.westernTV(), api.blackShows(), api.newSeries(), api.adventure(), api.premiumVIP()
  ]);

  return (
    <div className="relative">
      <Navbar />
      {/* 1. Hero Slider */}
      <HeroSlider movies={trending.results?.slice(0, 10)} />

      {/* 2. Category Sliders */}
      <div className="pb-20 space-y-2 mt-10">
        <MovieSlider title="Trending Now 🔥" movies={trending.results} category="trending" />
        <MovieSlider title="Premium VIP HD Access 💎" movies={premium.results} category="premium" />
        <MovieSlider title="Nollywood Originals" movies={nollywood.results} category="nollywood" />
        <MovieSlider title="Anime (Latest)" movies={anime.results} category="anime" />
        <MovieSlider title="K-Drama" movies={kDrama.results} category="kdrama" />
        <MovieSlider title="Action Movies" movies={action.results} category="action" />
        <MovieSlider title="Horror Movies" movies={horror.results} category="horror" />
        <MovieSlider title="Must-Watch Black Shows" movies={blackShows.results} category="blackshows" />
        <MovieSlider title="Western TV Shows" movies={westernTV.results} category="tv" />
        <MovieSlider title="SA Drama" movies={saDrama.results} category="sadrama" />
        <MovieSlider title="Adventure Movies" movies={adventure.results} category="adventure" />
        <MovieSlider title="Animated Films" movies={animation.results} category="animation" />
      </div>
    </div>
  );
}