import type { Metadata } from "next";
import { Bebas_Neue, Outfit, Caveat, Space_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["400"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "YEARBOOK — memories",
  description: "a place for memories, signatures & polaroids",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${outfit.variable} ${caveat.variable} ${spaceMono.variable} antialiased min-h-screen`}
        style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}
      >
        {/* Header */}
        <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b-2 border-dashed border-ink/20">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link 
              href="/" 
              className="flex items-center gap-2 group"
            >
              <span 
                className="text-3xl text-ink tracking-wide"
                style={{ fontFamily: "var(--font-title)" }}
              >
                YEARBOOK
              </span>
            </Link>
            
            <div className="flex items-center gap-6 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
              <Link href="/" className="text-ink/70 hover:text-ink lowercase hover:underline decoration-wavy decoration-mustard">
                home
              </Link>
              <Link href="/about" className="text-ink/70 hover:text-ink lowercase hover:underline decoration-wavy decoration-coral">
                about
              </Link>
            </div>
          </nav>
        </header>

        {/* Main content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-ink text-cream/80 py-12 mt-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p 
              className="text-4xl mb-2 tracking-wide"
              style={{ fontFamily: "var(--font-title)" }}
            >
              YEARBOOK
            </p>
            <p className="text-sm text-cream/50" style={{ fontFamily: "var(--font-mono)" }}>
              © {new Date().getFullYear()} — made with nostalgia
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
