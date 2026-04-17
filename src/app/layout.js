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
  title: "App de Notas",
  description: "Proyecto Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-900 text-white">


        <nav className="bg-gray-800 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

            <h1 className="font-bold text-lg"> NotesApp</h1>

            <div className="flex gap-4">
              <Link href="/" className="hover:text-indigo-400">Home</Link>
              <Link href="/notes" className="hover:text-indigo-400">Notes</Link>
              <Link href="/notes/create" className="hover:text-indigo-400">Crear</Link>
              <Link href="/about" className="hover:text-indigo-400">About</Link>
            </div>

            <div>
              <img
                src="/logo2.png"
                alt="perfil"
                className="w-8 h-8 rounded-full"
              />
            </div>

          </div>
        </nav>

        <main className="flex-1 p-6">
          {children}
        </main>

        <footer className="bg-gray-800 border-t border-white/10 text-center py-4 text-sm text-gray-400">
          © 2026 - Joaquín Rodriguez | App de Notas con Next.js
        </footer>

      </body>
    </html>
  );
}