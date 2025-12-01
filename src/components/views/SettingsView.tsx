import React from 'react';
import { Bell, Globe, Save } from 'lucide-react';

export const SettingsView: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-white">System Settings</h2>

            <div className="glass-panel rounded-xl p-6 space-y-6">
                <div className="flex items-center gap-3 mb-6 border-b border-[var(--glass-border)] pb-4">
                    <Bell className="text-[var(--neon-blue)]" size={24} />
                    <div>
                        <h3 className="text-lg font-semibold text-white">Notifications</h3>
                        <p className="text-sm text-slate-400">Manage how you receive alerts</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-slate-300">Real-time Sales Alerts</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--neon-blue)]"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-slate-300">Anomaly Detection Notifications</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--neon-purple)]"></div>
                        </label>
                    </div>
                </div>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-6">
                <div className="flex items-center gap-3 mb-6 border-b border-[var(--glass-border)] pb-4">
                    <Globe className="text-[var(--neon-green)]" size={24} />
                    <div>
                        <h3 className="text-lg font-semibold text-white">General</h3>
                        <p className="text-sm text-slate-400">System preferences</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Currency</label>
                        <select className="w-full bg-black/20 border border-[var(--glass-border)] rounded-lg px-4 py-2 text-white focus:border-[var(--neon-blue)] outline-none">
                            <option>USD ($)</option>
                            <option>EUR (€)</option>
                            <option>GBP (£)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Time Zone</label>
                        <select className="w-full bg-black/20 border border-[var(--glass-border)] rounded-lg px-4 py-2 text-white focus:border-[var(--neon-blue)] outline-none">
                            <option>UTC-5 (Eastern Time)</option>
                            <option>UTC-8 (Pacific Time)</option>
                            <option>UTC+0 (GMT)</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button className="flex items-center gap-2 px-6 py-3 bg-[var(--neon-blue)] text-black font-bold rounded-lg hover:bg-blue-400 transition-colors shadow-[0_0_15px_rgba(0,243,255,0.4)]">
                    <Save size={18} />
                    Save Changes
                </button>
            </div>
        </div>
    );
};
