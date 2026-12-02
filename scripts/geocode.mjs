import {writeFile} from 'node:fs/promises';

const originName = process.env.ORIGIN?.trim();
const destinationName = process.env.DESTINATION?.trim();

if (!originName || !destinationName) {
  throw new Error('ORIGIN and DESTINATION are required.');
}

async function geocode(place) {
  const url = new URL('https://nominatim.openstreetmap.org/search');

  url.searchParams.set('q', place);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '1');

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'QelorisUniversalMap/1.0',
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Geocoding failed for "${place}": HTTP ${response.status}`);
  }

  const results = await response.json();

  if (!results.length) {
    throw new Error(`Location not found: "${place}"`);
  }

  const result = results[0];

  return {
    coordinates: [Number(result.lon), Number(result.lat)],
    displayName: result.display_name,
  };
}

const origin = await geocode(originName);

await new Promise(resolve => setTimeout(resolve, 1100));

const destination = await geocode(destinationName);

const props = {
  originName: originName.toUpperCase(),
  destinationName: destinationName.toUpperCase(),
  origin: origin.coordinates,
  destination: destination.coordinates,
};

await writeFile('map-props.json', JSON.stringify(props, null, 2));

console.log('Origin:', origin.displayName);
console.log('Destination:', destination.displayName);
console.log('Coordinates saved to map-props.json');
