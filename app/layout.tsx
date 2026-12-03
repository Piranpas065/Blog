import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "My Blog",          
    template: "%s | My Blog",    
  },
  description: "A blog built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        
          <main className="flex-1 mx-auto w-full max-w-4xl p-4">
            {children}
          </main>
      
        <Footer />
      </body>
    </html>
  );
}
