import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from './components/layout/Header'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import AuthProvider from './components/AuthProvider'

const inter = Inter({ subsets: ['latin'] })

// Metadata can't be used in client components, so we need to move it
export const metadata: Metadata = {
  title: 'TovarPlus.kz - Интернет-магазин',
  description: 'Купить товары в Казахстане',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="kk">
      <body className={inter.className}>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-[150px]">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster position="top-center" />
        </AuthProvider>
      </body>
    </html>
  );
} 