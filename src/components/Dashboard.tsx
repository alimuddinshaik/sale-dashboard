import React from 'react';
import { usePizzaData } from '../hooks/usePizzaData';
import { LiveKPICard } from './LiveKPICard';
import { LiveOrdersStream } from './LiveOrdersStream';
import { FilterBar } from './FilterBar';
import { DollarSign, ShoppingBag, Pizza, TrendingUp, Download, Activity } from 'lucide-react';
import { DailyTrendChart } from './charts/DailyTrendChart';
import { HourlyTrendChart } from './charts/HourlyTrendChart';
import { CategoryRevenueChart } from './charts/CategoryRevenueChart';
import { SizeRevenueChart } from './charts/SizeRevenueChart';
import { TopProductsChart } from './charts/TopProductsChart';
import { IngredientChart } from './charts/IngredientChart';
import { SalesHeatmap } from './charts/SalesHeatmap';
import { AIInsightsPanel } from './AIInsightsPanel';
import { RevenueSimulator } from './RevenueSimulator';

export const Dashboard: React.FC = () => {
    const {
        data,
        loading,
        error,
        filters,
        updateFilter,
        recentOrders,
        currentTime,
        progress,
        insights,
        anomalies
    } = usePizzaData();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-slate-400">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--neon-blue)]"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen text-rose-400">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">Error Loading Data</h2>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-8">
            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3 mb-2">
                        Pizza Sales <span className="text-[var(--neon-blue)]">Intelligence</span>
                        <div className="px-3 py-1 rounded-full bg-[var(--neon-green)]/10 border border-[var(--neon-green)]/20 text-xs text-[var(--neon-green)] font-mono animate-pulse">
                            LIVE SYSTEM
                        </div>
                    </h1>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                        <span>{currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-600" />
                        <span>Simulation Progress: {(progress || 0).toFixed(1)}%</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="glass-panel rounded-xl p-1.5">
                        <FilterBar filters={filters} onUpdateFilter={updateFilter} />
                    </div>
                    <button className="glass-card px-5 py-2.5 rounded-xl text-sm font-medium hover:text-white transition-colors flex items-center gap-2 shadow-lg shadow-black/20">
                        <Download size={16} />
                        Export Report
                    </button>
                </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left Column: Strategy & Mix (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-8">
                    <div className="glass-panel rounded-2xl p-6">
                        <RevenueSimulator />
                    </div>

                    <div className="glass-panel rounded-2xl p-6 h-[350px] flex flex-col">
                        <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider border-b border-white/5 pb-2">Category Mix</h3>
                        <div className="flex-1 min-h-0 flex items-center justify-center">
                            {data && <CategoryRevenueChart data={data.charts.revenueByCategory} />}
                        </div>
                    </div>

                    <div className="glass-panel rounded-2xl p-6 h-[350px] flex flex-col">
                        <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider border-b border-white/5 pb-2">Size Distribution</h3>
                        <div className="flex-1 min-h-0">
                            {data && <SizeRevenueChart data={data.charts.revenueBySize} />}
                        </div>
                    </div>
                </div>

                {/* Center Column: Performance Trends (6 cols) */}
                <div className="lg:col-span-6 flex flex-col gap-8">
                    {/* Main Trend Chart */}
                    <div className="glass-panel rounded-2xl p-8 h-[450px] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-[var(--neon-blue)]/10 text-[var(--neon-blue)]">
                                    <Activity size={20} />
                                </div>
                                Real-Time Sales Velocity
                            </h3>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 rounded-lg bg-white/5 text-xs text-slate-400">Daily</span>
                                <span className="px-3 py-1 rounded-lg bg-[var(--neon-blue)]/20 text-[var(--neon-blue)] text-xs font-medium">Hourly</span>
                            </div>
                        </div>
                        <div className="flex-1 min-h-0 w-full">
                            {data && <DailyTrendChart data={data.charts.dailySales} />}
                        </div>
                    </div>

                    {/* Secondary Charts Grid */}
                    {/* Secondary Charts Grid */}
                    <div className="glass-panel rounded-2xl p-6 h-[450px] flex flex-col overflow-hidden">
                        <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider border-b border-white/5 pb-2">Heatmap Analysis</h3>
                        <div className="flex-1 min-h-0 rounded-lg bg-black/20 p-2">
                            <SalesHeatmap data={[]} />
                        </div>
                    </div>

                    {/* Tertiary Charts Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass-panel rounded-2xl p-6 h-[320px] flex flex-col">
                            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider border-b border-white/5 pb-2">Peak Hours</h3>
                            <div className="flex-1 min-h-0">
                                {data && <HourlyTrendChart data={data.charts.hourlySales} />}
                            </div>
                        </div>
                        <div className="glass-panel rounded-2xl p-6 h-[320px] flex flex-col">
                            <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider border-b border-white/5 pb-2">Ingredient Consumption</h3>
                            <div className="flex-1 min-h-0">
                                {data && <IngredientChart data={data.charts.topIngredients} />}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Real-Time & Insights (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-8">
                    <div className="h-auto min-h-[200px]">
                        <AIInsightsPanel insights={insights} anomalies={anomalies} />
                    </div>

                    <div className="h-[500px]">
                        <LiveOrdersStream orders={recentOrders} />
                    </div>

                    <div className="glass-panel rounded-2xl p-6 h-[400px] flex flex-col">
                        <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider border-b border-white/5 pb-2">Top Sellers</h3>
                        <div className="flex-1 min-h-0">
                            {data && <TopProductsChart data={data.charts.topPizzas.slice(0, 5)} />}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
