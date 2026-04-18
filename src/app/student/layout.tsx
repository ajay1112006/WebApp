import StudentBackground from "@/components/ui/StudentBackground";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <StudentBackground />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
