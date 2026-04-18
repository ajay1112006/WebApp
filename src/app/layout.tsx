import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import PageTransition from "@/components/ui/PageTransition";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Book Emulator | AI-Powered Learning",
  description: "Next-gen study environment powered by Gemini AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "#6366f1",
        },
      }}
    >
      <html lang="en" className="h-full">
        <body className={`${inter.className} min-h-full flex flex-col antialiased bg-black text-white`}>
          <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%_auto,rgba(17,24,39,1)_0%,rgba(0,0,0,1)_100%)]" />
          <PageTransition>
            {children}
          </PageTransition>
        </body>
      </html>
    </ClerkProvider>
  );
}
