"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${q}`);
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
      <input 
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-800 py-3 pl-12 pr-4 rounded-xl outline-none focus:border-cyan-500/50 transition-all text-sm text-white" 
        placeholder="Search movies, TV shows..." 
      />
    </form>
  );
}