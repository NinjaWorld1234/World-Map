import React from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, MapPin, Activity, ExternalLink, X } from 'lucide-react';
import type { EarthquakeEvent } from '../../types/events';

interface EventPopupProps {
    event: any; // Using any temporarily to bypass strict union checks if they persist
    onClose: () => void;
}

export const EventPopup: React.FC<EventPopupProps> = ({ event, onClose }) => {
    const { t } = useTranslation();

    const isEarthquake = event.type === 'earthquake';
    const magnitude = isEarthquake ? (event as EarthquakeEvent).magnitude : 0;

    return (
        <div className="w-64 p-1">
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Activity className={`w-4 h-4 ${isEarthquake ? 'text-orange-500' : 'text-accent'}`} />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-accent opacity-80">
                        {t(event.type)}
                    </span>
                </div>
                <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-3 h-3 text-gray-500" />
                </button>
            </div>

            <h3 className="text-sm font-bold mb-1 leading-tight">{event.title}</h3>
            <p className="text-[10px] text-gray-400 mb-4 line-clamp-2">
                {event.description || (isEarthquake ? `Magnitude ${magnitude} earthquake detected.` : '')}
            </p>

            <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span className="text-[10px]">{event.timestamp ? new Date(event.timestamp).toLocaleString() : 'Recent'}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-3 h-3" />
                    <span className="text-[10px] font-medium truncate block">
                        {event.location?.name || `${event.location?.lat?.toFixed(2) || 0}, ${event.location?.lng?.toFixed(2) || 0}`}
                    </span>
                </div>

                {isEarthquake && (
                    <div className="flex items-center gap-2 text-orange-500 font-bold">
                        <span className="text-[10px] uppercase tracking-widest opacity-80">Magnitude</span>
                        <span className="text-xs bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                            {magnitude}
                        </span>
                    </div>
                )}
            </div>

            <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] text-gray-500 uppercase font-medium">Source: {event.source}</span>
                {(event.detailsUrl || event.url) && (
                    <a
                        href={event.detailsUrl || event.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-accent hover:text-white transition-colors text-[10px] font-medium"
                    >
                        <span>{t('details')}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                )}
            </div>
        </div>
    );
};
