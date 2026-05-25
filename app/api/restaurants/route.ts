import { NextResponse } from 'next/server';

// Curated real Nellore restaurants used as fallback when OSM doesn't provide enough valid results
const CURATED_RESTAURANTS = [
  { name: 'Minerva Grand Nellore' },
  { name: 'Murali Krishna Restaurant' },
  { name: 'Komala Vilas' },
  { name: 'Mourya Family Restaurant' },
  { name: 'Adyar Anand Bhavan' },
  { name: 'Rayalaseema Ruchulu' },
  { name: 'Babu Icecreams' },
];

// Local restaurant images mapping
const LOCAL_RESTAURANT_IMAGES: Record<string, string> = {
  'minerva grand nellore': '/restaurants/minerva-grand.png',
  'murali krishna restaurant': '/restaurants/murali-krishna.png',
  'komala vilas': '/restaurants/komala-vilas.png',
  'mourya family restaurant': '/restaurants/mayuri.png',
  'adyar anand bhavan': '/restaurants/adyar-anand-bhavan.png',
  'rayalaseema ruchulu': '/restaurants/rayalaseema-ruchulu.png',
  'babu icecreams': '/restaurants/babu-icecreams.png',
};

// Curated area/address fallbacks for the curated restaurants
const CURATED_AREAS: Record<string, string> = {
  'minerva grand nellore': 'Dargamitta, Nellore',
  'murali krishna restaurant': 'Pogathota, Nellore',
  'komala vilas': 'Trunk Road, Nellore',
  'mourya family restaurant': 'Magunta Layout, Nellore',
  'adyar anand bhavan': 'Nellore, Andhra Pradesh',
  'rayalaseema ruchulu': 'Nellore, Andhra Pradesh',
  'babu icecreams': 'Nellore, Andhra Pradesh',
};

const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';
// Increase the result window so we can filter aggressively and still return 8 valid restaurants
const NELLORE_AREA_QUERY = `data=[out:json][timeout:45];
area["name"="Nellore"]["boundary"="administrative"]->.searchArea;
(
  node["amenity"="restaurant"](area.searchArea);
  way["amenity"="restaurant"](area.searchArea);
  relation["amenity"="restaurant"](area.searchArea);
);
out center 200;`;
const NELLORE_BBOX_QUERY = `data=[out:json][timeout:45];
[bbox:14.35,79.85,14.55,80.05];
(
  node["amenity"="restaurant"];
  way["amenity"="restaurant"];
  relation["amenity"="restaurant"];
);
out center 200;`;

const TABLE_TYPES_FALLBACK = {
  Standard: 10,
  Window: 4,
  Family: 3,
  Private: 2,
} as const;

type OverpassNode = {
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

type EnrichedRestaurant = {
  id: number;
  placeId: string;
  name: string;
  rating: number;
  address: string;
  location: string;
  photoUrl: string;
  openNow: null;
  source: 'openstreetmap' | 'curated';
  tableTypes: typeof TABLE_TYPES_FALLBACK;
};

function stableRatingFromId(id: number): number {
  const bucket = id % 9;
  return Math.round((4.0 + bucket * 0.1) * 10) / 10;
}

function getLocalImagePath(restaurantName?: string): string | null {
  if (!restaurantName) return null;
  const normalized = String(restaurantName).toLowerCase();
  return LOCAL_RESTAURANT_IMAGES[normalized] ?? null;
}

async function executeOverpassQuery(query: string): Promise<OverpassNode[]> {
  try {
    const response = await fetch(OVERPASS_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Seatify/1.0',
      },
      body: query,
    });

    console.log('Overpass status:', response.status);

    if (!response.ok) {
      console.error('Overpass API request failed:', response.status, response.statusText);
      return [];
    }

    const data = await response.json();
    const elements = Array.isArray(data.elements) ? data.elements : [];
    console.log(`Overpass API: ${elements.length} OSM restaurants found`);
    return elements;
  } catch (error) {
    console.error('Overpass API request failed:', error);
    return [];
  }
}

async function fetchOverpassRestaurants(): Promise<OverpassNode[]> {
  const areaResults = await executeOverpassQuery(NELLORE_AREA_QUERY);

  if (areaResults.length > 0) {
    return areaResults;
  }

  console.warn('Area search returned no restaurants. Falling back to bounding box search for Nellore.');
  const bboxResults = await executeOverpassQuery(NELLORE_BBOX_QUERY);

  return bboxResults;
}

