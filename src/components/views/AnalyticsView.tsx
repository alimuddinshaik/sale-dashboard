import React from 'react';
import { usePizzaData } from '../../hooks/usePizzaData';
import { DailyTrendChart } from '../charts/DailyTrendChart';
import { HourlyTrendChart } from '../charts/HourlyTrendChart';
import { SalesHeatmap } from '../charts/SalesHeatmap';
import { RevenueSimulator } from '../RevenueSimulator';

export const AnalyticsView: React.FC = () => {
    const { data } = usePizzaData();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Advanced Analytics</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Sales Trends</h3>
                    <div className="flex-1 min-h-0">
                        {data && <DailyTrendChart data={data.charts.dailySales} />}
                    </div>
                </div>
                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Hourly Distribution</h3>
                    <div className="flex-1 min-h-0">
                        {data && <HourlyTrendChart data={data.charts.hourlySales} />}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[350px]">
                <div className="lg:col-span-2 glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Sales Heatmap</h3>
                    <div className="flex-1 min-h-0 overflow-hidden">
                        <SalesHeatmap data={[]} />
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <RevenueSimulator />
                </div>
            </div>
        </div>
    );
};
