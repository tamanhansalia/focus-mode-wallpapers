import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Focus Mode Wallpapers",
  description:
    "Minimal wallpapers designed to reduce distraction and help you focus.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-zinc-100`}
      >
        <header className="border-b border-zinc-900">
          <nav className="max-w-6xl mx-auto px-6 py-4 gap-6 text-sm text-zinc-400 flex justify-center">
            <Link href="/" className="hover:text-zinc-200 transition">
              Home
            </Link>
            <Link
              href="/focus-wallpapers/deep-work"
              className="hover:text-zinc-200 transition"
            >
              Deep Work
            </Link>
            <Link
              href="/focus-wallpapers/coding"
              className="hover:text-zinc-200 transition"
            >
              Coding
            </Link>
            <Link
              href="/focus-wallpapers/reading"
              className="hover:text-zinc-200 transition"
            >
              Reading
            </Link>
            <Link
              href="/about-focus"
              className="hover:text-zinc-200 transition"
            >
              About
            </Link>
          </nav>
        </header>
        {children}

        <footer className="border-t border-zinc-900 mt-24">
          <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-zinc-500 flex justify-center">
            Designed with focus in mind. No tracking. No noise.
          </div>
        </footer>
      </body>
    </html>
  );
}
