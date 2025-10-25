'use server';
/**
 * @fileOverview A flow to retrieve facts about Indonesia.
 *
 * - retrieveFactAboutIndonesia - A function that retrieves a fact about Indonesia based on a user question.
 * - RetrieveFactAboutIndonesiaInput - The input type for the retrieveFactAboutIndonesia function.
 * - RetrieveFactAboutIndonesiaOutput - The return type for the retrieveFactAboutIndonesia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RetrieveFactAboutIndonesiaInputSchema = z.object({
  question: z.string().describe('Sebuah pertanyaan tentang budaya, geografi, atau sejarah Indonesia.'),
});
export type RetrieveFactAboutIndonesiaInput = z.infer<typeof RetrieveFactAboutIndonesiaInputSchema>;

const RetrieveFactAboutIndonesiaOutputSchema = z.object({
  fact: z.string().describe('Fakta yang relevan tentang Indonesia.'),
});
export type RetrieveFactAboutIndonesiaOutput = z.infer<typeof RetrieveFactAboutIndonesiaOutputSchema>;

export async function retrieveFactAboutIndonesia(input: RetrieveFactAboutIndonesiaInput): Promise<RetrieveFactAboutIndonesiaOutput> {
  return retrieveFactAboutIndonesiaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'retrieveFactAboutIndonesiaPrompt',
  input: {schema: RetrieveFactAboutIndonesiaInputSchema},
  output: {schema: RetrieveFactAboutIndonesiaOutputSchema},
  prompt: `Anda adalah asisten AI yang berspesialisasi dalam memberikan fakta tentang Indonesia. Pengguna akan mengajukan pertanyaan tentang budaya, geografi, atau sejarah Indonesia. Berikan satu fakta yang relevan sebagai jawaban atas pertanyaan tersebut.\n\nQuestion: {{{question}}}`,
});

const retrieveFactAboutIndonesiaFlow = ai.defineFlow(
  {
    name: 'retrieveFactAboutIndonesiaFlow',
    inputSchema: RetrieveFactAboutIndonesiaInputSchema,
    outputSchema: RetrieveFactAboutIndonesiaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
