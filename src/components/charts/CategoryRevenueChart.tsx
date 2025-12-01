import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import type { ChartData as ChartDataType } from '../../types';
import type { ChartOptions } from 'chart.js';

interface CategoryRevenueChartProps {
    data: ChartDataType['revenueByCategory'];
}

export const CategoryRevenueChart: React.FC<CategoryRevenueChartProps> = ({ data }) => {
    const chartData = {
        labels: data.map(d => d.category),
        datasets: [
            {
                data: data.map(d => d.revenue),
                backgroundColor: [
                    'rgba(14, 165, 233, 0.8)',   // Neon Blue
                    'rgba(139, 92, 246, 0.8)',   // Neon Purple
                    'rgba(34, 197, 94, 0.8)',    // Neon Green
                    'rgba(249, 115, 22, 0.8)',   // Neon Orange
                ],
                borderWidth: 1,
            },
        ],
    };

    const options: ChartOptions<'doughnut'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
            },
            title: {
                display: true,
                text: 'Revenue by Category',
                align: 'start',
                font: {
                    size: 16,
                    weight: 'bold',
                },
                padding: {
                    bottom: 20
                }
            },
        },
    };

    return (
        <div className="w-full h-full min-h-0 relative">
            <Doughnut data={chartData} options={options} />
        </div>
    );
};
