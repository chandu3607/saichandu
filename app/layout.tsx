import React from "react"
import type { Metadata } from 'next'
import { Sora, Bebas_Neue, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const sora = Sora({ subsets: ["latin"], variable: '--font-sans' });
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: '--font-heading' });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Sai Chandu | Front-end Developer',
  description: 'Frontend Developer with 5 years of experience designing and engineering high-performance digital solutions.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${bebas.variable} ${jetbrains.variable}`}>
      <head>
        
        <script async type="module" src="https://unpkg.com/@splinetool/viewer@1.12.42/build/spline-viewer.js"></script>
      </head>
      <body className={`font-sans antialiased overflow-x-hidden`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
