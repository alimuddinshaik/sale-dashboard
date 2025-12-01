import React from 'react';
import { usePizzaData } from '../../hooks/usePizzaData';
import { CategoryRevenueChart } from '../charts/CategoryRevenueChart';
import { SizeRevenueChart } from '../charts/SizeRevenueChart';
import { TopProductsChart } from '../charts/TopProductsChart';
import { IngredientChart } from '../charts/IngredientChart';

export const MenuPerformanceView: React.FC = () => {
    const { data } = usePizzaData();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Menu Performance</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[300px]">
                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Revenue by Category</h3>
                    <div className="flex-1 min-h-0 flex items-center justify-center">
                        {data && <CategoryRevenueChart data={data.charts.revenueByCategory} />}
                    </div>
                </div>
                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Sales by Size</h3>
                    <div className="flex-1 min-h-0">
                        {data && <SizeRevenueChart data={data.charts.revenueBySize} />}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Top Selling Pizzas</h3>
                    <div className="flex-1 min-h-0">
                        {data && <TopProductsChart data={data.charts.topPizzas} />}
                    </div>
                </div>
                <div className="glass-panel rounded-xl p-6 flex flex-col">
                    <h3 className="text-lg font-semibold text-white mb-4">Ingredient Analysis</h3>
                    <div className="flex-1 min-h-0">
                        {data && <IngredientChart data={data.charts.topIngredients} />}
                    </div>
                </div>
            </div>
        </div>
    );
};
