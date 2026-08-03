import StudentNavbar from "@/components/student/StudentNavbar";
import Link from "next/link";

export const dynamic = "force-dynamic";

import connectToDatabase from "@/lib/mongodb";
import Material from "@/models/Material";
import { BookOpen, Calendar, Info, Search, ArrowUpRight } from "lucide-react";
import { formatFileType } from "@/lib/utils";

export default async function StudentMaterialsPage() {
  let materials: any[] = [];
  try {
    await connectToDatabase();
    materials = await Material.find({ processed: true }).sort({ createdAt: -1 }).lean();
  } catch (err: any) {
    console.error("Failed to fetch student materials:", err);
  }

  return (
    <div className="min-h-screen">
      <StudentNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-6xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight">Study Materials</h1>
          <p className="text-white/50 text-lg">Browse topics your staff has prepared for AI-assisted learning.</p>
        </header>

        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-purple-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search subjects or keywords..."
            className="w-full glass bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.length === 0 ? (
            <div className="col-span-full py-20 glass-card flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                <BookOpen className="w-8 h-8" />
              </div>
              <p className="text-white/40 font-medium">No materials have been uploaded yet.</p>
            </div>
          ) : (
            materials.map((material: any) => (
              <Link 
                key={material._id.toString()} 
                href={`/student/materials/${material._id}`}
                className="glass-card group hover:bg-white/10 transition-all block relative"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4 text-purple-400" />
                </div>

                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform flex-shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white/40 bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg backdrop-blur-sm shadow-sm whitespace-nowrap overflow-hidden max-w-[100px] text-ellipsis">
                    {formatFileType(material.fileType)}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold line-clamp-2 mb-2 group-hover:text-purple-400 transition-colors">
                  {material.title}
                </h3>
                
                <div className="flex items-center gap-4 text-xs text-white/40 mt-4 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(material.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    <span>{material.chunks?.length || 0} Knowledge Blocks</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
