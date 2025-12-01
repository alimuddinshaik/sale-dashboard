import React, { useState, useEffect } from 'react';
import { Sliders, RefreshCw, DollarSign, TrendingUp } from 'lucide-react';

export const RevenueSimulator: React.FC = () => {
    const [priceIncrease, setPriceIncrease] = useState(0);
    const [volumeGrowth, setVolumeGrowth] = useState(0);
    const [baseRevenue, setBaseRevenue] = useState(817860); // Example base
    const [projectedRevenue, setProjectedRevenue] = useState(baseRevenue);

    useEffect(() => {
        const factor = (1 + priceIncrease / 100) * (1 + volumeGrowth / 100);
        setProjectedRevenue(baseRevenue * factor);
    }, [priceIncrease, volumeGrowth, baseRevenue]);

    const formatMoney = (val: number) => `$${val.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

    return (
        <div className="glass-panel rounded-xl p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Sliders className="text-[var(--neon-purple)]" size={20} />
                    <h3 className="text-lg font-semibold text-white">Revenue Simulator</h3>
                </div>
                <button
                    onClick={() => { setPriceIncrease(0); setVolumeGrowth(0); }}
                    className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
                >
                    <RefreshCw size={16} />
                </button>
            </div>

            <div className="space-y-8">
                {/* Sliders */}
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-400">Price Increase</span>
                            <span className="text-[var(--neon-blue)] font-bold">+{priceIncrease}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="50"
                            value={priceIncrease}
                            onChange={(e) => setPriceIncrease(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[var(--neon-blue)]"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-400">Volume Growth</span>
                            <span className="text-[var(--neon-purple)] font-bold">+{volumeGrowth}%</span>
                        </div>
                        <input
                            type="range"
                            min="-20"
                            max="50"
                            value={volumeGrowth}
                            onChange={(e) => setVolumeGrowth(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[var(--neon-purple)]"
                        />
                    </div>
                </div>

                {/* Results */}
                <div className="bg-white/5 rounded-xl p-4 border border-[var(--glass-border)]">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-slate-400">Projected Revenue</span>
                        <div className="flex items-center gap-1 text-[var(--neon-green)] text-xs font-bold">
                            <TrendingUp size={12} />
                            +{((projectedRevenue - baseRevenue) / baseRevenue * 100).toFixed(1)}%
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                        {formatMoney(projectedRevenue)}
                    </div>
                    <div className="text-xs text-slate-500">
                        vs Base: {formatMoney(baseRevenue)}
                    </div>
                </div>

                <div className="text-xs text-slate-500 italic text-center">
                    *Simulated projection based on current elasticity models.
                </div>
            </div>
        </div>
    );
};
