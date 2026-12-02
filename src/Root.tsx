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
      durationInFrames={600}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
