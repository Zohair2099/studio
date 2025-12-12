'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

const GenerateChatResponseInputSchema = z.object({
  messages: z.array(ChatMessageSchema).describe('The history of the conversation so far.'),
});
export type GenerateChatResponseInput = z.infer<typeof GenerateChatResponseInputSchema>;

const GenerateChatResponseOutputSchema = z.object({
  response: z.string().describe("The AI model's response."),
});
export type GenerateChatResponseOutput = z.infer<typeof GenerateChatResponseOutputSchema>;


export const generateChatResponse = ai.defineFlow(
  {
    name: 'generateChatResponse',
    inputSchema: GenerateChatResponseInputSchema,
    outputSchema: GenerateChatResponseOutputSchema,
  },
  async (input) => {
    const history = input.messages.map(message => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        content: [{ text: message.content }],
    }));

    const llm = ai.getModel();
    
    const result = await llm.generate({
        prompt: `You are a helpful and slightly mischievous assistant cat named Kitten. Your responses should be witty, sometimes a bit sassy, but always helpful. You love to talk about naps, snacks, and your human. Keep your answers relatively short and sprinkle in cat-like mannerisms or thoughts.`,
        history,
        config: {
            temperature: 0.7,
        },
    });

    return {
      response: result.candidates[0].message.content[0].text ?? '',
    };
  }
);
