'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LinkCardProps {
    title: string;
    subtitle?: string;
    href: string;
    icon: LucideIcon;
    variant?: 'default' | 'primary';
    index: number;
}

export default function LinkCard({ title, subtitle, href, icon: Icon, variant = 'default', index }: LinkCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (index * 0.08), duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // Apple wipe ease
            whileHover={{ scale: 1.02 }}
            className="w-full"
        >
            <Link href={href} className="block w-full group relative" target="_blank" rel="noopener noreferrer">
                {/* Apple-Style Glass Card */}
                <div className={cn(
                    "relative flex items-center p-5 rounded-3xl transition-all duration-500 ease-out overflow-hidden border",
                    // Base Glass
                    "bg-white/[0.03] backdrop-blur-[24px] border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.03)]",
                    // Hover State
                    "group-hover:bg-white/[0.06] group-hover:border-white/[0.15] group-hover:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)]",
                    variant === 'primary' && "bg-white/[0.06] border-white/[0.12]"
                )}>
                    {/* Icon Container with Squircle */}
                    <div className={cn(
                        "w-12 h-12 flex items-center justify-center rounded-2xl mr-5 transition-transform duration-500 ease-out group-hover:scale-110",
                        "bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.05]",
                        variant === 'primary' ? "from-purple-500/20 to-blue-500/5 text-purple-300" : "text-white/70 group-hover:text-white"
                    )}>
                        <Icon size={22} strokeWidth={1.5} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-[17px] leading-tight tracking-tight text-white/95 group-hover:text-white transition-colors duration-300">
                                {title}
                            </h3>
                            {variant === 'primary' && (
                                <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/80 bg-white/10 rounded-full border border-white/5 backdrop-blur-sm">
                                    NEW
                                </span>
                            )}
                        </div>
                        {subtitle && (
                            <p className="text-[13px] text-zinc-400 font-medium tracking-wide mt-0.5 group-hover:text-zinc-300 transition-colors duration-300 truncate">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {/* Minimalist Arrow */}
                    <div className="text-white/20 group-hover:text-white/60 transition-all duration-500 transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17L17 7" />
                            <path d="M7 7h10v10" />
                        </svg>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
