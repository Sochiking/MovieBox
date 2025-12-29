const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const fetcher = async (url: string) => {
  const res = await fetch(`${BASE_URL}${url}${url.includes('?') ? '&' : '?'}api_key=${API_KEY}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return { results: [] };
  return res.json();
};

export const api = {
  trending: () => fetcher("/trending/all/day"),
  popular: () => fetcher("/movie/popular"),
  upcoming: () => fetcher("/movie/upcoming"),
  nollywood: () => fetcher("/discover/movie?with_origin_country=NG"),
  kDrama: () => fetcher("/discover/tv?with_origin_country=KR"),
  anime: () => fetcher("/discover/tv?with_genres=16&with_original_language=ja"),
  saDrama: () => fetcher("/discover/movie?with_origin_country=ZA"),
  action: () => fetcher("/discover/movie?with_genres=28"),
  horror: () => fetcher("/discover/movie?with_genres=27"),
  animation: () => fetcher("/discover/movie?with_genres=16"),
  westernTV: () => fetcher("/discover/tv?with_origin_country=US|GB|CA"),
  blackShows: () => fetcher("/discover/movie?with_keywords=210214"), 
  newSeries: () => fetcher("/tv/on_the_air"),
  adventure: () => fetcher("/discover/movie?with_genres=12"),
  premiumVIP: () => fetcher("/movie/top_rated"),
  search: (q: string) => fetcher(`/search/multi?query=${q}`),
};

export async function getMovieDetails(id: string) {
  let res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  let data = await res.json();
  if (!res.ok) {
    res = await fetch(`${BASE_URL}/tv/${id}?api_key=${API_KEY}`);
    data = await res.json();
    data.type = 'tv';
  } else { data.type = 'movie'; }
  return data;
}