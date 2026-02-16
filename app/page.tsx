'use client';

import { ShoppingBag, Factory, Code, Send, Instagram } from 'lucide-react';
import LinkCard from '@/components/LinkCard';
import { motion } from 'framer-motion';

export default function Home() {
    const links = [
        {
            title: "Uzum Market Store",
            subtitle: "Premium Electronics",
            href: "https://uzum.uz",
            icon: ShoppingBag,
            variant: "primary" as const
        },
        {
            title: "Textile Factory",
            subtitle: "Global Fabric Manufacturer",
            href: "#",
            icon: Factory,
            variant: "default" as const
        },
        {
            title: "Vibe Coding",
            subtitle: "Full-Stack Development",
            href: "#",
            icon: Code,
            variant: "default" as const
        },
        {
            title: "Telegram Channel",
            subtitle: "Join the Community",
            href: "https://t.me",
            icon: Send,
            variant: "default" as const
        },
        {
            title: "Instagram",
            subtitle: "Lifestyle & Behind the Scenes",
            href: "https://instagram.com",
            icon: Instagram,
            variant: "default" as const
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    return (
        <main className="min-h-screen w-full bg-[#030303] flex flex-col md:flex-row items-center justify-center p-6 md:p-12 overflow-hidden font-sans selection:bg-white/20">

            {/* Cinematic Background Glows */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[180px] opacity-60 mix-blend-screen animate-pulse duration-[10000ms]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[150px] opacity-50 mix-blend-screen" />
            </div>

            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 relative z-10 h-full items-center">

                {/* Hero / Profile Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center md:items-start text-center md:text-left space-y-8"
                >
                    <div className="relative group">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden ring-1 ring-white/10 shadow-2xl relative z-10">
                            {/* Avatar or Memoji */}
                            <div className="w-full h-full bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center text-6xl">
                                👨🏻‍💻
                            </div>
                        </div>
                        {/* Subtle glow behind avatar */}
                        <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
                            Komil<br />Ibrohimov.
                        </h1>
                        <p className="text-lg md:text-2xl font-light text-zinc-400 tracking-wide max-w-md leading-relaxed">
                            Building digital products & scaling physical businesses.
                        </p>
                    </div>

                    {/* Minimalist Tags */}
                    <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-6 pt-2">
                        {['Entrepreneur', 'Manufacturer', 'Developer'].map((tag, i) => (
                            <span key={i} className="text-xs md:text-sm font-medium tracking-widest uppercase text-zinc-500 border-b border-transparent hover:border-zinc-500 hover:text-zinc-300 transition-all duration-300 pb-0.5 cursor-default">
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Staggered Links Section */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="w-full flex flex-col gap-4 max-w-md mx-auto md:max-w-none md:mx-0"
                >
                    {links.map((link, index) => (
                        <LinkCard
                            key={index}
                            index={index}
                            {...link}
                        />
                    ))}
                </motion.div>
            </div>

            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-6 left-0 right-0 text-center text-[10px] md:text-xs text-zinc-600 tracking-widest uppercase z-20"
            >
                Designed by Vibe Coding
            </motion.footer>
        </main>
    );
}
