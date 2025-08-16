import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EasyTeddy Gadget",
  description: "Best Gadget plug in Nigeria",
   icons: {
    icon: "/favicon.ico",

  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
         {/* Stylish Nav */}
         <section className="bg-white/10 backdrop-blur-lg shadow-lg rounded-b-2xl border-b border-white/20">
        <nav className="flex justify-center gap-6 p-4 sticky top-0 z-50 backdrop-blur-lg bg-white/10 shadow-lg rounded-b-2xl border-b border-white/20">
         <Link href="/" className="flex items-center gap-2">
            <Image
              src="/icon.png" 
              alt="ETG"
              width={36}
              height={36}
              className="rounded"
            />
           
          </Link>

          <Link
            href="/"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            HOME
          </Link>

          <Link
            href="/shop"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            Shop NOW
          </Link>

          <Link
            href="/about"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            Contact Me
          </Link>

          <Link
            href="/signin"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            
            sign in
          </Link>

          <Link
            href="/signup"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-green-500/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            sign up
          </Link>
        
        </nav>
        </section>
        <main className="p-6">{children}</main>
        <section>
          <footer className="flex justify-center gap-8 p-6 mt-12 border-t border-black/20 bg-black/10 backdrop-blur-lg rounded-t-2xl shadow-lg">
            <p><Link href="/" className="text-blue-600 hover:underline font-medium">Home</Link></p>
            <p><Link href="/about" className="text-blue-600 hover:underline font-medium">About</Link></p>
           <p><Link href="/contact" className="text-green-600 hover:underline font-medium">Contact</Link></p>
            <p><Link href="/shop" className="text-purple-600 hover:underline font-medium">Shop</Link></p><br />
            <p> © 2025 EasyTeddy Gadgets. All rights reserved.</p>
          </footer>
        </section>
        
      </body>
    </html>
  );
}
