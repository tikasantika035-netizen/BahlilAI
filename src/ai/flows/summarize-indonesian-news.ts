'use server';

/**
 * @fileOverview A flow to summarize recent Indonesian news on a given topic.
 *
 * - summarizeIndonesianNews - A function that summarizes Indonesian news.
 * - SummarizeIndonesianNewsInput - The input type for the summarizeIndonesianNews function.
 * - SummarizeIndonesianNewsOutput - The return type for the summarizeIndonesianNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeIndonesianNewsInputSchema = z.object({
  topic: z.string().describe('Topik untuk merangkum berita Indonesia.'),
});
export type SummarizeIndonesianNewsInput = z.infer<typeof SummarizeIndonesianNewsInputSchema>;

const SummarizeIndonesianNewsOutputSchema = z.object({
  summary: z.string().describe('Rangkuman berita terkini Indonesia mengenai topik tersebut.'),
});
export type SummarizeIndonesianNewsOutput = z.infer<typeof SummarizeIndonesianNewsOutputSchema>;

export async function summarizeIndonesianNews(input: SummarizeIndonesianNewsInput): Promise<SummarizeIndonesianNewsOutput> {
  return summarizeIndonesianNewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeIndonesianNewsPrompt',
  input: {schema: SummarizeIndonesianNewsInputSchema},
  output: {schema: SummarizeIndonesianNewsOutputSchema},
  prompt: `Anda adalah seorang ahli peringkasan berita yang berspesialisasi dalam peristiwa terkini di Indonesia. Rangkum berita terbaru dari Indonesia tentang topik berikut: {{{topic}}}`,
});

const summarizeIndonesianNewsFlow = ai.defineFlow(
  {
    name: 'summarizeIndonesianNewsFlow',
    inputSchema: SummarizeIndonesianNewsInputSchema,
    outputSchema: SummarizeIndonesianNewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
