import React from 'react';
import { Brain, AlertTriangle, TrendingUp, Info } from 'lucide-react';
import type { Insight, Anomaly } from '../types';

interface AIInsightsPanelProps {
    insights: Insight[];
    anomalies: Anomaly[];
}

export const AIInsightsPanel: React.FC<AIInsightsPanelProps> = ({ insights, anomalies }) => {
    return (
        <div className="glass-panel rounded-xl p-6 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-6">
                <Brain className="text-[var(--neon-purple)]" size={24} />
                <h3 className="text-lg font-semibold text-white">AI Intelligence</h3>
            </div>

            <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2">
                {/* Anomalies Section */}
                {anomalies.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Detected Anomalies</h4>
                        {anomalies.slice(0, 3).map((anomaly, idx) => (
                            <div key={idx} className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 flex items-start gap-3">
                                <AlertTriangle className="text-rose-400 shrink-0 mt-0.5" size={16} />
                                <div>
                                    <p className="text-sm text-rose-200">
                                        Unusual sales detected on <span className="font-mono">{anomaly.date}</span>
                                    </p>
                                    <p className="text-xs text-rose-400/80 mt-1">
                                        Deviation: {anomaly.deviation > 0 ? '+' : ''}{anomaly.deviation.toFixed(0)} orders vs expected
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* General Insights */}
                <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Strategic Insights</h4>
                    {insights.map((insight, idx) => (
                        <div
                            key={idx}
                            className={`rounded-lg p-3 flex items-start gap-3 border ${insight.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20' :
                                    insight.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20' :
                                        'bg-blue-500/10 border-blue-500/20'
                                }`}
                        >
                            {insight.type === 'success' ? <TrendingUp className="text-emerald-400 shrink-0 mt-0.5" size={16} /> :
                                insight.type === 'warning' ? <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} /> :
                                    <Info className="text-blue-400 shrink-0 mt-0.5" size={16} />}

                            <div>
                                <p className={`text-sm ${insight.type === 'success' ? 'text-emerald-200' :
                                        insight.type === 'warning' ? 'text-amber-200' :
                                            'text-blue-200'
                                    }`}>
                                    {insight.message}
                                </p>
                                {insight.metric && (
                                    <span className="inline-block mt-1.5 text-[10px] px-1.5 py-0.5 rounded bg-black/20 font-medium">
                                        {insight.metric}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
