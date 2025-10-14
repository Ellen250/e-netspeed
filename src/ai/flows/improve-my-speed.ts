'use server';

/**
 * @fileOverview A flow that provides smart suggestions to improve internet speed using AI.
 *
 * - improveMySpeed - A function that generates suggestions to improve internet speed.
 * - ImproveMySpeedInput - The input type for the improveMySpeed function.
 * - ImproveMySpeedOutput - The return type for the improveMySpeed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveMySpeedInputSchema = z.object({
  downloadSpeed: z.number().describe('The download speed in Mbps.'),
  uploadSpeed: z.number().describe('The upload speed in Mbps.'),
  ping: z.number().describe('The ping in ms.'),
  jitter: z.number().describe('The jitter in ms.'),
});
export type ImproveMySpeedInput = z.infer<typeof ImproveMySpeedInputSchema>;

const ImproveMySpeedOutputSchema = z.object({
  suggestions: z.string().describe('AI-generated suggestions to improve internet speed.'),
});
export type ImproveMySpeedOutput = z.infer<typeof ImproveMySpeedOutputSchema>;

export async function improveMySpeed(input: ImproveMySpeedInput): Promise<ImproveMySpeedOutput> {
  return improveMySpeedFlow(input);
}

const improveMySpeedPrompt = ai.definePrompt({
  name: 'improveMySpeedPrompt',
  input: {schema: ImproveMySpeedInputSchema},
  output: {schema: ImproveMySpeedOutputSchema},
  prompt: `You are an AI assistant that provides suggestions to improve internet speed based on the provided metrics.

  Download Speed: {{downloadSpeed}} Mbps
  Upload Speed: {{uploadSpeed}} Mbps
  Ping: {{ping}} ms
  Jitter: {{jitter}} ms

  Provide a list of actionable suggestions to improve the user's internet speed and network performance.
  Be specific and provide detailed steps if possible.`,
});

const improveMySpeedFlow = ai.defineFlow(
  {
    name: 'improveMySpeedFlow',
    inputSchema: ImproveMySpeedInputSchema,
    outputSchema: ImproveMySpeedOutputSchema,
  },
  async input => {
    const {output} = await improveMySpeedPrompt(input);
    return output!;
  }
);
