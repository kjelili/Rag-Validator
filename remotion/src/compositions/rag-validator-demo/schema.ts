import { z } from 'zod';

export const RAGValidatorDemoSchema = z.object({
  tagline: z.string().default('If it\'s not grounded, it\'s not allowed.'),
  productName: z.string().default('RAG Truth Validator™'),
  theme: z.enum(['light', 'dark']).default('light'),
  durationSeconds: z.number().min(30).max(120).default(90),
});

export type RAGValidatorDemoProps = z.infer<typeof RAGValidatorDemoSchema>;

export const defaultRAGValidatorDemoProps: RAGValidatorDemoProps = {
  tagline: 'If it\'s not grounded, it\'s not allowed.',
  productName: 'RAG Truth Validator™',
  theme: 'light',
  durationSeconds: 90,
};

export function calculateMetadata({
  props,
}: {
  props: RAGValidatorDemoProps;
}): { durationInFrames: number } {
  const parsed = RAGValidatorDemoSchema.parse(props);
  const fps = 30;
  const durationInFrames = Math.round(parsed.durationSeconds * fps);
  return { durationInFrames };
}
