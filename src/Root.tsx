import React from 'react';
import {Composition} from 'remotion';
import {IndiaToUSA} from './IndiaToUSA';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="IndiaToUSA"
    component={IndiaToUSA}
    durationInFrames={600}
    fps={30}
    width={1920}
    height={1080}
  />
);
