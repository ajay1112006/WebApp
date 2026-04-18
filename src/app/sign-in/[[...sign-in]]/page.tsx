import { SignIn } from "@clerk/nextjs";

export default async function Page(props: { searchParams: Promise<{ role?: string }> }) {
  const searchParams = await props.searchParams;
  const role = searchParams.role;
  
  // Construct the redirect URL with the role if it exists
  const redirectUrl = role ? `/?role=${role}` : "/";

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] -z-10" />
      
      <SignIn fallbackRedirectUrl={redirectUrl} />
    </div>
  );
}
