import React from 'react';
import {Composition} from 'remotion';
import {IndiaToUSA} from './IndiaToUSA';
import {UniversalMap} from './UniversalMap';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="IndiaToUSA"
      component={IndiaToUSA}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />

    <Composition
      id="UniversalMap"
      component={UniversalMap}
      defaultProps={{
        originName: 'INDIA',
        destinationName: 'USA',
        origin: [77.2090, 28.6139],
        destination: [-74.0060, 40.7128],
      }}
      durationInFrames={600}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
