import StaffNavbar from "@/components/staff/StaffNavbar";
import { Plus, FileText, Users, Activity, ExternalLink, Bell, Calendar } from "lucide-react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import Material from "@/models/Material";
import Notification from "@/models/Notification";
import QA from "@/models/QA";
import User from "@/models/User";

export const dynamic = "force-dynamic";

export default async function StaffDashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  let user: any = null;
  let totalMaterials = 0;
  let totalStudents = 0;
  let totalQueries = 0;
  let recentMaterials: any[] = [];
  let recentNotifications: any[] = [];

  try {
    await connectToDatabase();
    user = await User.findOne({ clerkId: userId });
    if (!user || user.role !== 'STAFF') redirect("/");

    const [matCount, studCount, qaCount, mats, notes] = await Promise.all([
      Material.countDocuments({ staffId: user._id }),
      User.countDocuments({ role: 'STUDENT' }),
      QA.countDocuments(),
      Material.find({ staffId: user._id }).sort({ createdAt: -1 }).limit(5).lean(),
      Notification.find({ staffId: user._id }).sort({ createdAt: -1 }).limit(3).lean(),
    ]);

    totalMaterials = matCount;
    totalStudents = studCount;
    totalQueries = qaCount;
    recentMaterials = mats;
    recentNotifications = notes;
  } catch (e: any) {
    if (e?.message === 'NEXT_REDIRECT' || e?.digest?.startsWith('NEXT_REDIRECT')) {
      throw e;
    }
    console.error("Staff dashboard fetch error:", e);
  }

  const stats = [
    { name: "Total Materials", value: totalMaterials.toString(), icon: FileText, detail: `${recentMaterials.filter((m: any) => m.processed).length} processed` },
    { name: "Active Students", value: totalStudents.toString(), icon: Users, detail: "registered" },
    { name: "Queries Handled", value: totalQueries.toString(), icon: Activity, detail: "AI responses" },
  ];

  return (
    <div className="min-h-screen">
      <StaffNavbar />
      
      <main className="pt-28 pb-12 px-6 max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-extrabold tracking-tight">Staff Dashboard</h1>
            <p className="text-white/50 text-lg">Manage study materials and monitor student interaction.</p>
          </div>
          
          <Link 
            href="/staff/materials/new"
            className="premium-button flex items-center gap-2 w-fit"
          >
            <Plus className="w-5 h-5" />
            <span>Upload Materials</span>
          </Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.name} className="glass-card flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-white/30 uppercase tracking-wider">{stat.detail}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white/40 uppercase tracking-widest">{stat.name}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions / Recent Activity */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                Recent Materials
              </h2>
              <Link href="/staff/materials" className="text-xs text-indigo-400 font-bold hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentMaterials.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-white/30 text-sm">No materials uploaded yet.</p>
                  <Link href="/staff/materials/new" className="text-indigo-400 text-xs font-bold hover:underline">
                    Upload your first document
                  </Link>
                </div>
              ) : (
                recentMaterials.map((material: any) => (
                  <div key={material._id.toString()} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-white/90 line-clamp-1">{material.title}</p>
                        <p className="text-xs text-white/40">
                          {new Date(material.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                          {' · '}
                          {material.processed ? (
                            <span className="text-green-400">{material.chunks?.length || 0} blocks</span>
                          ) : (
                            <span className="text-amber-400">Processing...</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <Link href="/staff/materials" className="text-white/40 hover:text-white transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass-card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Bell className="w-5 h-5 text-indigo-400" />
                Recent Notifications
              </h2>
              <Link href="/staff/notifications" className="text-xs text-indigo-400 font-bold hover:underline">
                Manage
              </Link>
            </div>
            <div className="space-y-4">
              {recentNotifications.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-white/30 text-sm">No notifications posted yet.</p>
                  <Link href="/staff/notifications" className="text-indigo-400 text-xs font-bold hover:underline">
                    Post your first update
                  </Link>
                </div>
              ) : (
                recentNotifications.map((notification: any) => (
                  <div key={notification._id.toString()} className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 space-y-2">
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-2">
                      {notification.content}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-white/30 uppercase font-bold tracking-widest pt-2 border-t border-white/5">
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
          </div>
        </section>
      </main>
    </div>
  );
}