function buildRestaurantFromOverpass(element: OverpassNode): EnrichedRestaurant {
  const rawName = element.tags?.name ?? 'Restaurant';
  let name = rawName;
  // Prefer addr:full, otherwise build from addr:street/addr:suburb/addr:city
  let address = element.tags?.['addr:full'] ?? '';
  if (!address) {
    const parts: string[] = [];
    if (element.tags?.['addr:street']) parts.push(element.tags['addr:street']);
    if (element.tags?.['addr:suburb']) parts.push(element.tags['addr:suburb']);
    if (element.tags?.['addr:city']) parts.push(element.tags['addr:city']);
    address = parts.join(', ');
  }
  // If still empty or equals name, try curated area fallback if name matches a curated entry
  const lowerName = String(name).toLowerCase();
  if (!address || address.trim().length === 0 || address.trim() === name.trim()) {
    if (CURATED_AREAS[lowerName]) {
      address = CURATED_AREAS[lowerName];
    } else {
      address = 'Nellore, Andhra Pradesh';
    }
  }
  const lat = element.center?.lat ?? element.lat ?? 14.4426;
  const lon = element.center?.lon ?? element.lon ?? 79.9865;
  
  // Check for local image mapping first, then fallback to curated images
  // Normalize name for matching local images and special casing
  let normalizedKey = String(name).toLowerCase().trim().replace(/[^a-z0-9\s]/gi, '').replace(/\s+/g, ' ');
  normalizedKey = normalizedKey.replace(/\badhyar\b/g, 'adyar');

  // Force canonical display name and images for known variants
  if (normalizedKey === 'adyar anand bhavan' || normalizedKey === 'adhyar anand bhavan') {
    name = 'Adyar Anand Bhavan';
  }

  // Always prefer local image mapping when available
  let photoUrl = getLocalImagePath(String(name).toLowerCase().trim()) ?? getLocalImagePath(normalizedKey);
  // Special force for Adyar and Babu
  if (String(name).toLowerCase().includes('adyar anand bhavan')) {
    photoUrl = '/restaurants/adyar-anand-bhavan.png';
    name = 'Adyar Anand Bhavan';
  }
  if (normalizedKey === 'babu icecreams' || String(name).toLowerCase().includes('babu icecreams')) {
    photoUrl = '/restaurants/babu-icecreams.png';
  }

  if (!photoUrl) {
    photoUrl = 'https://images.unsplash.com/photo-1541542684-8f6f5a9f3a6a';
  }

  return {
    id: element.id,
    placeId: `osm-${element.id}`,
    name,
    rating: stableRatingFromId(element.id),
    address,
    location: `${lat.toFixed(4)}, ${lon.toFixed(4)}`,
    photoUrl,
    openNow: null,
    source: 'openstreetmap',
    tableTypes: TABLE_TYPES_FALLBACK,
  };
}

function buildCuratedFallbackRestaurants(): EnrichedRestaurant[] {
  return CURATED_RESTAURANTS.map((r, idx) => {
    const photoUrl = getLocalImagePath(r.name) ?? 'https://images.unsplash.com/photo-1541542684-8f6f5a9f3a6a';
    return {
      id: 1000 + idx,
      placeId: `curated-${idx + 1}`,
      name: r.name,
      rating: 4.2,
      address: CURATED_AREAS[String(r.name).toLowerCase()] ?? 'Nellore, Andhra Pradesh',
      location: CURATED_AREAS[String(r.name).toLowerCase()] ?? 'Nellore, Andhra Pradesh',
      photoUrl,
      openNow: null,
      source: 'curated',
      tableTypes: TABLE_TYPES_FALLBACK,
    };
  });
}

export async function GET() {
  // Fetch a larger set of OSM elements and convert to enriched restaurants
  const elements = await fetchOverpassRestaurants();

  // Convert elements to enriched restaurants (keep original mapping for photos)
  const enrichedAll = elements.map(buildRestaurantFromOverpass);

  // Blacklist keywords that indicate non-dine-in businesses
  const blacklist = [
    // required blocked tokens
    'kms',
    'workshop',
    'garage',
    'repair',
    'auto',
    'service',
    'mechanic',
    // additional noisy tokens kept from previous list
    'shop',
    'store',
    'mart',
    'bakery',
    
  ];

  // Exact or strongly disallowed names (case-insensitive)
  const forbiddenNames = [
    'sunset grill',
    'riverbank bistro',
    'mountain view caf', // covers café/cafe
    'kms workshop',
    'princess',
    'princess restaurant',
  ];

  function isValidName(name?: string) {
    if (!name) return false;
    const n = name.trim();
    if (n.length < 3) return false;
    const lower = n.toLowerCase();
    // reject names that look generic or contain blacklist tokens
    if (lower.includes('unnamed') || lower.includes('toilets') || lower.includes('parking')) return false;
    for (const bad of blacklist) {
      if (lower.includes(bad)) return false;
    }
    for (const forbidden of forbiddenNames) {
      if (lower.includes(forbidden)) return false;
    }
    // must contain at least one letter
    if (!/[a-zA-Z]/.test(n)) return false;
    return true;
  }

  const validFromOsm: EnrichedRestaurant[] = enrichedAll.filter((r) => isValidName(r.name));

  function normalizeRestaurantName(name?: string) {
    let n = String(name ?? '').toLowerCase().trim();
    // Treat common Adyar spelling variants as the same restaurant
    n = n.replace(/\badhyar\b/g, 'adyar');
    // Remove punctuation and collapse spaces
    n = n.replace(/[^a-z0-9\s]/gi, '');
    n = n.replace(/\s+/g, ' ');
    return n;
  }



  const final: EnrichedRestaurant[] = [];
  const seenNames = new Set<string>();

  // Add unique OSM restaurants first, normalized by name
  for (const r of validFromOsm) {
    if (final.length >= 8) break;
    const normalized = normalizeRestaurantName(r.name);
    if (!normalized || seenNames.has(normalized)) continue;
    seenNames.add(normalized);
    final.push(r);
  }

  // If we don't have enough valid OSM entries, use curated fallback restaurants to fill remaining slots
  if (final.length < 8) {
    const fallbacks = buildCuratedFallbackRestaurants();
    for (const f of fallbacks) {
      if (final.length >= 8) break;
      const normalized = normalizeRestaurantName(f.name);
      if (!normalized || seenNames.has(normalized)) continue;
      seenNames.add(normalized);
      final.push(f);
    }
  }

  // Do not fall back to raw OSM elements as a "last resort" —
  // this prevents blocked/garbage entries (like KMS Workshop) from reappearing.

  // Sort alphabetically by restaurant name
  final.sort((a, b) => String(a.name).localeCompare(String(b.name)));

  console.log(`Returning ${final.length} restaurants (filtered from OSM + fallbacks)`);
  return NextResponse.json(final.slice(0, 8));
}
