"use client";
import { useState } from "react";

export default function VideoPlayer({ id, type }: { id: string, type: string }) {
  // Use the most stable 2025 links
  const servers = [
    { name: "Server 1", url: `https://vidsrc.cc/v2/embed/${type}/${id}` },
    { name: "Server 2", url: `https://vidsrc.xyz/embed/${type}/${id}` },
    { name: "Server 3", url: `https://vidsrc.pro/embed/${type}/${id}` },
  ];

  const [activeUrl, setActiveUrl] = useState(servers[0].url);

  return (
    <div className="w-full">
      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
        <iframe 
          src={activeUrl} 
          className="absolute inset-0 w-full h-full border-0" 
          allowFullScreen 
          // SANDBOX is key: it stops the ads from opening new tabs/windows
          sandbox="allow-forms allow-pointer-lock allow-same-origin allow-scripts allow-top-navigation"
        />
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {servers.map((s) => (
          <button 
            key={s.name}
            onClick={() => setActiveUrl(s.url)}
            className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${
              activeUrl === s.url ? "bg-cyan-500 text-black" : "bg-zinc-800 text-gray-400 hover:bg-zinc-700"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[10px] text-zinc-500 italic">
        Note: If a server shows 404, try another. Some new movies take time to upload.
      </p>
    </div>
  );
}