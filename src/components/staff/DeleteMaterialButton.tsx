"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { deleteMaterialAction } from "@/app/actions/material-actions";
import { useRouter } from "next/navigation";

export default function DeleteMaterialButton({ materialId }: { materialId: string }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setDeleting(true);
    const result = await deleteMaterialAction(materialId);
    if (result.success) {
      router.refresh();
    } else {
      alert(result.error || "Failed to delete");
    }
    setDeleting(false);
    setConfirming(false);
  };

  if (confirming) {
    return (
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-red-500/10">
        <span className="text-[11px] text-red-400 font-medium flex-1">Delete this material?</span>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="text-[11px] px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 font-bold hover:bg-red-500/30 transition-colors disabled:opacity-50 flex items-center gap-1"
        >
          {deleting ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
          {deleting ? "Deleting..." : "Confirm"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          disabled={deleting}
          className="text-[11px] px-3 py-1.5 rounded-lg bg-white/5 text-white/40 font-bold hover:bg-white/10 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="mt-3 pt-3 border-t border-white/5 w-full flex items-center justify-center gap-2 text-[11px] text-white/20 hover:text-red-400 font-bold uppercase tracking-widest transition-colors group"
    >
      <Trash2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
      <span>Delete</span>
    </button>
  );
}
