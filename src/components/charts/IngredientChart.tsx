import React from 'react';
import { Bar } from 'react-chartjs-2';
import type { ChartData as ChartDataType } from '../../types';
import type { ChartOptions } from 'chart.js';

interface IngredientChartProps {
    data: ChartDataType['topIngredients'];
}

export const IngredientChart: React.FC<IngredientChartProps> = ({ data }) => {
    const chartData = {
        labels: data.map(d => d.ingredient),
        datasets: [
            {
                label: 'Revenue ($)',
                data: data.map(d => d.revenue),
                backgroundColor: 'rgba(236, 72, 153, 0.8)', // Neon Pink
                borderRadius: 4,
                borderWidth: 0,
            },
        ],
    };

    const options: ChartOptions<'bar'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: 'Top Ingredients by Revenue',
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
                    display: false,
                },
                ticks: {
                    maxRotation: 45,
                    minRotation: 45
                }
            },
            y: {
                grid: {
                    color: '#f3f4f6',
                },
                beginAtZero: true,
            },
        },
    };

    return (
        <div className="w-full h-full min-h-0">
            <Bar data={chartData} options={options} />
        </div>
    );
};
