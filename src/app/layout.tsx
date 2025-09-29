import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Medical Clinic",
  description: "Healthcare services website",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🏥 Medical Clinic</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        <main className="p-6">{children}</main>

        <footer className="bg-blue-600 text-white text-center p-4 mt-10">
          <p>© 2025 Medical Clinic. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
