import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Menu, Bell, Search } from 'lucide-react';

interface AppLayoutProps {
    children: React.ReactNode;
    currentView: string;
    onViewChange: (view: string) => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children, currentView, onViewChange }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#050b14] text-slate-200 font-sans selection:bg-[var(--neon-blue)] selection:text-black">
            <Sidebar
                isOpen={isSidebarOpen}
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                currentView={currentView}
                onViewChange={onViewChange}
            />

            <div className="lg:ml-64 min-h-screen flex flex-col transition-all duration-300">
                {/* Top Header */}
                <header className="sticky top-0 z-30 h-16 bg-[#050b14]/80 backdrop-blur-md border-b border-[var(--glass-border)] px-4 md:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                            <Menu size={24} />
                        </button>

                        {/* Search Bar */}
                        <div className="hidden md:flex items-center relative">
                            <Search size={18} className="absolute left-3 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search analytics..."
                                className="bg-white/5 border border-[var(--glass-border)] rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[var(--neon-blue)] focus:ring-1 focus:ring-[var(--neon-blue)] transition-all w-64"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors group">
                            <Bell size={20} className="group-hover:animate-swing" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--neon-purple)] rounded-full animate-ping" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--neon-purple)] rounded-full" />
                        </button>
                        <div className="h-8 w-px bg-[var(--glass-border)] mx-1" />
                        <button className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-white/5 transition-colors border border-transparent hover:border-[var(--glass-border)]">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-[#050b14]">
                                AD
                            </div>
                            <span className="text-sm font-medium hidden md:block">Admin</span>
                        </button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
};
