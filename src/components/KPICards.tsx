import React from 'react';
import { DollarSign, ShoppingBag, Pizza, TrendingUp } from 'lucide-react';

interface KPICardsProps {
    totalRevenue: number;
    totalOrders: number;
    totalPizzas: number;
    avgOrderValue: number;
}

export const KPICards: React.FC<KPICardsProps> = ({
    totalRevenue,
    totalOrders,
    totalPizzas,
    avgOrderValue,
}) => {
    const cards = [
        {
            title: 'Total Revenue',
            value: `$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            icon: DollarSign,
            color: 'text-green-600',
            bg: 'bg-green-50',
        },
        {
            title: 'Total Orders',
            value: totalOrders.toLocaleString(),
            icon: ShoppingBag,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
        },
        {
            title: 'Total Pizzas Sold',
            value: totalPizzas.toLocaleString(),
            icon: Pizza,
            color: 'text-orange-600',
            bg: 'bg-orange-50',
        },
        {
            title: 'Avg Order Value',
            value: `$${avgOrderValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            icon: TrendingUp,
            color: 'text-purple-600',
            bg: 'bg-purple-50',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {cards.map((card) => (
                <div key={card.title} className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">{card.title}</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                    </div>
                    <div className={`p-3 rounded-full ${card.bg}`}>
                        <card.icon className={`w-6 h-6 ${card.color}`} />
                    </div>
                </div>
            ))}
        </div>
    );
};
