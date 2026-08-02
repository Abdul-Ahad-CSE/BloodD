import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Link from "next/link";
import { Droplet } from "lucide-react";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BloodD - Blood Donation Network",
  description: "Connect donors with recipients efficiently.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <header className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
                <Droplet className="h-6 w-6 fill-primary" />
                <span>BloodD</span>
              </Link>
              <Navigation />
            </div>
          </header>
          <main className="flex-1 flex flex-col">{children}</main>
          <footer className="border-t py-6 bg-muted">
            <div className="container mx-auto px-4 text-center text-sm text-gray-500">
              © {new Date().getFullYear()} BloodD Network. All rights reserved.
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
