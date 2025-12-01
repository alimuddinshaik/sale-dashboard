import React from 'react';
import { Bar } from 'react-chartjs-2';
import type { ChartData as ChartDataType } from '../../types';
import type { ChartOptions } from 'chart.js';

interface SizeRevenueChartProps {
    data: ChartDataType['revenueBySize'];
}

export const SizeRevenueChart: React.FC<SizeRevenueChartProps> = ({ data }) => {
    // Sort sizes logically if possible (S, M, L, XL, XXL)
    const sizeOrder = ['S', 'M', 'L', 'XL', 'XXL'];
    const sortedData = [...data].sort((a, b) => {
        return sizeOrder.indexOf(a.size) - sizeOrder.indexOf(b.size);
    });

    const chartData = {
        labels: sortedData.map(d => d.size),
        datasets: [
            {
                label: 'Revenue ($)',
                data: sortedData.map(d => d.revenue),
                backgroundColor: 'rgba(99, 102, 241, 0.8)', // Neon Indigo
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
                text: 'Revenue by Size',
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
