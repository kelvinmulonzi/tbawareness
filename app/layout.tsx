import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import Image from 'next/image';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pamoja TB Group",
  description: "Together We Can End TB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen font-sans text-gray-900`}
      >
        {/* Header / Navigation */}
        <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-blue-100 shadow-sm">
                <Image
                  src="/assets/Pamoja logo (1).jpg"
                  alt="Pamoja Group Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-blue-900">Pamoja TB Group</span>
            </div>
            <nav className="hidden md:flex gap-8 text-sm font-semibold text-gray-600">
              <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
              <Link href="/programs" className="hover:text-blue-600 transition-colors">Programs</Link>
              <Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link
                href="/donate"
                className="hidden md:inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-2 text-sm font-bold text-white shadow-lg transition-all hover:shadow-blue-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </header>

        {children}

        {/* Footer */}
        <footer className="w-full py-12 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="relative w-8 h-8 overflow-hidden rounded-full bg-blue-100">
                    <Image
                      src="/assets/Pamoja logo (1).jpg"
                      alt="Pamoja Group Logo"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xl font-bold text-blue-900">Pamoja TB Group</span>
                </div>
                <p className="text-gray-500 text-sm max-w-xs">
                  A Community-Based Organization dedicated to eradicating Tuberculosis through community engagement, education, and patient support.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
                  <li><Link href="/about" className="hover:text-blue-600">About Us</Link></li>
                  <li><Link href="/programs" className="hover:text-blue-600">Programs</Link></li>
                  <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><Link href="#" className="hover:text-blue-600">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-blue-600">Terms of Service</Link></li>
                  <li><Link href="#" className="hover:text-blue-600">Cookie Policy</Link></li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-100">
              <p className="text-xs text-gray-400">© 2024 Pamoja TB Group. All rights reserved.</p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </div>
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
