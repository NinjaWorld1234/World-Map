import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { TopBar } from '../components/Layout/TopBar';
import { MapView } from '../components/Map/MapView';
import { LayersControl } from '../components/Map/LayersControl';
import { AlertsPanel } from '../components/Map/AlertsPanel';
import { StatusBar } from '../components/Layout/StatusBar';
import { AlertsPanelSkeleton } from '../components/Common/Skeleton';
import { ErrorState } from '../components/Common/ErrorState';
import type { AppEvent, EarthquakeEvent, EventFilters, AlertZone } from '../types/events';
import { fetchAllEvents } from '../services/api';

const HomeMap: React.FC = () => {
    const { i18n } = useTranslation();

    const [events, setEvents] = useState<AppEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdate, setLastUpdate] = useState('--:--');
    const [filters, setFilters] = useState<EventFilters>({
        types: ['earthquake', 'conflict', 'cyber', 'health', 'disasters'],
        timeRange: '24h',
        minSeverity: 0
    });

    const [mapRef, setMapRef] = useState<any>(null);
    const [alarmCountry, setAlarmCountry] = useState<string | null>(null);

    const refreshData = useCallback(async (showSkeleton = false) => {
        if (showSkeleton) setLoading(true);
        setError(null);

        try {
            const range = filters.timeRange === '24h' ? 'day' : filters.timeRange === '1h' ? 'hour' : 'week';
            const data = await fetchAllEvents(range);

            const criticalEvent = data.find(e => e.severity === 'critical' && e.countryCode);
            setAlarmCountry(criticalEvent?.countryCode || null);

            setEvents(data);
            setLastUpdate(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        } catch (err: any) {
            setError(err.message || "Failed to sync intelligence data.");
        } finally {
            setLoading(false);
        }
    }, [filters.timeRange]);

    useEffect(() => {
        refreshData(true);
        const interval = setInterval(() => refreshData(false), 60000); // 60s live-sync
        return () => clearInterval(interval);
    }, [refreshData]);

    // Calculate Alert Zones (Max Sensitivity for Live Real-time Environment)
    const alertZones = useMemo(() => {
        const grid: Record<string, AppEvent[]> = {};
        const GRID_SIZE = 4; // Wider grid to capture related seismic activity

        events.forEach(event => {
            const gridX = Math.floor(event.location.lng / GRID_SIZE);
            const gridY = Math.floor(event.location.lat / GRID_SIZE);
            const key = `${gridX},${gridY}`;
            if (!grid[key]) grid[key] = [];
            grid[key].push(event);
        });

        const zones: AlertZone[] = [];
        Object.entries(grid).forEach(([key, gridEvents]) => {
            const maxMag = Math.max(...gridEvents.map(e => (e as EarthquakeEvent).magnitude || 0));
            const count = gridEvents.length;

            // REAL-TIME THRESHOLDS:
            // Critical: Mag >= 5.0 OR Count >= 8
            // Active Area: Mag >= 2.0 OR Count >= 1
            if (maxMag >= 2.0 || count >= 1) {
                const [gridX, gridY] = key.split(',').map(Number);

                const typesCount: Record<string, number> = {};
                gridEvents.forEach(e => {
                    typesCount[e.type] = (typesCount[e.type] || 0) + 1;
                });
                const dominant = Object.entries(typesCount).sort((a, b) => b[1] - a[1])[0][0];

                zones.push({
                    id: `zone-${key}`,
                    center: {
                        lat: gridY * GRID_SIZE + GRID_SIZE / 2,
                        lng: gridX * GRID_SIZE + GRID_SIZE / 2
                    },
                    radiusKm: 40 + count * 10,
                    eventCount: count,
                    maxMagnitude: maxMag,
                    lastEventTime: gridEvents[0].timestamp,
                    severity: (maxMag >= 5.0 || count >= 12) ? 'critical' : 'high',
                    dominantType: dominant
                });
            }
        });

        return zones.sort((a, b) => b.maxMagnitude - a.maxMagnitude || b.eventCount - a.eventCount).slice(0, 10);
    }, [events]);

    const handleFlyTo = useCallback((center: { lat: number, lng: number }) => {
        if (mapRef) {
            mapRef.flyTo({
                center: [center.lng, center.lat],
                zoom: 4.5,
                speed: 1.2,
                essential: true
            });
        }
    }, [mapRef]);

    return (
        <div className="flex flex-col h-screen w-full relative overflow-hidden bg-[#0a0a0b]" dir={i18n.dir()}>
            <TopBar
                onSearch={(q) => console.log('Searching:', q)}
                lang={i18n.language}
                onLangChange={(l) => i18n.changeLanguage(l)}
                onRefresh={() => refreshData(true)}
                isLoading={loading}
            />

            <main className="flex-1 relative">
                <MapView
                    events={events}
                    filters={filters}
                    alertZones={alertZones}
                    onMapLoad={setMapRef}
                    alarmCountry={alarmCountry}
                />

                {loading && events.length === 0 ? (
                    <AlertsPanelSkeleton />
                ) : (
                    <AlertsPanel
                        zones={alertZones}
                        onZoneClick={handleFlyTo}
                    />
                )}

                <LayersControl
                    filters={filters}
                    onFilterChange={setFilters}
                />
            </main>

            <StatusBar
                eventCount={events.length}
                lastUpdate={lastUpdate}
            />

            {error && <ErrorState message={error} onRetry={() => refreshData(true)} />}

            {loading && events.length > 0 && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 px-4 py-2 bg-red-500/10 backdrop-blur-md rounded-full border border-red-500/30 text-red-500 text-[9px] font-black uppercase tracking-[0.2em] animate-pulse z-50 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                    Live Data Inbound
                </div>
            )}
        </div>
    );
};

export default HomeMap;
