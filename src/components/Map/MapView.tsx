import React, { useState, useMemo, memo } from 'react';
import Map, { Source, Layer, NavigationControl, FullscreenControl, ScaleControl, Popup } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { AppEvent, EarthquakeEvent, EventFilters, AlertZone } from '../../types/events';
import { EventPopup } from './EventPopup';
import { HoverTooltip } from './HoverTooltip';
import countriesGeojson from '../../assets/countries.json';

const MAP_STYLE: any = {
    "version": 8,
    "sources": {
        "carto-dark": {
            "type": "raster",
            "tiles": ["https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png"],
            "tileSize": 256,
            "attribution": "&copy; OpenStreetMap contributors &copy; CARTO"
        }
    },
    "layers": [
        {
            "id": "carto-dark-layer",
            "type": "raster",
            "source": "carto-dark"
        }
    ],
    "sprite": "https://demotiles.maplibre.org/styles/osm-bright-gl-style/sprite",
    "glyphs": "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf"
};

interface MapViewProps {
    events: AppEvent[];
    filters: EventFilters;
    alertZones: AlertZone[];
    onMapLoad?: (map: any) => void;
    alarmCountry?: string | null;
}

export const MapView: React.FC<MapViewProps> = memo(({ events, filters, alertZones, onMapLoad, alarmCountry }) => {
    const [selectedEvent, setSelectedEvent] = useState<any>(null);
    const [hoveredEvent, setHoveredEvent] = useState<any>(null);
    const [selectedZone, setSelectedZone] = useState<AlertZone | null>(null);
    const [viewState, setViewState] = useState({
        longitude: 0,
        latitude: 20,
        zoom: 1.5
    });

    const eventGeojson = useMemo(() => {
        const features = events
            .filter(event => {
                if (!filters.types.includes(event.type)) return false;
                if (event.type === 'earthquake' && ((event as EarthquakeEvent).magnitude || 0) < filters.minSeverity) return false;
                return true;
            })
            .map(event => ({
                type: 'Feature' as const,
                id: event.id,
                geometry: {
                    type: 'Point' as const,
                    coordinates: [event.location.lng, event.location.lat]
                },
                properties: {
                    ...event,
                    magnitude: (event as EarthquakeEvent).magnitude || 0,
                    iconType: event.type
                }
            }));

        return { type: 'FeatureCollection' as const, features };
    }, [events, filters]);

    const zonesGeojson = useMemo(() => {
        const features = alertZones.map(zone => ({
            type: 'Feature' as const,
            id: zone.id,
            geometry: {
                type: 'Point' as const,
                coordinates: [zone.center.lng, zone.center.lat]
            },
            properties: { ...zone }
        }));
        return { type: 'FeatureCollection' as const, features };
    }, [alertZones]);

    const onMouseMove = (event: any) => {
        const { features, point: { x, y } } = event;
        const hoveredFeature = features?.find((f: any) => f.layer.id === 'unclustered-point');

        if (hoveredFeature) {
            setHoveredEvent({
                ...hoveredFeature.properties,
                location: JSON.parse(hoveredFeature.properties.location),
                x,
                y
            });
        } else {
            setHoveredEvent(null);
        }
    };

    const onMapClick = (event: any) => {
        const zoneFeature = event.features?.find((f: any) => f.layer.id === 'alert-zones-layer');
        if (zoneFeature) {
            setSelectedZone(zoneFeature.properties);
            setSelectedEvent(null);
            return;
        }
        const eventFeature = event.features?.find((f: any) => f.layer.id === 'unclustered-point');
        if (eventFeature) {
            setSelectedEvent(eventFeature.properties);
            setSelectedZone(null);
        }
    };

    return (
        <div className="w-full h-full bg-[#0a0a0b]">
            <Map
                {...viewState}
                onMove={evt => setViewState(evt.viewState)}
                onMouseMove={onMouseMove}
                onMouseLeave={() => setHoveredEvent(null)}
                onLoad={e => onMapLoad?.(e.target)}
                mapStyle={MAP_STYLE}
                style={{ width: '100%', height: '100%' }}
                onClick={onMapClick}
                interactiveLayerIds={['clusters', 'unclustered-point', 'alert-zones-layer']}
                cursor={hoveredEvent ? 'pointer' : 'grab'}
            >
                <NavigationControl position="top-left" />
                <FullscreenControl position="top-left" />
                <ScaleControl />

                {/* Global Country Alarm Layer */}
                <Source id="countries" type="geojson" data={countriesGeojson as any}>
                    <Layer
                        id="country-alarm-fill"
                        type="fill"
                        filter={['==', ['get', 'iso_a3'], alarmCountry || 'NONE']}
                        paint={{
                            'fill-color': '#ef4444',
                            'fill-opacity': 0.25
                        }}
                    />
                    <Layer
                        id="country-alarm-glow"
                        type="fill"
                        filter={['==', ['get', 'iso_a3'], alarmCountry || 'NONE']}
                        paint={{
                            'fill-color': '#ef4444',
                            'fill-opacity': 0.1
                        }}
                    />
                    <Layer
                        id="country-alarm-outline"
                        type="line"
                        filter={['==', ['get', 'iso_a3'], alarmCountry || 'NONE']}
                        paint={{
                            'line-color': '#ef4444',
                            'line-width': 2,
                            'line-blur': 5
                        }}
                    />
                </Source>

                <Source id="zones" type="geojson" data={zonesGeojson}>
                    <Layer
                        id="alert-zones-layer"
                        type="circle"
                        paint={{
                            'circle-radius': ['interpolate', ['linear'], ['zoom'], 1, 10, 5, 50, 10, 150],
                            'circle-color': ['case', ['==', ['get', 'severity'], 'critical'], '#ef4444', '#f59e0b'],
                            'circle-opacity': 0.1,
                            'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 1, 1, 10, 3],
                            'circle-stroke-color': ['case', ['==', ['get', 'severity'], 'critical'], '#ef4444', '#f59e0b'],
                            'circle-stroke-opacity': 0.4
                        }}
                    />
                </Source>

                <Source id="events" type="geojson" data={eventGeojson} cluster={true} clusterMaxZoom={14} clusterRadius={40}>
                    <Layer
                        id="clusters"
                        type="circle"
                        source="events"
                        filter={['has', 'point_count']}
                        paint={{
                            'circle-color': [
                                'step',
                                ['get', 'point_count'],
                                'rgba(59, 130, 246, 0.4)', // Subtle Blue
                                20, 'rgba(245, 158, 11, 0.5)', // Subtle Orange
                                60, 'rgba(239, 68, 68, 0.6)'  // Subtle Red
                            ],
                            'circle-radius': [
                                'step',
                                ['get', 'point_count'],
                                14, 20, 18, 60, 24
                            ],
                            'circle-stroke-width': 1.5,
                            'circle-stroke-color': 'rgba(255,255,255,0.15)'
                        }}
                    />
                    <Layer
                        id="cluster-count"
                        type="symbol"
                        source="events"
                        filter={['has', 'point_count']}
                        layout={{
                            'text-field': '{point_count_abbreviated}',
                            'text-size': 10,
                            'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
                            'text-allow-overlap': true
                        }}
                        paint={{ 'text-color': '#ffffff' }}
                    />

                    <Layer
                        id="unclustered-point"
                        type="circle"
                        source="events"
                        filter={['!', ['has', 'point_count']]}
                        paint={{
                            'circle-color': [
                                'match',
                                ['get', 'type'],
                                'earthquake', '#f59e0b',
                                'conflict', '#ef4444',
                                'cyber', '#a855f7',
                                'health', '#22c55e',
                                'disasters', '#eab308',
                                '#3b82f6'
                            ],
                            'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 4, 10, 8],
                            'circle-stroke-width': 1.5,
                            'circle-stroke-color': '#ffffff33'
                        }}
                    />

                    <Layer
                        id="event-icons"
                        type="symbol"
                        source="events"
                        filter={['!', ['has', 'point_count']]}
                        layout={{
                            'icon-image': [
                                'match',
                                ['get', 'type'],
                                'earthquake', 'rocket-15',
                                'conflict', 'fire-station-15',
                                'cyber', 'attraction-15',
                                'health', 'hospital-15',
                                'disasters', 'marker-15',
                                'dot-11'
                            ],
                            'icon-size': 0.8,
                            'icon-allow-overlap': true
                        }}
                    />

                    <Layer
                        id="pulse-layer"
                        type="circle"
                        source="events"
                        filter={['all', ['!', ['has', 'point_count']], ['>=', ['get', 'magnitude'], 6.0]]}
                        paint={{
                            'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 12, 10, 30],
                            'circle-color': '#ef4444',
                            'circle-opacity': ['interpolate', ['linear'], ['zoom'], 3, 0.4, 10, 0.2],
                            'circle-stroke-width': 2,
                            'circle-stroke-color': '#ef4444'
                        }}
                    />
                </Source>

                {hoveredEvent && !selectedEvent && (
                    <div
                        className="fixed pointer-events-none z-[100]"
                        style={{
                            left: hoveredEvent.x + 15,
                            top: hoveredEvent.y + 15
                        }}
                    >
                        <HoverTooltip event={hoveredEvent} />
                    </div>
                )}

                {selectedEvent && (
                    <Popup anchor="top" longitude={selectedEvent.location.lng} latitude={selectedEvent.location.lat} onClose={() => setSelectedEvent(null)} closeButton={false} maxWidth="none">
                        <EventPopup event={selectedEvent} onClose={() => setSelectedEvent(null)} />
                    </Popup>
                )}

                {selectedZone && (
                    <Popup anchor="top" longitude={selectedZone.center.lng} latitude={selectedZone.center.lat} onClose={() => setSelectedZone(null)} closeButton={false} maxWidth="none">
                        <div className="p-4 w-52 glass-panel border border-white/10 rounded-2xl shadow-2xl">
                            <h4 className="text-[10px] font-black uppercase text-red-500 mb-3 flex items-center justify-between">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                    ALERT SECTOR
                                </span>
                                <span className="bg-red-500/10 border border-red-500/20 text-red-500 px-1.5 py-0.5 rounded text-[8px] tracking-tighter">{selectedZone.severity}</span>
                            </h4>
                            <div className="space-y-2 text-[10px]">
                                <div className="flex justify-between text-gray-400"><span>Grid Events:</span> <span className="text-white font-mono font-bold">{selectedZone.eventCount}</span></div>
                                <div className="flex justify-between text-gray-400"><span>Dominant:</span> <span className="text-white uppercase font-bold text-[8px]">{selectedZone.dominantType}</span></div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/5">
                                <button
                                    onClick={() => setSelectedZone(null)}
                                    className="w-full py-1.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all rounded-lg text-[10px] uppercase font-bold tracking-widest"
                                >
                                    Close Analysis
                                </button>
                            </div>
                        </div>
                    </Popup>
                )}
            </Map>
        </div>
    );
});
