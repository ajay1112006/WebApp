import StaffNavbar from "@/components/staff/StaffNavbar";
import DeleteMaterialButton from "@/components/staff/DeleteMaterialButton";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import Material from "@/models/Material";
import User from "@/models/User";
import { BookOpen, Calendar, Info, Plus, Search, FileText } from "lucide-react";
import { formatFileType } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function StaffMaterialsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  await connectToDatabase();
  const user = await User.findOne({ clerkId: userId });
  if (!user || user.role !== 'STAFF') redirect("/");

  const materials = await Material.find({ staffId: user._id }).sort({ createdAt: -1 }).lean();

  return (
    <div className="min-h-screen">
      <StaffNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight">Your Materials</h1>
            <p className="text-white/50 text-lg">Manage the study notes and documents you've uploaded for students.</p>
          </div>
          
          <Link 
            href="/staff/materials/new" 
            className="premium-button flex items-center justify-center gap-2 px-6 py-3"
          >
            <Plus className="w-5 h-5" />
            <span>Upload New</span>
          </Link>
        </header>

        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-indigo-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search your library..."
            className="w-full glass bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.length === 0 ? (
            <div className="col-span-full py-20 glass-card flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                <FileText className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="text-white/40 font-medium">You haven't uploaded any materials yet.</p>
                <Link href="/staff/materials/new" className="text-indigo-400 text-sm font-bold hover:underline">
                  Start by adding your first document
                </Link>
              </div>
            </div>
          ) : (
            materials.map((material: any) => (
              <div key={material._id.toString()} className="glass-card group hover:bg-white/10 transition-all border border-white/5">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white/40 bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg backdrop-blur-sm shadow-sm whitespace-nowrap overflow-hidden max-w-[100px] text-ellipsis">
                      {formatFileType(material.fileType)}
                    </span>
                    {material.processed ? (
                      <span className="text-[9px] font-bold uppercase text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full border border-green-400/20">
                        Processed
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold uppercase text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20 animate-pulse">
                        Processing...
                      </span>
                    )}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold line-clamp-2 mb-2">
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

                <DeleteMaterialButton materialId={material._id.toString()} />
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
