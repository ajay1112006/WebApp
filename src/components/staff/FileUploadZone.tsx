"use client";

import { useState, useCallback } from "react";
import { Upload, X, FileIcon, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadMaterialsAction } from "@/app/actions/material-actions";

export default function FileUploadZone() {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setStatus('uploading');
    setErrorMessage("");

    try {
      const formData = new FormData();
      files.forEach(file => formData.append('files', file));

      const result = await uploadMaterialsAction(formData);

      if (result.success) {
        setStatus('success');
        setFiles([]);
      } else {
        setStatus('error');
        setErrorMessage(result.error || "Failed to upload materials");
      }
    } catch (err: any) {
      console.error("Upload error:", err);
      setStatus('error');
      setErrorMessage(err?.message || "An unexpected error occurred during upload.");
    }
  };

  return (
    <div className="space-y-6">
      <div 
        className={cn(
          "border-2 border-dashed rounded-2xl p-12 transition-all duration-300 flex flex-col items-center justify-center gap-4 text-center group",
          status === 'uploading' ? "opacity-50 pointer-events-none" : "hover:border-indigo-500/50 hover:bg-indigo-500/5 cursor-pointer",
          files.length > 0 ? "border-indigo-500/40 bg-indigo-500/5" : "border-white/10"
        )}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input 
          id="file-upload" 
          type="file" 
          className="hidden" 
          multiple 
          onChange={handleFileChange}
          accept=".pdf,.docx,.jpg,.jpeg,.png"
        />
        
        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-indigo-400 group-hover:scale-110 transition-all">
          <Upload className="w-8 h-8" />
        </div>
        
        <div className="space-y-1">
          <p className="text-xl font-bold">Click or drag to upload</p>
          <p className="text-white/40 text-sm">PDF, DOCX, or Images up to 10MB each</p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/30">Selected Files ({files.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {files.map((file, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileIcon className="w-5 h-5 text-indigo-400 shrink-0" />
                  <span className="text-sm font-medium truncate">{file.name}</span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }} 
                  className="p-1 hover:bg-white/10 rounded-lg text-white/40 hover:text-red-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); handleUpload(); }}
            disabled={status === 'uploading'}
            className="premium-button w-full mt-4 flex items-center justify-center gap-2"
          >
            {status === 'uploading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing & Vectorizing...</span>
              </>
            ) : (
              <span>Start Processing</span>
            )}
          </button>
        </div>
      )}

      {status === 'success' && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-emerald-400">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Materials successfully processed and added!</span>
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
