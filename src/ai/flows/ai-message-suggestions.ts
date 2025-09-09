'use server';

/**
 * @fileOverview AI-powered message suggestion flow.
 *
 * - generateMessageSuggestions - A function that generates message suggestions based on a campaign objective.
 * - GenerateMessageSuggestionsInput - The input type for the generateMessageSuggestions function.
 * - GenerateMessageSuggestionsOutput - The return type for the generateMessageSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMessageSuggestionsInputSchema = z.object({
  campaignObjective: z
    .string()
    .describe('The objective of the campaign, e.g., bring back inactive users.'),
});

export type GenerateMessageSuggestionsInput = z.infer<
  typeof GenerateMessageSuggestionsInputSchema
>;

const GenerateMessageSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of 2-3 suggested message variants.'),
});

export type GenerateMessageSuggestionsOutput = z.infer<
  typeof GenerateMessageSuggestionsOutputSchema
>;

export async function generateMessageSuggestions(
  input: GenerateMessageSuggestionsInput
): Promise<GenerateMessageSuggestionsOutput> {
  return generateMessageSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMessageSuggestionsPrompt',
  input: {schema: GenerateMessageSuggestionsInputSchema},
  output: {schema: GenerateMessageSuggestionsOutputSchema},
  prompt: `You are an expert marketing assistant.

  Given the following campaign objective, generate 2-3 message variants to choose from.

  Campaign Objective: {{{campaignObjective}}}

  Please provide the suggestions in an array format.
  `, // Make sure the AI returns a JSON array
});

const generateMessageSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateMessageSuggestionsFlow',
    inputSchema: GenerateMessageSuggestionsInputSchema,
    outputSchema: GenerateMessageSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
