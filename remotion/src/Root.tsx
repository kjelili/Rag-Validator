import React from 'react';
import { Composition } from 'remotion';
import { RAGValidatorDemoMain } from './compositions/rag-validator-demo/Main';
import {
  RAGValidatorDemoSchema,
  defaultRAGValidatorDemoProps,
  calculateMetadata,
} from './compositions/rag-validator-demo/schema';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RAGValidatorDemo"
        component={RAGValidatorDemoMain}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={defaultRAGValidatorDemoProps}
        schema={RAGValidatorDemoSchema}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};
