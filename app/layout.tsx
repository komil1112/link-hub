import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
    title: 'Komil Ibrohimov | Link Hub',
    description: 'Uzum Market Merchant & Textile Manufacturer',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={`${inter.variable} font-sans bg-[#0a0a0a] text-white min-h-screen flex flex-col items-center antialiased selection:bg-purple-500/30`}>
                {children}
            </body>
        </html>
    )
}
