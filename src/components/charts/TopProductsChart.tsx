import React from 'react';
import { Bar } from 'react-chartjs-2';
import type { ChartData as ChartDataType } from '../../types';
import type { ChartOptions } from 'chart.js';

interface TopProductsChartProps {
    data: ChartDataType['topPizzas'];
}

export const TopProductsChart: React.FC<TopProductsChartProps> = ({ data }) => {
    const chartData = {
        labels: data.map(d => d.name),
        datasets: [
            {
                label: 'Quantity Sold',
                data: data.map(d => d.quantity),
                backgroundColor: 'rgba(16, 185, 129, 0.8)', // Neon Emerald
                borderRadius: 4,
                borderWidth: 0,
            },
        ],
    };

    const options: ChartOptions<'bar'> = {
        indexAxis: 'y' as const,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: 'Top 10 Best-Selling Pizzas',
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
        scales: {
            x: {
                grid: {
                    color: '#f3f4f6',
                },
                beginAtZero: true,
            },
            y: {
                grid: {
                    display: false,
                },
            },
        },
    };

    return (
        <div className="w-full h-full min-h-0">
            <Bar data={chartData} options={options} />
        </div>
    );
};
