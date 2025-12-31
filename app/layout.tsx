import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Eden Foundation - Interactive Service Map',
  description: 'Discover Eden Foundation\'s impact across Taiwan through our interactive map. Real stories, real people, real impact in communities across the island.',
  keywords: 'Eden Foundation, Taiwan, charity, social services, community impact, interactive map',
  authors: [{ name: 'Eden Foundation' }],
  creator: 'Eden Foundation',
  publisher: 'Eden Foundation',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://edenfoundation.org'),
  openGraph: {
    title: 'Eden Foundation - Interactive Service Map',
    description: 'Discover Eden Foundation\'s impact across Taiwan through our interactive map. Real stories, real people, real impact in communities across the island.',
    url: 'https://edenfoundation.org',
    siteName: 'Eden Foundation',
    locale: 'zh_TW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eden Foundation - Interactive Service Map',
    description: 'Discover Eden Foundation\'s impact across Taiwan through our interactive map.',
    creator: '@edenfoundation',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'verification-token',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          <header className="border-b">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-eden-green rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">E</span>
                  </div>
                  <h1 className="text-xl font-bold text-eden-green">
                    Eden Foundation
                  </h1>
                </div>
                <nav className="hidden md:flex space-x-6">
                  <a href="/" className="text-foreground hover:text-eden-green transition-colors">
                    首頁
                  </a>
                  <a href="/stories" className="text-foreground hover:text-eden-green transition-colors">
                    故事地圖
                  </a>
                  <a href="/about" className="text-foreground hover:text-eden-green transition-colors">
                    關於我們
                  </a>
                </nav>
              </div>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t bg-gray-50">
            <div className="container mx-auto px-4 py-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-6 h-6 bg-eden-green rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs">E</span>
                    </div>
                    <span className="font-bold text-eden-green">Eden Foundation</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    為台灣社區帶來希望與改變的慈善基金會
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-4">快速連結</h3>
                  <ul className="space-y-2 text-sm">
                    <li><a href="/" className="text-gray-600 hover:text-eden-green">首頁</a></li>
                    <li><a href="/stories" className="text-gray-600 hover:text-eden-green">故事地圖</a></li>
                    <li><a href="/about" className="text-gray-600 hover:text-eden-green">關於我們</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-4">聯絡我們</h3>
                  <p className="text-sm text-gray-600">
                    Email: contact@edenfoundation.org<br />
                    Phone: +886-2-1234-5678
                  </p>
                </div>
              </div>
              <div className="border-t pt-8 mt-8 text-center text-sm text-gray-600">
                © 2024 Eden Foundation. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}