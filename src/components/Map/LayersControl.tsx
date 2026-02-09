import React from 'react';
import { useTranslation } from 'react-i18next';
import type { EventFilters } from '../../types/events';

interface LayersControlProps {
    filters: EventFilters;
    onFilterChange: (filters: EventFilters) => void;
}

export const LayersControl: React.FC<LayersControlProps> = ({ filters, onFilterChange }) => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';

    const onTypeToggle = (type: string) => {
        onFilterChange({
            ...filters,
            types: filters.types.includes(type)
                ? filters.types.filter(t => t !== type)
                : [...filters.types, type]
        });
    };

    const handleReset = () => {
        onFilterChange({
            types: ['earthquake', 'conflict', 'cyber', 'health', 'disasters'],
            timeRange: '24h',
            minSeverity: 0
        });
    };

    const layers = [
        { id: 'earthquake', label: t('earthquake'), color: 'bg-orange-500' },
        { id: 'conflict', label: t('conflict'), color: 'bg-red-500' },
        { id: 'cyber', label: t('cyber'), color: 'bg-purple-500' },
        { id: 'health', label: t('health'), color: 'bg-green-500' },
        { id: 'disasters', label: t('disasters'), color: 'bg-yellow-500' },
    ];

    return (
        <aside className={`fixed top-24 bottom-24 w-72 glass-panel rounded-2xl z-40 p-5 overflow-y-auto transition-all left-6`}>
            <div className={`flex items-center justify-between mb-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">{t('intelligence_console') || 'Intel Console'}</h2>
                <button
                    onClick={handleReset}
                    className="text-[10px] font-bold text-accent hover:underline uppercase tracking-tighter"
                >
                    {t('reset')}
                </button>
            </div>

            <div className="space-y-8">
                {/* Layers Section */}
                <section>
                    <h3 className={`text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3 px-1 ${isRtl ? 'text-right' : 'text-left'}`}>{t('layers')}</h3>
                    <div className="flex flex-col gap-2">
                        {layers.map(layer => (
                            <button
                                key={layer.id}
                                onClick={() => onTypeToggle(layer.id)}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl glass-panel transition-all border ${isRtl ? 'flex-row-reverse' : ''} ${filters.types.includes(layer.id)
                                    ? 'border-accent/40 bg-accent/10 opacity-100'
                                    : 'border-white/5 opacity-60 hover:opacity-100'
                                    }`}
                            >
                                <div className={`w-3 h-3 rounded-full ${layer.color} shadow-sm shadow-black/20`} />
                                <span className="text-xs font-medium whitespace-nowrap">{layer.label}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Time Range Section */}
                <section>
                    <h3 className={`text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 px-1 ${isRtl ? 'text-right' : 'text-left'}`}>{t('time_range')}</h3>
                    <div className="flex gap-1.5 p-1 bg-black/20 rounded-xl overflow-hidden">
                        {(['1h', '24h', '7d'] as const).map(range => (
                            <button
                                key={range}
                                onClick={() => onFilterChange({ ...filters, timeRange: range })}
                                className={`flex-1 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all text-center ${filters.timeRange === range
                                    ? 'bg-accent text-white shadow-lg shadow-accent/20'
                                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Severity Section */}
                <section>
                    <div className={`flex items-center justify-between mb-4 px-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">{t('severity')}</h3>
                        <span className="text-[10px] font-mono font-bold text-accent">+{filters.minSeverity}</span>
                    </div>
                    <div className="px-1">
                        <input
                            type="range"
                            min="0"
                            max="10"
                            step="0.5"
                            value={filters.minSeverity}
                            onChange={(e) => onFilterChange({ ...filters, minSeverity: parseFloat(e.target.value) })}
                            className="w-full accent-accent bg-white/10 h-1 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className={`flex justify-between mt-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                            <span className="text-[8px] font-black uppercase text-gray-600 tracking-tighter">Minimal</span>
                            <span className="text-[8px] font-black uppercase text-gray-600 tracking-tighter">Strategic</span>
                        </div>
                    </div>
                </section>
            </div>
        </aside>
    );
};
