"use client";

import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { postNotificationAction } from "@/app/actions/material-actions";
import { useRouter } from "next/navigation";

export default function PostNotificationForm() {
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || sending) return;

    setSending(true);
    setFeedback(null);

    const result = await postNotificationAction(content.trim());

    if (result.success) {
      setContent("");
      setFeedback({ type: "success", message: "Notification posted successfully!" });
      router.refresh();
      setTimeout(() => setFeedback(null), 3000);
    } else {
      setFeedback({ type: "error", message: result.error || "Failed to post" });
    }

    setSending(false);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-4">
      <h2 className="text-lg font-bold">Post a New Update</h2>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write an announcement for students..."
        rows={3}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 text-white transition-all resize-none placeholder:text-white/20"
      />
      
      {feedback && (
        <p className={`text-xs font-bold ${feedback.type === "success" ? "text-green-400" : "text-red-400"}`}>
          {feedback.message}
        </p>
      )}

      <button
        type="submit"
        disabled={sending || !content.trim()}
        className="premium-button flex items-center justify-center gap-2 px-6 py-3 w-full disabled:opacity-50"
      >
        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{sending ? "Posting..." : "Post Update"}</span>
      </button>
    </form>
  );
}
