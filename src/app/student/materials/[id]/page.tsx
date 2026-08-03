import StudentNavbar from "@/components/student/StudentNavbar";
import Link from "next/link";
import { notFound } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import Material from "@/models/Material";
import { 
  BookOpen, 
  Calendar, 
  ChevronLeft, 
  FileText, 
  MessageSquare, 
  Sparkles,
  Info
} from "lucide-react";
import { formatFileType } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function MaterialDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let material: any = null;

  try {
    await connectToDatabase();
    material = await Material.findById(id).lean();
  } catch (e: any) {
    if (e?.message === 'NEXT_NOT_FOUND' || e?.digest?.startsWith('NEXT_NOT_FOUND')) {
      throw e;
    }
    console.error("Failed to load material detail:", e);
  }

  if (!material) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <StudentNavbar />
      
      <main className="pt-28 pb-20 px-6 max-w-5xl mx-auto space-y-12">
        {/* Navigation & Header */}
        <div className="space-y-6">
          <Link 
            href="/student/materials" 
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-purple-400 transition-colors group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Library
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                  <BookOpen className="w-8 h-8" />
                </div>
                <div className="text-[10px] font-black tracking-[0.2em] uppercase text-white/40 border-l border-white/10 pl-4 py-1.5 backdrop-blur-sm">
                  {formatFileType(material.fileType)}
                </div>
              </div>
              <h1 className="text-5xl font-black tracking-tighter leading-tight">
                {material.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-white/40">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Added {new Date(material.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-purple-400" />
                  <span>{material.chunks?.length || 0} AI Knowledge Blocks</span>
                </div>
              </div>
            </div>

            <Link 
              href={`/student/ask`}
              className="premium-button flex items-center justify-center gap-2 px-8 py-4 overflow-visible group"
            >
              <div className="absolute inset-0 bg-white/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform -z-10" />
              <MessageSquare className="w-5 h-5" />
              <span>Ask AI About This</span>
            </Link>
          </div>
        </div>

        {/* Content Preview / Knowledge Blocks */}
        <div className="space-y-8">
           <div className="flex items-center gap-3">
             <div className="w-8 h-[1px] bg-white/10" />
             <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
               <Sparkles className="w-4 h-4 text-purple-400" />
               Knowledge Blocks
             </h2>
           </div>

           <div className="grid grid-cols-1 gap-4">
             {material.chunks && material.chunks.length > 0 ? (
               material.chunks.map((chunk: any, index: number) => (
                 <div 
                   key={index} 
                   className="glass p-8 rounded-3xl border border-white/5 space-y-4 hover:border-purple-500/30 transition-all group"
                 >
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                       <span>Block 0{index + 1}</span>
                       <FileText className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-white/70 leading-relaxed text-lg font-light italic">
                      {chunk.text}
                    </p>
                 </div>
               ))
             ) : (
               <p className="text-white/20 italic">Processing content blocks...</p>
             )}
           </div>
        </div>
      </main>
    </div>
  );
}
