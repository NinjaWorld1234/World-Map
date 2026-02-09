import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, ChevronRight, Activity } from 'lucide-react';
import type { AlertZone } from '../../types/events';

interface AlertsPanelProps {
    zones: AlertZone[];
    onZoneClick: (center: { lat: number; lng: number }) => void;
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ zones, onZoneClick }) => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';

    return (
        <aside className={`fixed top-24 bottom-24 w-64 glass-panel rounded-2xl z-40 p-5 overflow-y-auto hidden xl:block transition-all right-6`}>
            <div className={`flex items-center gap-2 mb-6 text-red-500 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <AlertTriangle className="w-5 h-5" />
                <h2 className="text-sm font-bold uppercase tracking-widest">{t('active_alerts') || 'Active Alerts'}</h2>
            </div>

            <div className="space-y-3">
                {zones.length === 0 ? (
                    <div className="text-center py-10 opacity-30">
                        <Activity className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-[10px] uppercase tracking-wider">No active threat zones</p>
                    </div>
                ) : (
                    zones.map(zone => (
                        <button
                            key={zone.id}
                            onClick={() => onZoneClick(zone.center)}
                            className={`w-full group text-left ${isRtl ? 'text-right' : 'text-left'} p-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-red-500/30 transition-all relative overflow-hidden`}
                        >
                            {zone.severity === 'critical' && (
                                <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-16 h-16 ${isRtl ? '-ml-8' : '-mr-8'} -mt-8 bg-red-500/10 blur-xl group-hover:bg-red-500/20 transition-all rounded-full`} />
                            )}

                            <div className={`flex items-center justify-between mb-1.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                <span className={`text-[8px] font-bold uppercase tracking-tighter px-1.5 py-0.5 rounded ${zone.severity === 'critical' ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
                                    }`}>
                                    {zone.severity}
                                </span>
                                <span className="text-[10px] font-mono text-gray-500">
                                    {new Date(zone.lastEventTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>

                            <div className={`flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                                <div>
                                    <h3 className="text-xs font-bold text-gray-200 group-hover:text-white transition-colors">
                                        {zone.dominantType ? `${zone.dominantType.charAt(0).toUpperCase() + zone.dominantType.slice(1)} Cluster` : `Grid Area ${zone.center.lat.toFixed(0)}° / ${zone.center.lng.toFixed(0)}°`}
                                    </h3>
                                    <div className={`flex items-center gap-2 mt-1 opacity-60 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                        <span className="text-[9px] font-medium">Intel: {zone.eventCount}</span>
                                        <div className="w-1 h-1 rounded-full bg-white/20" />
                                        <span className="text-[9px] font-medium text-blue-400 capitalize">{zone.dominantType} Active</span>
                                    </div>
                                </div>
                                <ChevronRight className={`w-4 h-4 text-gray-600 group-hover:text-red-500 transition-all transform ${isRtl ? 'rotate-180' : ''}`} />
                            </div>
                        </button>
                    ))
                )}
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 opacity-40">
                <p className="text-[9px] leading-relaxed italic">
                    Alert zones are generated automatically based on seismic cluster density and magnitude thresholds.
                </p>
            </div>
        </aside>
    );
};
