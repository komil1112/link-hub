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
        <html lang="en" className="dark">
            <body className={`${inter.variable} bg-background font-sans text-foreground antialiased min-h-screen flex flex-col items-center selection:bg-primary/30`}>
                {children}
            </body>
        </html>
    )
}
