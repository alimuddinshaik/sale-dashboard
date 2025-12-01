import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface KPICardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: number;
    trendUp?: boolean;
    className?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, icon: Icon, trend }) => {
    return (
        <div className="glass-card rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon size={64} className="text-white" />
            </div>
            <div className="flex items-center justify-between mb-4 z-10">
                <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
                <div className="p-2 bg-white/5 rounded-lg">
                    <Icon className="text-blue-400" size={20} />
                </div>
            </div>
            <div className="z-10">
                <div className="text-3xl font-bold text-white mb-1 tracking-tight">{value}</div>
                {trend && (
                    <div className={clsx("flex items-center text-sm font-medium",
                        trend > 0 ? "text-emerald-400" : "text-rose-400"
                    )}>
                        <span>{trend > 0 ? '+' : ''}{trend}% from last month</span>
                    </div>
                )}
            </div>
        </div>
    );
};
