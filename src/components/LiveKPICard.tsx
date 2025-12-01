import React, { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface LiveKPICardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: number;
    trendLabel?: string;
    color?: 'blue' | 'purple' | 'green' | 'orange';
}

export const LiveKPICard: React.FC<LiveKPICardProps> = ({
    title,
    value,
    icon: Icon,
    trend,
    trendLabel = 'vs last hour',
    color = 'blue'
}) => {
    const [animate, setAnimate] = useState(false);
    const [prevValue, setPrevValue] = useState(value);

    useEffect(() => {
        if (value !== prevValue) {
            setAnimate(true);
            const timer = setTimeout(() => setAnimate(false), 1000);
            setPrevValue(value);
            return () => clearTimeout(timer);
        }
    }, [value, prevValue]);

    const colors = {
        blue: 'text-[var(--neon-blue)] shadow-[0_0_10px_rgba(0,243,255,0.2)]',
        purple: 'text-[var(--neon-purple)] shadow-[0_0_10px_rgba(188,19,254,0.2)]',
        green: 'text-[var(--neon-green)] shadow-[0_0_10px_rgba(10,255,104,0.2)]',
        orange: 'text-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.2)]'
    };

    const iconColors = {
        blue: 'text-[var(--neon-blue)]',
        purple: 'text-[var(--neon-purple)]',
        green: 'text-[var(--neon-green)]',
        orange: 'text-orange-400'
    };

    return (
        <div className="glass-card rounded-xl p-5 relative overflow-hidden group">
            {/* Background Glow */}
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 blur-2xl transition-all duration-500 group-hover:opacity-20 ${color === 'blue' ? 'bg-[var(--neon-blue)]' :
                    color === 'purple' ? 'bg-[var(--neon-purple)]' :
                        color === 'green' ? 'bg-[var(--neon-green)]' : 'bg-orange-400'
                }`} />

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">{title}</h3>
                    <div className={clsx(
                        "text-2xl font-bold text-white tracking-tight transition-all duration-300",
                        animate ? "scale-110 neon-text" : ""
                    )}>
                        {value}
                    </div>
                </div>
                <div className={`p-2.5 rounded-lg bg-white/5 border border-[var(--glass-border)] ${colors[color]}`}>
                    <Icon size={20} className={iconColors[color]} />
                </div>
            </div>

            {trend !== undefined && (
                <div className="flex items-center gap-2 text-xs font-medium relative z-10">
                    <span className={clsx(
                        "px-1.5 py-0.5 rounded flex items-center gap-1",
                        trend >= 0 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    )}>
                        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
                    </span>
                    <span className="text-slate-500">{trendLabel}</span>
                </div>
            )}

            {/* Micro Sparkline Placeholder */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
    );
};
