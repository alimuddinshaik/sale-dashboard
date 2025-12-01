import React from 'react';
import type { PizzaSale } from '../types';
import { Clock, ShoppingCart } from 'lucide-react';

interface LiveOrdersStreamProps {
    orders: PizzaSale[];
}

export const LiveOrdersStream: React.FC<LiveOrdersStreamProps> = ({ orders }) => {
    return (
        <div className="glass-panel rounded-xl p-0 overflow-hidden h-full flex flex-col">
            <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <ShoppingCart size={18} className="text-[var(--neon-blue)]" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-[var(--neon-blue)] rounded-full animate-ping" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-[var(--neon-blue)] rounded-full" />
                    </div>
                    <h3 className="font-semibold text-white">Live Orders Stream</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--neon-green)] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-green)] animate-pulse" />
                    LIVE
                </div>
            </div>

            <div className="overflow-y-auto overflow-x-hidden flex-1 p-2 space-y-2 custom-scrollbar">
                {orders.length === 0 ? (
                    <div className="text-center text-slate-500 py-8 text-sm">Waiting for live orders...</div>
                ) : (
                    orders.map((order, idx) => (
                        <div
                            key={`${order.order_id}-${idx}`}
                            className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-transparent hover:border-[var(--glass-border)] hover:bg-white/10 transition-all animate-slide-in group"
                        >
                            <div className="flex items-center gap-3 flex-1 min-w-0 mr-2">
                                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 group-hover:text-white group-hover:bg-[var(--neon-blue)]/20 group-hover:text-[var(--neon-blue)] transition-colors shrink-0">
                                    {order.pizza_size}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-slate-200 group-hover:text-white break-words">
                                        {order.pizza_name}
                                    </p>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Clock size={10} className="shrink-0" />
                                        <span className="shrink-0">{order.order_time}</span>
                                        <span className="text-slate-600 shrink-0">•</span>
                                        <span className="shrink-0">Qty: {order.quantity}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right shrink-0">
                                <p className="text-sm font-bold text-[var(--neon-green)]">
                                    ${order.total_price.toFixed(2)}
                                </p>
                                <p className="text-[10px] text-slate-500">#{order.order_id}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
