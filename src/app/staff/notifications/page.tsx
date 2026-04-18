import StaffNavbar from "@/components/staff/StaffNavbar";
import PostNotificationForm from "@/components/staff/PostNotificationForm";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import Notification from "@/models/Notification";
import User from "@/models/User";
import { Bell, Calendar, MessageSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StaffNotificationsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  await connectToDatabase();
  const user = await User.findOne({ clerkId: userId });
  if (!user || user.role !== 'STAFF') redirect("/");

  const notifications = await Notification.find({ staffId: user._id })
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="min-h-screen">
      <StaffNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-4xl mx-auto space-y-10">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-400">
            <Bell className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">Broadcast Center</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">Notifications</h1>
          <p className="text-white/50 text-lg">Post updates and announcements visible to all students.</p>
        </header>

        {/* Post Form */}
        <PostNotificationForm />

        {/* Existing Notifications */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/30 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Previous Posts ({notifications.length})
          </h2>

          {notifications.length === 0 ? (
            <div className="glass-card py-12 flex flex-col items-center justify-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-white/15">
                <Bell className="w-7 h-7" />
              </div>
              <p className="text-white/30 text-sm">No notifications posted yet.</p>
            </div>
          ) : (
            notifications.map((notification: any) => (
              <div 
                key={notification._id.toString()} 
                className="glass p-6 rounded-2xl border border-white/5 space-y-3 hover:border-white/10 transition-all"
              >
                <p className="text-white/80 leading-relaxed">
                  {notification.content}
                </p>
                <div className="flex items-center gap-2 text-xs text-white/30">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {new Date(notification.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                    {' · '}
                    {new Date(notification.createdAt).toLocaleTimeString(undefined, { timeStyle: 'short' })}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
