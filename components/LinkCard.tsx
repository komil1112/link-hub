'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LinkCardProps {
    title: string;
    subtitle?: string;
    href: string;
    icon: LucideIcon;
    variant?: 'default' | 'primary' | 'outline';
    index: number;
}

export default function LinkCard({ title, subtitle, href, icon: Icon, variant = 'default', index }: LinkCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full"
        >
            <Link href={href} className="block w-full" target="_blank" rel="noopener noreferrer">
                <div className={cn(
                    "relative flex items-center p-4 rounded-2xl border transition-all duration-300 group overflow-hidden",
                    "glass backdrop-blur-md", // Base glass styles
                    variant === 'primary'
                        ? "border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-500/50 shadow-[0_0_20px_rgba(124,58,237,0.15)] hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                        : "border-white/10 hover:bg-white/5 hover:border-white/20"
                )}>
                    <div className={cn(
                        "p-3 rounded-xl mr-4 transition-colors relative z-10",
                        variant === 'primary' ? "bg-purple-500/20 text-purple-400 group-hover:text-purple-300" : "bg-white/5 text-gray-400 group-hover:text-white"
                    )}>
                        <Icon size={24} />
                    </div>

                    <div className="flex-1 relative z-10">
                        <h3 className={cn(
                            "font-medium text-lg",
                            variant === 'primary' ? "text-white" : "text-gray-200"
                        )}>
                            {title}
                        </h3>
                        {subtitle && (
                            <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 relative z-10">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17L17 7" />
                            <path d="M7 7h10v10" />
                        </svg>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
