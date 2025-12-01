import React, { useState } from 'react';
import { usePizzaData } from '../../hooks/usePizzaData';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

export const OrdersView: React.FC = () => {
    const { data } = usePizzaData();
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    const allOrders = data?.rawOrders || [];

    // Filter orders
    const filteredOrders = allOrders.filter(order =>
        order.order_id.toString().includes(searchTerm) ||
        order.pizza_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.pizza_category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Order Management</h2>

            {/* Controls */}
            <div className="glass-panel p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search orders..."
                        value={searchTerm}
                        onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                        className="bg-white/5 border border-[var(--glass-border)] rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[var(--neon-blue)] w-full md:w-64"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 transition-colors">
                    <Filter size={18} />
                    <span>Filter</span>
                </button>
            </div>

            {/* Table */}
            <div className="glass-panel rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[var(--glass-border)] bg-white/5">
                                <th className="p-4 text-slate-400 font-medium text-sm">Order ID</th>
                                <th className="p-4 text-slate-400 font-medium text-sm">Date & Time</th>
                                <th className="p-4 text-slate-400 font-medium text-sm">Pizza</th>
                                <th className="p-4 text-slate-400 font-medium text-sm">Size</th>
                                <th className="p-4 text-slate-400 font-medium text-sm">Category</th>
                                <th className="p-4 text-slate-400 font-medium text-sm text-right">Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentOrders.length > 0 ? (
                                currentOrders.map((order, idx) => (
                                    <tr key={`${order.order_id}-${idx}`} className="border-b border-[var(--glass-border)] hover:bg-white/5 transition-colors">
                                        <td className="p-4 text-white font-mono text-sm">#{order.order_id}</td>
                                        <td className="p-4 text-slate-300 text-sm">{order.order_date} {order.order_time}</td>
                                        <td className="p-4 text-white text-sm font-medium">{order.pizza_name}</td>
                                        <td className="p-4 text-slate-300 text-sm">
                                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${order.pizza_size === 'L' ? 'bg-blue-500/20 text-blue-300' :
                                                    order.pizza_size === 'M' ? 'bg-green-500/20 text-green-300' :
                                                        order.pizza_size === 'S' ? 'bg-yellow-500/20 text-yellow-300' :
                                                            'bg-purple-500/20 text-purple-300'
                                                }`}>
                                                {order.pizza_size}
                                            </span>
                                        </td>
                                        <td className="p-4 text-slate-300 text-sm">{order.pizza_category}</td>
                                        <td className="p-4 text-[var(--neon-green)] font-mono text-sm text-right">${order.total_price.toFixed(2)}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-slate-500">
                                        {data ? 'No orders found matching your search.' : 'Loading orders data...'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="p-4 border-t border-[var(--glass-border)] flex items-center justify-between">
                        <span className="text-sm text-slate-400">
                            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredOrders.length)} of {filteredOrders.length} orders
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-lg hover:bg-white/5 text-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <span className="text-sm text-white font-medium">Page {currentPage} of {totalPages}</span>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-lg hover:bg-white/5 text-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
