export type EventType = 'earthquake' | 'conflict' | 'cyber' | 'health' | 'disasters';

export interface NormalizedEvent {
    id: string;
    type: "earthquake";
    title: string;
    time: string; // ISO
    lat: number;
    lon: number;
    severity: number; // magnitude
    sourceName: string;
    sourceUrl: string;
    raw: any;
}

export interface BaseEvent {
    id: string;
    type: EventType;
    title: string;
    timestamp: string;
    location: {
        lat: number;
        lng: number;
        name?: string;
    };
    severity: 'low' | 'medium' | 'high' | 'critical';
    source: string;
    detailsUrl?: string;
    url?: string;
    description?: string;
    countryCode?: string; // ISO A3 code
}

export interface EarthquakeEvent extends BaseEvent {
    type: 'earthquake';
    magnitude: number;
    depth?: number;
}

export interface AlertZone {
    id: string;
    center: { lat: number; lng: number };
    radiusKm: number;
    eventCount: number;
    maxMagnitude: number;
    lastEventTime: string;
    severity: 'high' | 'critical';
    dominantType?: string;
}

export type AppEvent = EarthquakeEvent | BaseEvent;

export interface EventFilters {
    types: string[];
    timeRange: '1h' | '24h' | '7d';
    minSeverity: number;
}
