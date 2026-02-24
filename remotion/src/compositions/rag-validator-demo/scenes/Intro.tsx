import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import type { RAGValidatorDemoProps } from '../schema';

type IntroProps = RAGValidatorDemoProps;

export const Intro: React.FC<IntroProps> = ({ productName, tagline, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleY = interpolate(frame, [10, 30], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bg = theme === 'dark' ? '#0f172a' : '#f8fafc';
  const textColor = theme === 'dark' ? '#f1f5f9' : '#0f172a';
  const accent = '#0284c7';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
      }}
    >
      <h1
        style={{
          fontFamily: 'system-ui, sans-serif',
          fontSize: 72,
          fontWeight: 800,
          color: textColor,
          margin: 0,
          transform: `translateY(${titleY}px)`,
        }}
      >
        {productName}
      </h1>
      <p
        style={{
          fontFamily: 'system-ui, sans-serif',
          fontSize: 32,
          color: accent,
          marginTop: 24,
          fontWeight: 600,
        }}
      >
        {tagline}
      </p>
    </div>
  );
};
