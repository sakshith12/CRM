'use server';

import type { GenerateMessageSuggestionsInput } from '@/ai/flows/ai-message-suggestions';
import { generateMessageSuggestions } from '@/ai/flows/ai-message-suggestions';

export async function getAiMessageSuggestions(
  input: GenerateMessageSuggestionsInput
): Promise<{ suggestions?: string[]; error?: string }> {
  try {
    const result = await generateMessageSuggestions(input);
    return { suggestions: result.suggestions };
  } catch (error) {
    console.error('AI Suggestion Error:', error);
    return { error: 'Failed to get AI-powered suggestions. Please try again.' };
  }
}
