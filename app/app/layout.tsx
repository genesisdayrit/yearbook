import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Caveat } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Yearbook — Memories Preserved",
  description: "A digital archive of moments, connections, and the people who shaped our journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
        style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
      >
        {/* Minimal header */}
        <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
          <nav className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
            <Link 
              href="/" 
              className="text-white text-sm tracking-[0.2em] uppercase font-medium"
            >
              Yearbook
            </Link>
            <div className="flex items-center gap-8 text-sm text-white/80">
              <Link href="/" className="nav-link hover:text-white transition-colors">
                Archive
              </Link>
              <Link href="/about" className="nav-link hover:text-white transition-colors">
                About
              </Link>
            </div>
          </nav>
        </header>

        {/* Main content */}
        <main>
          {children}
        </main>

        {/* Refined footer */}
        <footer className="bg-midnight text-cream/60 py-16">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
              <div>
                <p className="text-cream text-sm tracking-[0.2em] uppercase mb-4">Yearbook</p>
                <p className="text-sm max-w-xs">
                  Preserving the moments and connections that define our shared experiences.
                </p>
              </div>
              <div className="text-sm">
                <p>© {new Date().getFullYear()}</p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
