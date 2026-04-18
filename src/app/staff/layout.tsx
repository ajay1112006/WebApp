import StaffBackground from "@/components/ui/StaffBackground";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <StaffBackground />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
