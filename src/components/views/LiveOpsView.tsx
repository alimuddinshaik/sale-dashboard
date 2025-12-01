import React from 'react';
import { usePizzaData } from '../../hooks/usePizzaData';
import { LiveKPICard } from '../LiveKPICard';
import { LiveOrdersStream } from '../LiveOrdersStream';
import { DollarSign, ShoppingBag, Pizza, TrendingUp } from 'lucide-react';

export const LiveOpsView: React.FC = () => {
    const { data, recentOrders } = usePizzaData();

    return (
        <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
            <h2 className="text-2xl font-bold text-white mb-2">Live Operations Center</h2>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
                <LiveKPICard
                    title="Total Revenue"
                    value={`$${data?.kpi.totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    trend={12.5}
                    color="blue"
                />
                <LiveKPICard
                    title="Total Orders"
                    value={data?.kpi.totalOrders.toLocaleString() || 0}
                    icon={ShoppingBag}
                    trend={8.2}
                    color="purple"
                />
                <LiveKPICard
                    title="Pizzas Sold"
                    value={data?.kpi.totalPizzasSold.toLocaleString() || 0}
                    icon={Pizza}
                    trend={-2.4}
                    color="orange"
                />
                <LiveKPICard
                    title="Avg Order Value"
                    value={`$${data?.kpi.avgOrderValue.toFixed(2)}`}
                    icon={TrendingUp}
                    trend={5.1}
                    color="green"
                />
            </div>

            {/* Live Stream */}
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Live Order Feed</h3>
                    <div className="flex-1 min-h-0">
                        <LiveOrdersStream orders={recentOrders} />
                    </div>
                </div>

                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-emerald-400 font-semibold">Operational</span>
                            </div>
                            <p className="text-sm text-emerald-200/70">All systems functioning normal.</p>
                        </div>
                        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                <span className="text-blue-400 font-semibold">Data Stream</span>
                            </div>
                            <p className="text-sm text-blue-200/70">Receiving real-time updates.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
