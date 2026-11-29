
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

const cache = new Map();
const pending = new Map();

let nextRequestTime = 0;
let requestQueue = Promise.resolve();

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Keep requests at least 1.1 seconds apart.
function scheduleLookup(task) {
  const run = requestQueue.then(async () => {
    const delay = Math.max(0, nextRequestTime - Date.now());

    if (delay > 0) {
      await wait(delay);
    }

    nextRequestTime = Date.now() + 1100;
    return task();
  });

  requestQueue = run.catch(() => {});
  return run;
}

// Errands is for students in Thunder Bay, so look places up only inside the city.
// Without this, "Walmart" landed in Edmonton and "Superstore" in Nova Scotia.
// Box corners: west longitude, north latitude, east longitude, south latitude.
const SEARCH_AREA = '-89.5,48.6,-89.0,48.25';

// Ask the map service for one place inside the search area. Returns [lat, lon] or null.
async function searchOnce(query) {
  const params = new URLSearchParams({
    q: query,
    format: 'json',
    limit: '1',
    countrycodes: 'ca',
    viewbox: SEARCH_AREA,
    bounded: '1'
  });

  const response = await fetch(`${NOMINATIM_URL}?${params}`);

  if (!response.ok) {
    throw new Error('Location lookup is temporarily unavailable.');
  }

  const results = await response.json();
  if (!results.length) return null;

  const latitude = Number(results[0].lat);
  const longitude = Number(results[0].lon);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  return [latitude, longitude];
}

// Students type things like "Bartley Circle, Lakehead Residence", which matches nothing as a
// whole. Try the full text first, then each comma-separated part on its own.
function candidateQueries(query) {
  const parts = query.split(',').map((part) => part.trim()).filter(Boolean);
  return [...new Set([query, ...(parts.length > 1 ? parts : [])])];
}

// Convert a place name or address into [latitude, longitude], or null if it can't be found.
export async function geocodeLocation(location) {
  const query = location?.trim();

  if (!query) return null;

  const key = query.toLowerCase();

  if (cache.has(key)) {
    return cache.get(key);
  }

  if (pending.has(key)) {
    return pending.get(key);
  }

  const lookup = (async () => {
    for (const candidate of candidateQueries(query)) {
      // Each request waits its turn, to respect the service's one-request-a-second limit.
      const coordinates = await scheduleLookup(() => searchOnce(candidate));
      if (coordinates) {
        cache.set(key, coordinates);
        return coordinates;
      }
    }

    cache.set(key, null);
    return null;
  })();

  pending.set(key, lookup);

  try {
    return await lookup;
  } finally {
    pending.delete(key);
  }
}
