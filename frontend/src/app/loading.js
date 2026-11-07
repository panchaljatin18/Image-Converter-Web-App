export default function Loading() {
  return (
    <div className="pt-28 pb-20 min-h-[60vh] flex flex-col items-center justify-center bg-[#0f0f1a]">
      <div className="relative w-14 h-14 flex items-center justify-center mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20 animate-ping" />
        <div className="w-10 h-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
      </div>
      <p className="text-xs font-semibold tracking-wider uppercase text-[#818cf8] font-['Outfit'] animate-pulse">
        Loading ConvertGalaxy...
      </p>
    </div>
  );
}

