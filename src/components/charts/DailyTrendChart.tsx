import React from 'react';
import { Line } from 'react-chartjs-2';
import type { ChartData as ChartDataType } from '../../types';
import type { ChartOptions } from 'chart.js';

interface DailyTrendChartProps {
    data: ChartDataType['dailySales'];
}

export const DailyTrendChart: React.FC<DailyTrendChartProps> = ({ data }) => {
    const chartData = {
        labels: data.map(d => d.date),
        datasets: [
            {
                label: 'Daily Sales ($)',
                data: data.map(d => d.sales),
                fill: true,
                borderColor: '#0ea5e9', // Neon Blue
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4,
                borderWidth: 2,
            },
        ],
    };

    const options: ChartOptions<'line'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                mode: 'index',
                intersect: false,
            },
            title: {
                display: true,
                text: 'Daily Sales Trend',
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
                    maxTicksLimit: 10
                }
            },
            y: {
                grid: {
                    color: '#f3f4f6',
                },
                beginAtZero: true,
            },
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        }
    };

    return (
        <div className="w-full h-full min-h-0">
            <Line data={chartData} options={options} />
        </div>
    );
};
