import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Buffalo Historic Homes",
  description:
    "A community archive documenting Buffalo's historic residential and civic architecture — the homes and buildings that define our city.",
  keywords: "Buffalo historic homes, Buffalo architecture, Buffalo NY historic preservation, Victorian homes Buffalo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-[#e8e3da] bg-[#faf8f4] sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Top bar */}
            <div className="flex items-center justify-between py-4">
              <Link href="/" className="group">
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-xl font-bold tracking-tight"
                    style={{ fontFamily: "Georgia, serif", color: "#1a1a1a" }}
                  >
                    Buffalo Historic Homes
                  </span>
                </div>
                <div
                  className="text-[10px] tracking-[0.2em] uppercase mt-0.5"
                  style={{ color: "#b8860b" }}
                >
                  Community Archive
                </div>
              </Link>

              <nav className="hidden md:flex items-center gap-8">
                <Link href="/" className="nav-link">
                  Home
                </Link>
                <Link href="/neighborhoods" className="nav-link">
                  Neighborhoods
                </Link>
                <Link href="/about" className="nav-link">
                  About
                </Link>
                <Link
                  href="/about#submit"
                  className="text-xs tracking-widest uppercase px-4 py-2 border border-[#b8860b] text-[#b8860b] hover:bg-[#b8860b] hover:text-white transition-colors"
                >
                  Submit a Property
                </Link>
              </nav>

              {/* Mobile menu simplified */}
              <nav className="flex md:hidden items-center gap-4">
                <Link href="/neighborhoods" className="nav-link text-xs">
                  Neighborhoods
                </Link>
                <Link href="/about" className="nav-link text-xs">
                  About
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-[#e8e3da] bg-[#faf8f4] mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div>
                <div
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Buffalo Historic Homes
                </div>
                <p className="text-xs text-[#6b6560] leading-relaxed">
                  A community archive documenting Buffalo&apos;s historic
                  residential and civic architecture.
                </p>
              </div>
              <div>
                <div className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-3">
                  Explore
                </div>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/neighborhoods"
                      className="text-sm text-[#1a1a1a] hover:text-[#b8860b] transition-colors"
                    >
                      Neighborhoods
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="text-sm text-[#1a1a1a] hover:text-[#b8860b] transition-colors"
                    >
                      About This Project
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about#submit"
                      className="text-sm text-[#1a1a1a] hover:text-[#b8860b] transition-colors"
                    >
                      Submit a Property
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-3">
                  Contact
                </div>
                <p className="text-sm text-[#1a1a1a]">
                  hello@buffalohistorichomes.com
                </p>
                <p className="text-xs text-[#6b6560] mt-2">
                  To submit a property for the archive, or to share historical
                  photographs and documents.
                </p>
              </div>
            </div>
            <div className="border-t border-[#e8e3da] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-[#6b6560]">
                A community resource. Not affiliated with any contractor or
                commercial service.
              </p>
              <p className="text-xs text-[#6b6560]">
                © {new Date().getFullYear()} Buffalo Historic Homes
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
