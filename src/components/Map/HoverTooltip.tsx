import React from 'react';
import { useTranslation } from 'react-i18next';
import type { AppEvent, EarthquakeEvent } from '../../types/events';

interface HoverTooltipProps {
    event: AppEvent;
}

export const HoverTooltip: React.FC<HoverTooltipProps> = ({ event }) => {
    const { t } = useTranslation();
    const isEarthquake = event.type === 'earthquake';
    const colorClass =
        event.type === 'earthquake' ? 'text-orange-400' :
            event.type === 'conflict' ? 'text-red-400' :
                event.type === 'cyber' ? 'text-purple-400' :
                    event.type === 'health' ? 'text-green-400' :
                        'text-yellow-400';

    return (
        <div className="p-3 min-w-[180px] glass-panel border border-white/10 rounded-xl shadow-2xl pointer-events-none">
            <div className="flex items-center gap-2 mb-2">
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${event.type === 'earthquake' ? 'bg-orange-400' :
                    event.type === 'conflict' ? 'bg-red-400' :
                        event.type === 'cyber' ? 'bg-purple-400' :
                            event.type === 'health' ? 'bg-green-400' :
                                'bg-yellow-400'
                    }`} />
                <span className={`text-[9px] font-black uppercase tracking-wider ${colorClass}`}>
                    {t(event.type)} {t('intel')}
                </span>
            </div>

            <h5 className="text-[11px] font-bold text-white leading-tight mb-1">
                {t(event.title) === event.title ? event.title : t(event.title)}
            </h5>

            <p className="text-[10px] text-gray-400 font-medium mb-2">
                {event.location.name ? (event.location.name.includes('Sector') ? t('global_sector') : event.location.name) : t('global_sector')}
            </p>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                <div className="flex flex-col">
                    <span className="text-[7px] text-gray-500 uppercase font-black">{t('severity')}</span>
                    <span className={`text-[9px] font-bold capitalize ${event.severity === 'critical' ? 'text-red-500' : 'text-orange-500'
                        }`}>
                        {event.severity}
                    </span>
                </div>

                {isEarthquake && (
                    <div className="flex flex-col border-l border-white/5 pl-2">
                        <span className="text-[7px] text-gray-500 uppercase font-black">{t('magnitude')}</span>
                        <span className="text-[9px] font-bold text-white">
                            {(event as EarthquakeEvent).magnitude.toFixed(1)}
                        </span>
                    </div>
                )}

                <div className="flex flex-col border-l border-white/5 pl-2">
                    <span className="text-[7px] text-gray-500 uppercase font-black">{t('source')}</span>
                    <span className="text-[9px] font-bold text-blue-400">
                        {event.source}
                    </span>
                </div>
            </div>
        </div>
    );
};
