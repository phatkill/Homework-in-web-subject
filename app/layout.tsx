import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Bài tập tuần 2',
  description: 'Bài tập Next.js, TypeScript và Tailwind CSS',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} min-h-screen bg-gray-50`}>
        <header className="bg-blue-600 text-white p-4">
          <div className="container mx-auto text-center">
            <h1 className="text-2xl font-bold">Bài tập tuần 2</h1>
            <nav className="mt-2">
              <ul className="flex space-x-4 justify-between sm:justify-center">
                <li><Link href="/" className="hover:underline">Trang chủ</Link></li>
                <li><Link href="/problem1" className="hover:underline">Bài 1</Link></li>
                <li><Link href="/problem2" className="hover:underline">Bài 2</Link></li>
              </ul>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-4">
          {children}
        </main>
        <footer className="bg-gray-800 text-white p-4 mt-auto">
          <div className="container mx-auto text-center">
            <p>&copy; 2025 - Bài tập Web - Next.js + TypeScript + Tailwind</p>
          </div>
        </footer>
      </body>
    </html>
  );
}