import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { BookOpen, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { syncUser } from "@/lib/auth-sync";
import AuroraBackground from "@/components/ui/AuroraBackground";

export default async function Home(props: { searchParams: Promise<{ role?: string }> }) {
  const searchParams = await props.searchParams;
  const { userId } = await auth();

  if (userId) {
    try {
      const forcedRole = searchParams.role === 'staff' ? 'STAFF' : 
                         searchParams.role === 'student' ? 'STUDENT' : 
                         undefined;
                         
      const user = await syncUser(forcedRole);
      
      if (user) {
        if (user.role === 'STAFF') redirect('/staff/dashboard');
        if (user.role === 'STUDENT') redirect('/student/ask');
      }
    } catch (e: any) {
      if (e?.message === 'NEXT_REDIRECT' || e?.digest?.startsWith('NEXT_REDIRECT')) {
        throw e;
      }
      console.warn('Could not sync user, staying on landing page:', e.message);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-12 relative overflow-hidden">
      {/* Aurora WebGL Background */}
      <AuroraBackground />

      <header className="space-y-8 max-w-4xl">
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none animate-fade-up">
          BOOK <span className="text-gradient">EMULATOR</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-normal max-w-2xl mx-auto animate-fade-up animation-delay-200">
          Transform static study materials into dynamic, AI-powered knowledge. 
          Upload notes. Ask anything. Get cited answers.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-lg items-center justify-center animate-fade-up animation-delay-400">
        <Link 
          href="/sign-in?role=student" 
          className="premium-button flex flex-1 items-center justify-center px-8 py-4 text-base font-bold w-full"
        >
          <span>Student Login</span>
        </Link>
        <Link 
          href="/sign-in?role=staff" 
          className="glass flex flex-1 items-center justify-center gap-2 px-8 py-4 text-base font-bold w-full rounded-xl hover:bg-white/10 transition-colors border border-white/5"
        >
          <ShieldCheck className="w-5 h-5" />
          <span>Staff Login</span>
        </Link>
      </div>


    </div>
  );
}
