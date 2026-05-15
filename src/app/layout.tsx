import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TransactionsProvider } from "@/components/TransactionsProvider";
import { Sidebar } from "@/components/Sidebar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eloquent Case Study",
  description: "Replica of the Eloquent AI case study dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen bg-[#F9F6F0] font-sans">
        <TransactionsProvider>
          <Sidebar />
          <main className="md:ml-[280px] lg:ml-[300px] p-4 md:p-6 lg:p-8 pb-20">
            <div className="max-w-[1100px] mx-auto space-y-6">{children}</div>
          </main>
          <footer className="fixed bottom-0 left-0 z-50 p-4">
            <div className="flex items-center">
              <a
                href="https://eloquentai.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-70"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://cdn.magicpatterns.com/uploads/oRFHntu9QHZNkPzpEjWU8i/image.png"
                  alt="Eloquent AI"
                  className="h-8 object-contain"
                />
              </a>
            </div>
          </footer>
        </TransactionsProvider>
      </body>
    </html>
  );
}
