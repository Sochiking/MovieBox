import { Home, Tv, Film, Star, TrendingUp, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const menu = [
    { name: "Home", icon: <Home size={20}/>, href: "/" },
    { name: "TV show", icon: <Tv size={20}/>, href: "/category/tv" },
    { name: "Movie", icon: <Film size={20}/>, href: "/category/movie" },
    { name: "Animation", icon: <Sparkles size={20}/>, href: "/category/animation" }, // Added this
    { name: "Most Watched", icon: <TrendingUp size={20}/>, href: "/category/popular" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-zinc-950 border-r border-white/5 p-6 hidden lg:flex flex-col z-50">
      <div className="text-cyan-500 font-black text-2xl mb-12 italic">MOVIEBOX</div>
      <nav className="flex-1 space-y-2">
        {menu.map(item => (
          <Link key={item.name} href={item.href} className="flex items-center gap-4 p-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition">
            {item.icon} <span className="text-sm font-semibold">{item.name}</span>
          </Link>
        ))}
      </nav>
      <button className="bg-cyan-500 text-black w-full py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2">
        <Smartphone size={16}/> DOWNLOAD APP
      </button>
    </aside>
  );
}