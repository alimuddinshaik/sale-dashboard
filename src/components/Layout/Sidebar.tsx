import React from 'react';
import {
    LayoutDashboard,
    PieChart,
    TrendingUp,
    ShoppingBag,
    Settings,
    Zap,
    X
} from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
    currentView: string;
    onViewChange: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar, currentView, onViewChange }) => {
    const menuItems = [
        { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
        { id: 'live', icon: Zap, label: 'Live Ops' },
        { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
        { id: 'menu', icon: PieChart, label: 'Menu Perf' },
        { id: 'orders', icon: ShoppingBag, label: 'Orders' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={toggleSidebar}
            />

            {/* Sidebar Container */}
            <aside
                className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#050b14]/95 backdrop-blur-xl border-r border-[var(--glass-border)] transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex items-center justify-between p-6 border-b border-[var(--glass-border)]">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--neon-blue)] to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                            <span className="text-white font-bold text-lg">P</span>
                        </div>
                        <span className="text-xl font-bold text-white tracking-wide">Pizza<span className="text-[var(--neon-blue)]">Intel</span></span>
                    </div>
                    <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                <nav className="p-4 space-y-2">
                    {menuItems.map((item) => {
                        const active = currentView === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    onViewChange(item.id);
                                    if (window.innerWidth < 1024) toggleSidebar();
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${active
                                    ? 'bg-[rgba(0,243,255,0.1)] text-[var(--neon-blue)] border border-[rgba(0,243,255,0.2)] shadow-[0_0_10px_rgba(0,243,255,0.1)]'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                <item.icon size={20} className={active ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'} />
                                <span className="font-medium">{item.label}</span>
                                {item.label === 'Live Ops' && (
                                    <span className="ml-auto w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse shadow-[0_0_8px_var(--neon-green)]" />
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 left-0 w-full p-6 border-t border-[var(--glass-border)]">
                    <div className="glass-card p-4 rounded-xl bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
                            <span className="text-xs font-semibold text-[var(--neon-green)] uppercase tracking-wider">System Online</span>
                        </div>
                        <p className="text-xs text-slate-400">v2.4.0 Enterprise</p>
                    </div>
                </div>
            </aside>
        </>
    );
};
