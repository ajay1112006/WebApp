import StudentNavbar from "@/components/student/StudentNavbar";

export const dynamic = "force-dynamic";

import connectToDatabase from "@/lib/mongodb";
import Notification from "@/models/Notification";
import User from "@/models/User";
import { Bell, Clock, User as UserIcon } from "lucide-react";

export default async function StudentUpdatesPage() {
  let notifications: any[] = [];
  try {
    await connectToDatabase();
    // Ensure User model schema is registered in Mongoose for populate
    const _userModel = User;
    notifications = await Notification.find().sort({ createdAt: -1 }).populate('staffId').lean();
  } catch (err: any) {
    console.error("Failed to load notifications:", err);
  }

  return (
    <div className="min-h-screen">
      <StudentNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight">Staff Notifications</h1>
          <p className="text-white/50 text-lg">Stay updated with latest announcements and study guides.</p>
        </header>

        <div className="space-y-6">
          {notifications.length === 0 ? (
            <div className="py-20 glass-card flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                <Bell className="w-8 h-8" />
              </div>
              <p className="text-white/40 font-medium">No announcements yet.</p>
            </div>
          ) : (
            notifications.map((note: any) => (
              <div key={note._id.toString()} className="glass-card hover:bg-white/10 transition-all border-l-4 border-l-purple-500">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white/40">
                      <UserIcon className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-widest">
                        {note.staffId?.name || "Staff Member"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-white/20 text-[10px] font-bold uppercase tracking-widest">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(note.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <p className="text-white/90 leading-relaxed">
                    {note.content}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
