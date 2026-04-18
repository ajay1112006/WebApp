import StudentNavbar from "@/components/student/StudentNavbar";
import { Sparkles, Send, Book, MessageSquare, History } from "lucide-react";
import ChatInterface from "@/components/student/ChatInterface";

export default function AskAIPage() {
  return (
    <div className="min-h-screen">
      <StudentNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-5xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-purple-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest">AI Command Center</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">Ask your materials.</h1>
            <p className="text-white/50 text-lg">Query specific concepts and get answers grounded in your study notes.</p>
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Chat Interface Column */}
          <div className="lg:col-span-3">
             <ChatInterface />
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="glass-card space-y-4">
              <h3 className="font-bold flex items-center gap-2">
                <History className="w-4 h-4 text-purple-400" />
                Quick Tips
              </h3>
              <ul className="space-y-3 text-sm text-white/50">
                <li className="flex gap-2">
                  <span className="text-purple-400 font-bold">•</span>
                  Be specific about the concept you want to learn.
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-400 font-bold">•</span>
                  Ask for comparisons between two topics.
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-400 font-bold">•</span>
                  Request summaries of long materials.
                </li>
              </ul>
            </div>

            <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
              <h3 className="font-bold flex items-center gap-2">
                <Book className="w-4 h-4 text-purple-400" />
                Active Sources
              </h3>
              <p className="text-xs text-white/40 leading-relaxed">
                Your AI is currently referencing all processed materials from your staff. Answers are weighted towards these primary sources.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
