import type { Metadata } from "next";
import "./globals.css";
// --- THIS IS THE MISSING LINE ---
import Sidebar from "./components/Sidebar"; 

export const metadata: Metadata = {
  title: "MovieBox",
  description: "Watch the latest movies and TV shows",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased flex min-h-screen">
        {/* Sidebar Component */}
        <Sidebar />
        
        {/* Main Content Area */}
        <main className="flex-1 lg:ml-64 w-full min-w-0 relative overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}