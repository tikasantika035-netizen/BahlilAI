'use server';

import { retrieveFactAboutIndonesia } from '@/ai/flows/retrieve-facts-about-indonesia';
import { summarizeIndonesianNews } from '@/ai/flows/summarize-indonesian-news';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Message } from '@/components/chat-message';

// A simple heuristic to decide which AI flow to use.
const isFactQuestion = (input: string): boolean => {
  const lowercasedInput = input.toLowerCase();
  const factKeywords = ['fakta tentang', 'apa itu', 'ceritakan tentang', 'siapa', 'di mana'];
  return factKeywords.some(keyword => lowercasedInput.includes(keyword));
};

export async function getAiResponse(
  message: string
): Promise<Omit<Message, 'role'>> {
  try {
    if (isFactQuestion(message)) {
      const result = await retrieveFactAboutIndonesia({ question: message });
      // Math.random is safe to use in server actions as it runs once per execution.
      const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];
      return { 
        content: result.fact, 
        imageUrl: randomImage.imageUrl,
        imageHint: randomImage.imageHint,
      };
    } else {
      const result = await summarizeIndonesianNews({ topic: message });
      return { content: result.summary };
    }
  } catch (error) {
    console.error('Error getting AI response:', error);
    return {
      content: "Maaf, saya mengalami kesalahan saat memproses permintaan Anda. Silakan coba lagi.",
    };
  }
}
