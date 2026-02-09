import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    const { range = 'day', feed = 'all' } = req.query;

    // Map range/feed to USGS GeoJSON URLs
    const USGS_BASE = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary';
    const url = `${USGS_BASE}/${feed}_${range}.geojson`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`USGS API responded with ${response.status}`);

        const data = await response.json();

        // Transform to NormalizedEvent
        const normalizedEvents = data.features.map((f: any) => ({
            id: f.id,
            type: "earthquake",
            title: f.properties.title,
            time: new Date(f.properties.time).toISOString(),
            lat: f.geometry.coordinates[1],
            lon: f.geometry.coordinates[0],
            severity: f.properties.mag,
            sourceName: "USGS",
            sourceUrl: f.properties.url,
            raw: f
        }));

        // Live Caching: 60s public, 2min stale
        res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120');
        res.status(200).json(normalizedEvents);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
}
