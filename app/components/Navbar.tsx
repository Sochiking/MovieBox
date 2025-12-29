"use client";
import SearchBar from "./SearchBar";
import { Smartphone, Bell } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[100] w-full bg-black/80 backdrop-blur-xl border-b border-white/5 px-6 py-3">
      <div className="flex items-center justify-between gap-4 max-w-full">
        <div className="flex-1 max-w-xl">
          <SearchBar />
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden md:flex bg-cyan-500 text-black px-4 py-2 rounded-lg font-bold items-center gap-2 text-[10px] uppercase">
             <Smartphone size={14} /> Download App
          </button>
          <Bell className="text-gray-400 cursor-pointer" size={20} />
        </div>
      </div>
    </header>
  );
}