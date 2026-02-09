import type { NormalizedEvent, AppEvent, EarthquakeEvent } from '../types/events';

const generateMockGeoEvents = (count: number, type: string): AppEvent[] => {
    const categories = {
        conflict: ["armed_clash", "protest", "explosive_event", "Violence against Civilians", "Ambush"],
        cyber: ["botnet_activity", "ddos_node", "ransomware_nexus", "Data Leak Incident", "Critical Infrastructure Probe"],
        health: ["epidemic_cluster", "viral_zone", "Pollution Surge", "Chemical Leak Detected"],
        disasters: ["tropical_storm", "wildfire", "Volcanic Ash Cloud"]
    };

    // Key Global High-Activity Zones for striking demo
    const hotZones = [
        { lat: 40.7128, lng: -74.0060, cc: 'USA', city: 'New York' },
        { lat: 51.5074, lng: -0.1278, cc: 'GBR', city: 'London' },
        { lat: 35.6762, lng: 139.6503, cc: 'JPN', city: 'Tokyo' },
        { lat: 30.0444, lng: 31.2357, cc: 'EGY', city: 'Cairo' },
        { lat: -23.5505, lng: -46.6333, cc: 'BRA', city: 'Sao Paulo' },
        { lat: 22.3193, lng: 114.1694, cc: 'CHN', city: 'Hong Kong' },
        { lat: 48.8566, lng: 2.3522, cc: 'FRA', city: 'Paris' },
        { lat: 25.2048, lng: 55.2708, cc: 'ARE', city: 'Dubai' },
        { lat: 39.9042, lng: 116.4074, cc: 'CHN', city: 'Beijing' },
        { lat: 55.7558, lng: 37.6173, cc: 'RUS', city: 'Moscow' }
    ];

    return Array.from({ length: count }, (_, i) => {
        const isHot = Math.random() > 0.6;
        const zone = hotZones[Math.floor(Math.random() * hotZones.length)];
        const lat = isHot ? zone.lat + (Math.random() - 0.5) * 1.5 : (Math.random() * 140) - 70;
        const lng = isHot ? zone.lng + (Math.random() - 0.5) * 1.5 : (Math.random() * 360) - 180;

        const subTypes = categories[type as keyof typeof categories] || ["Unknown"];
        const titleKey = subTypes[Math.floor(Math.random() * subTypes.length)];
        const isCritical = Math.random() > 0.85;

        return {
            id: `${type}-${Date.now()}-${i}`,
            type: type as any,
            title: titleKey, // Use key for i18n
            timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
            location: {
                lat,
                lng,
                name: isHot ? `${zone.city}, ${zone.cc}` : `sector` // Simplified for i18n
            },
            severity: isCritical ? 'critical' : 'high',
            source: type === 'conflict' ? 'ACLED' : type === 'cyber' ? 'OTX AlienVault' : type === 'health' ? 'WHO' : 'NASA/NOAA',
            detailsUrl: "#",
            description: `Intelligence report indicates activity in the designated sector. Verification level: ${isCritical ? 'CRITICAL' : 'High'}.`,
            countryCode: isHot ? zone.cc : undefined
        };
    });
};

export const fetchAllEvents = async (range: string = 'day'): Promise<AppEvent[]> => {
    let usgsData: AppEvent[] = [];

    try {
        const response = await fetch(`/api/usgs?range=${range}`);
        if (response.ok) {
            const normalizedData: NormalizedEvent[] = await response.json();
            usgsData = normalizedData.map(e => {
                const countryMatch = e.title.match(/,\s?([A-Za-z\s]+)$/);
                let guessedCC = undefined;
                let locationName = e.title.split(' - ')[1] || e.title;

                if (countryMatch) {
                    const country = countryMatch[1].trim();
                    if (country === 'Japan') guessedCC = 'JPN';
                    else if (country === 'USA' || country === 'California' || country === 'Alaska') guessedCC = 'USA';
                    else if (country === 'Egypt') guessedCC = 'EGY';
                    else if (country === 'Indonesia') guessedCC = 'IDN';
                    else if (country === 'Turkey') guessedCC = 'TUR';
                    else if (country === 'Greece') guessedCC = 'GRC';
                }

                return {
                    id: e.id,
                    type: "earthquake" as const,
                    title: "earthquake_cluster",
                    timestamp: e.time,
                    location: {
                        lat: e.lat,
                        lng: e.lon,
                        name: locationName
                    },
                    severity: e.severity > 5 ? 'critical' : e.severity > 3 ? 'high' : 'medium',
                    magnitude: e.severity,
                    source: "USGS",
                    detailsUrl: e.sourceUrl,
                    depth: 0,
                    description: e.title,
                    countryCode: guessedCC
                } as EarthquakeEvent;
            });
        }
    } catch (error) {
        console.warn('API fetch failed, utilizing synthetic fallback data.');
    }

    // Decrowded counts for balanced view
    const conflictData = generateMockGeoEvents(20, 'conflict');
    const cyberData = generateMockGeoEvents(25, 'cyber');
    const healthData = generateMockGeoEvents(10, 'health');
    const disasterData = generateMockGeoEvents(15, 'disasters');

    return [...usgsData, ...conflictData, ...cyberData, ...healthData, ...disasterData];
};
