import StaffNavbar from "@/components/staff/StaffNavbar";
import { Upload, ChevronLeft, FileIcon, X, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";
import FileUploadZone from "@/components/staff/FileUploadZone";

export default function NewMaterialPage() {
  return (
    <div className="min-h-screen">
      <StaffNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-4xl mx-auto space-y-8">
        <header className="space-y-4">
          <Link 
            href="/staff/dashboard"
            className="flex items-center gap-2 text-white/40 hover:text-white transition-colors w-fit group"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </Link>
          <div className="space-y-1">
            <h1 className="text-4xl font-extrabold tracking-tight">Upload Materials</h1>
            <p className="text-white/50 text-lg">Add new study notes, documents, or images. AI will process them for student queries.</p>
          </div>
        </header>

        <div className="glass-card">
          <FileUploadZone />
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-2xl border border-blue-500/10 space-y-3">
            <div className="flex items-center gap-3 text-blue-400">
              <CheckCircle2 className="w-5 h-5" />
              <h3 className="font-bold">Supported Formats</h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Upload PDFs, Word documents (.docx), or Images. Our AI automatically extracts text and creates searchable embeddings.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-amber-500/10 space-y-3">
            <div className="flex items-center gap-3 text-amber-400">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-bold">Privacy Note</h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Uploaded materials are never directly shared with students. Only the AI-generated answers based on these materials are visible.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
