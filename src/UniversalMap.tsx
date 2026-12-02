import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import {
  geoNaturalEarth1,
  geoPath,
  geoInterpolate,
} from 'd3-geo';
import {feature} from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';

export const UNIVERSAL_MAP_CONFIG = {
  title: 'A JOURNEY ACROSS THE WORLD',
  subtitle: 'QELORIS • WORLD EXPLAINED',
  originName: 'NEW DELHI, INDIA',
  destinationName: 'NEW YORK, USA',
  origin: [77.2090, 28.6139] as [number, number],
  destination: [-74.0060, 40.7128] as [number, number],
};

const topology = worldData as any;
const countries = feature(
  topology,
  topology.objects.countries,
) as any;

const projection = geoNaturalEarth1().fitExtent(
  [[65, 115], [1855, 920]],
  countries,
);

const pathGenerator = geoPath(projection);
const mapPath = pathGenerator(countries) || '';

const interpolateRoute = geoInterpolate(
  UNIVERSAL_MAP_CONFIG.origin,
  UNIVERSAL_MAP_CONFIG.destination,
);

const routeCoordinates = Array.from(
  {length: 121},
  (_, i) => interpolateRoute(i / 120),
);

const routePath = pathGenerator({
  type: 'LineString',
  coordinates: routeCoordinates,
}) || '';

const originPoint = projection(UNIVERSAL_MAP_CONFIG.origin);
const destinationPoint = projection(UNIVERSAL_MAP_CONFIG.destination);

export const UniversalMap: React.FC = () => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [90, 450],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  const marker = projection(interpolateRoute(progress));
  const intro = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 45%, #12334A 0%, #071522 65%, #020711 100%)',
        fontFamily: 'Arial, Helvetica, sans-serif',
        overflow: 'hidden',
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        style={{position: 'absolute'}}
      >
        <defs>
          <filter id="mapGlow">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <linearGradient id="routeGradient">
            <stop offset="0%" stopColor="#FFC66D" />
            <stop offset="100%" stopColor="#69E4F2" />
          </linearGradient>
        </defs>

        <path
          d={mapPath}
          fill="#17445B"
          stroke="#72B9C9"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        <path
          d={routePath}
          fill="none"
          stroke="#69E4F2"
          strokeWidth="15"
          opacity=".25"
          filter="url(#mapGlow)"
        />

        <path
          d={routePath}
          fill="none"
          stroke="url(#routeGradient)"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength={1000}
          strokeDasharray="1000"
          strokeDashoffset={1000 * (1 - progress)}
        />

        {[originPoint, destinationPoint].map((point, i) => (
          <g key={i}>
            <circle
              cx={point?.[0]}
              cy={point?.[1]}
              r="20"
              fill={i === 0 ? '#FFC66D' : '#69E4F2'}
              opacity=".2"
            />
            <circle
              cx={point?.[0]}
              cy={point?.[1]}
              r="7"
              fill={i === 0 ? '#FFC66D' : '#69E4F2'}
            />
          </g>
        ))}

        {marker && (
          <g>
            <circle
              cx={marker[0]}
              cy={marker[1]}
              r="18"
              fill="#FFFFFF"
              opacity=".18"
            />
            <circle
              cx={marker[0]}
              cy={marker[1]}
              r="7"
              fill="#FFFFFF"
              stroke="#69E4F2"
              strokeWidth="3"
            />
          </g>
        )}
      </svg>

      <div
        style={{
          position: 'absolute',
          top: 75,
          left: 100,
          opacity: intro,
        }}
      >
        <div
          style={{
            color: '#69E4F2',
            fontSize: 19,
            letterSpacing: 7,
            fontWeight: 700,
          }}
        >
          {UNIVERSAL_MAP_CONFIG.subtitle}
        </div>

        <div
          style={{
            color: '#F4F8FC',
            fontSize: 48,
            fontWeight: 900,
            marginTop: 20,
          }}
        >
          {UNIVERSAL_MAP_CONFIG.title}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 100,
          left: 110,
          color: '#FFC66D',
          fontSize: 24,
          fontWeight: 800,
        }}
      >
        {UNIVERSAL_MAP_CONFIG.originName}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 100,
          right: 110,
          color: '#69E4F2',
          fontSize: 24,
          fontWeight: 800,
          textAlign: 'right',
        }}
      >
        {UNIVERSAL_MAP_CONFIG.destinationName}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 45,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#829BAE',
          fontSize: 15,
          letterSpacing: 5,
        }}
      >
        QELORIS • EXPLORE THE WORLD
      </div>
    </AbsoluteFill>
  );
};
