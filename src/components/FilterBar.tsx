import React from 'react';
import { Calendar, Filter } from 'lucide-react';

interface FilterBarProps {
    filters: {
        category: string;
        size: string;
    };
    onUpdateFilter: (key: 'category' | 'size', value: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({ filters, onUpdateFilter }) => {
    const [showDatePicker, setShowDatePicker] = React.useState(false);

    return (
        <div className="flex flex-wrap gap-4 items-center w-full">
            <div className="flex items-center gap-2 text-slate-400 mr-auto">
                <Filter size={20} />
                <span className="font-medium">Filters</span>
            </div>

            {/* Date Range Picker */}
            <div className="relative group">
                <button
                    onClick={() => setShowDatePicker(!showDatePicker)}
                    className="flex items-center gap-2 bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-lg px-4 py-2.5 hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] transition-all w-full md:w-auto"
                >
                    <Calendar size={18} />
                    <span>{showDatePicker ? 'Select Date' : 'Date Range'}</span>
                </button>

                {showDatePicker && (
                    <div className="absolute top-full left-0 mt-2 p-2 bg-slate-900 border border-[var(--glass-border)] rounded-xl shadow-xl z-50 animate-in fade-in zoom-in-95 duration-200">
                        <input
                            type="date"
                            className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg p-2.5 block w-full focus:ring-[var(--neon-blue)] focus:border-[var(--neon-blue)]"
                        />
                    </div>
                )}
            </div>

            {/* Category Filter */}
            <select
                value={filters.category}
                onChange={(e) => onUpdateFilter('category', e.target.value)}
                className="bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent block w-full sm:w-auto md:w-48 p-2.5 transition-all cursor-pointer hover:border-[var(--neon-blue)]"
            >
                <option value="All">All Categories</option>
                <option value="Classic">Classic</option>
                <option value="Veggie">Veggie</option>
                <option value="Supreme">Supreme</option>
                <option value="Chicken">Chicken</option>
            </select>

            {/* Size Filter */}
            <select
                value={filters.size}
                onChange={(e) => onUpdateFilter('size', e.target.value)}
                className="bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent block w-full sm:w-auto md:w-48 p-2.5 transition-all cursor-pointer hover:border-[var(--neon-blue)]"
            >
                <option value="All">All Sizes</option>
                <option value="S">Small</option>
                <option value="M">Medium</option>
                <option value="L">Large</option>
                <option value="XL">X-Large</option>
                <option value="XXL">XX-Large</option>
            </select>
        </div>
    );
};
