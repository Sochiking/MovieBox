import Image from "next/image";
import Link from "next/link";

export default function MovieCard({ item }: { item: any }) {
  const imageUrl = item.poster_path 
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : '/placeholder.png'; // Add a placeholder image in your public folder

  return (
    <Link href={`/movies/${item.id}`} className="group block mb-4">
      <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 shadow-lg">
        <Image 
          src={imageUrl} 
          alt={item.title || item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 20vw"
        />
        {/* Quality Badge */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-black text-cyan-400 border border-cyan-400/20">
          HD
        </div>
      </div>
      <h3 className="mt-3 text-[13px] font-bold text-gray-300 truncate group-hover:text-white">
        {item.title || item.name}
      </h3>
    </Link>
  );
}