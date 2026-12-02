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

export type UniversalMapProps = {
  originName: string;
  destinationName: string;
  origin: [number, number];
  destination: [number, number];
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

export const UniversalMap: React.FC<UniversalMapProps> = ({
  originName,
  destinationName,
  origin,
  destination,
}) => {
  const frame = useCurrentFrame();

  const interpolateRoute = geoInterpolate(origin, destination);

  const routeCoordinates = Array.from(
    {length: 181},
    (_, i) => interpolateRoute(i / 180),
  );

  const routePath = pathGenerator({
    type: 'LineString',
    coordinates: routeCoordinates,
  }) || '';

  const originPoint = projection(origin);
  const destinationPoint = projection(destination);

  const progress = interpolate(
    frame,
    [90, 450],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const marker = projection(interpolateRoute(progress));

  const intro = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const renderLocation = (
    point: [number, number] | null,
    name: string,
    color: string,
  ) => {
    if (!point) return null;

    const rightSide = point[0] > 1600;
    const labelX = point[0] + (rightSide ? -17 : 17);

    return (
      <g opacity={intro}>
        <circle
          cx={point[0]}
          cy={point[1]}
          r="23"
          fill={color}
          opacity=".17"
        />
        <circle
          cx={point[0]}
          cy={point[1]}
          r="8"
          fill={color}
        />
        <text
          x={labelX}
          y={point[1] - 17}
          textAnchor={rightSide ? 'end' : 'start'}
          fill="#FFFFFF"
          stroke="#071522"
          strokeWidth="5"
          paintOrder="stroke"
          fontSize="23"
          fontWeight="800"
          letterSpacing="2"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          {name.toUpperCase()}
        </text>
      </g>
    );
  };

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 45%, #12334A 0%, #071522 65%, #020711 100%)',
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

        {renderLocation(originPoint, originName, '#FFC66D')}

        {renderLocation(destinationPoint, destinationName, '#69E4F2')}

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
    </AbsoluteFill>
  );
};
