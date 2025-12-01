import React from 'react';
import { Bar } from 'react-chartjs-2';
import type { ChartData as ChartDataType } from '../../types';
import type { ChartOptions } from 'chart.js';

interface HourlyTrendChartProps {
    data: ChartDataType['hourlySales'];
}

export const HourlyTrendChart: React.FC<HourlyTrendChartProps> = ({ data }) => {
    const chartData = {
        labels: data.map(d => d.hour),
        datasets: [
            {
                label: 'Sales ($)',
                data: data.map(d => d.sales),
                backgroundColor: 'rgba(245, 158, 11, 0.8)', // Neon Orange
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
                text: 'Hourly Sales Trend',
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
