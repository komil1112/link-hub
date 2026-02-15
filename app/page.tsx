'use client';

import { ShoppingBag, Factory, Code, Send, Instagram } from 'lucide-react';
import LinkCard from '@/components/LinkCard';
import { motion } from 'framer-motion';

export default function Home() {
    const links = [
        {
            title: "Uzum Market Do'konim",
            subtitle: "Electronics & Accessories",
            href: "https://uzum.uz",
            icon: ShoppingBag,
            variant: "primary" as const
        },
        {
            title: "Textile Factory",
            subtitle: "High Quality Fabric Manufacturer",
            href: "#",
            icon: Factory,
            variant: "default" as const
        },
        {
            title: "Vibe Coding Journey",
            subtitle: "My Development Portfolio",
            href: "#",
            icon: Code,
            variant: "default" as const
        },
        {
            title: "Telegram Channel",
            subtitle: "Join the community",
            href: "https://t.me",
            icon: Send,
            variant: "default" as const
        },
        {
            title: "Instagram",
            subtitle: "Follow my daily life",
            href: "https://instagram.com",
            icon: Instagram,
            variant: "default" as const
        }
    ];

    return (
        <main className="min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden relative">
            {/* Background gradients (Fixed to screen) */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Desktop: Full Screen Container */}
            <div className="w-full h-full relative flex flex-col z-10">
                <div className="w-full h-full px-6 py-6 md:px-16 md:py-12 flex flex-col md:grid md:grid-cols-2 md:gap-16 items-center md:items-center space-y-8 md:space-y-0 relative">
                    {/* Profile Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-center md:text-left space-y-4 w-full flex flex-col items-center md:items-start justify-center h-full"
                    >
                        <div className="relative inline-block">
                            <div className="w-32 h-32 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl relative z-10 transition-all duration-300">
                                {/* Fallback avatar if no image */}
                                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-4xl md:text-7xl">
                                    👨🏻‍💻
                                </div>
                            </div>
                            {/* Glow behind avatar */}
                            <div className="absolute inset-0 bg-purple-500/30 blur-2xl -z-10 rounded-full transform scale-110" />
                        </div>

                        <div>
                            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight text-white mb-2">Komil Ibrohimov</h1>
                            <p className="text-sm md:text-xl font-medium text-purple-400 uppercase tracking-widest mb-6">Build • Ship • Scale</p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-2 text-sm md:text-sm lg:text-base text-gray-400">
                                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default">Uzum Merchant</span>
                                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default">Textile Owner</span>
                                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default">Vibe Coder</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Links Section */}
                    <div className="w-full h-full flex flex-col justify-center items-center md:items-stretch space-y-3 md:space-y-4 overflow-y-auto md:overflow-visible py-4 no-scrollbar">
                        {links.map((link, index) => (
                            <LinkCard
                                key={index}
                                index={index}
                                {...link}
                            />
                        ))}
                    </div>
                </div>

                <motion.footer
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-600 z-20"
                >
                    Built with <span className="text-purple-500 font-bold">Vibe Coding</span> on Google Antigravity
                </motion.footer>
            </div>
        </main>
    );
}
