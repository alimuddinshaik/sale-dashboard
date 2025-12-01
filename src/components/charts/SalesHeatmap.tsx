import React from 'react';

interface SalesHeatmapProps {
    data: { hour: string; day: string; value: number }[];
}

export const SalesHeatmap: React.FC<SalesHeatmapProps> = ({ data }) => {
    // Generate 30 days of data
    const days = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i)); // Past 30 days
        return {
            label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'short' }),
            iso: date.toISOString().split('T')[0]
        };
    });

    const hours = Array.from({ length: 24 }, (_, i) => i);

    // Mock data generation with more variance for 30 days
    const getIntensity = (dayIndex: number, hour: number) => {
        // Simulating different patterns
        const isWeekend = (dayIndex % 7) === 5 || (dayIndex % 7) === 6;
        let base = Math.random() * 0.3;

        if (isWeekend && hour >= 18 && hour <= 22) base += 0.6; // Weekend dinner
        if (!isWeekend && hour >= 11 && hour <= 13) base += 0.5; // Weekday lunch
        if (!isWeekend && hour >= 18 && hour <= 20) base += 0.4; // Weekday dinner

        return Math.min(1, Math.max(0, base));
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* Header Row (Hours) */}
            <div className="flex mb-1 px-1">
                <div className="w-12 shrink-0"></div> {/* Spacer for Date labels */}
                {hours.filter(h => h % 3 === 0).map(h => ( // Show every 3rd hour to save space
                    <div key={h} className="flex-1 text-center text-[8px] text-slate-500">
                        {h}
                    </div>
                ))}
            </div>

            {/* Data Rows */}
            <div className="flex-1 flex flex-col justify-between min-h-0">
                {days.map((day, dayIdx) => (
                    <div key={day.iso} className="flex items-center flex-1 gap-[1px] my-[0.5px]">
                        <div className="w-12 shrink-0 text-[8px] text-slate-400 font-medium truncate leading-none">
                            {day.label}
                        </div>
                        {hours.map(h => {
                            const intensity = getIntensity(dayIdx, h);
                            return (
                                <div key={h} className="flex-1 h-full">
                                    <div
                                        className="w-full h-full rounded-[0.5px] transition-all hover:opacity-100 relative group"
                                        style={{
                                            backgroundColor: `rgba(0, 243, 255, ${intensity * 0.9 + 0.05})`,
                                            opacity: 0.7
                                        }}
                                    >
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-slate-900 text-white text-[10px] p-1.5 rounded z-20 whitespace-nowrap border border-[var(--glass-border)] shadow-xl pointer-events-none">
                                            {day.label} {h}:00 • {(intensity * 100).toFixed(0)}%
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};
