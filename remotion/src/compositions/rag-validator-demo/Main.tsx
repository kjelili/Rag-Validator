import React from 'react';
import { Sequence, useVideoConfig } from 'remotion';
import { Intro } from './scenes/Intro';
import type { RAGValidatorDemoProps } from './schema';
import { TRANSITION_DURATION_FRAMES } from './constants';

export const RAGValidatorDemoMain: React.FC<RAGValidatorDemoProps> = (props) => {
  const { durationInFrames } = useVideoConfig();
  const parsed = { ...props };

  return (
    <>
      <Sequence from={0} durationInFrames={durationInFrames} name="Intro">
        <Intro {...parsed} />
      </Sequence>
    </>
  );
};
