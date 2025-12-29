export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-cyan-500">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-500 mb-4"></div>
      <h2 className="text-xl font-bold animate-pulse uppercase tracking-widest">Loading MovieBox...</h2>
    </div>
  );
}