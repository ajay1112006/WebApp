import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8 relative overflow-hidden bg-black">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="relative">
        <div className="w-24 h-24 border-t-2 border-r-2 border-indigo-500 rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-black tracking-tighter text-white/80 animate-pulse">
          PREPARING <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">YOUR LIBRARY</span>
        </h2>
      </div>

      <div className="max-w-xs w-full bg-white/5 h-1 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-1/3 animate-[loading_2s_ease-in-out_infinite]" />
      </div>

    </div>
  );
}
