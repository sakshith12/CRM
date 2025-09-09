'use server';
/**
 * @fileOverview Converts natural language prompts into logical rules for audience segmentation.
 *
 * - naturalLanguageToSegmentRules - A function that converts natural language prompts into logical rules.
 * - NaturalLanguageToSegmentRulesInput - The input type for the naturalLanguageToSegmentRules function.
 * - NaturalLanguageToSegmentRulesOutput - The return type for the naturalLanguageToSegmentRules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NaturalLanguageToSegmentRulesInputSchema = z.object({
  prompt: z
    .string()
    .describe("A natural language prompt describing the desired audience segment, e.g., 'People who haven’t shopped in 6 months and spent over ₹5K'."),
});
export type NaturalLanguageToSegmentRulesInput = z.infer<typeof NaturalLanguageToSegmentRulesInputSchema>;

const NaturalLanguageToSegmentRulesOutputSchema = z.object({
  rules: z.array(z.object({
    field: z.string().describe('The field to apply the rule to, e.g., spend, visits, inactive days.'),
    operator: z.string().describe('The operator to use for the rule, e.g., >, <, =.'),
    value: z.string().describe('The value to compare the field to, e.g., 10000, 3, 90.'),
    condition: z.string().describe('The conditions to combine the rules, e.g., AND/OR'),
  })).describe('A list of logical rules derived from the natural language prompt.'),
});
export type NaturalLanguageToSegmentRulesOutput = z.infer<typeof NaturalLanguageToSegmentRulesOutputSchema>;

export async function naturalLanguageToSegmentRules(input: NaturalLanguageToSegmentRulesInput): Promise<NaturalLanguageToSegmentRulesOutput> {
  return naturalLanguageToSegmentRulesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'naturalLanguageToSegmentRulesPrompt',
  input: {schema: NaturalLanguageToSegmentRulesInputSchema},
  output: {schema: NaturalLanguageToSegmentRulesOutputSchema},
  prompt: `You are an AI assistant that translates natural language descriptions of audience segments into structured logical rules.

  Given the following prompt: {{{prompt}}}

  Generate a JSON array of rules that represent the segment. Each rule should have a field, operator, and value.
  The rules should allow the frontend application to generate dynamic rules. 
  Example:
  [
    {
      "field": "spend",
      "operator": ">",
      "value": "10000",
      "condition": "AND"
    },
    {
      "field": "visits",
      "operator": "<",
      "value": "3",
      "condition": "OR"
    },
    {
      "field": "inactive",
      "operator": ">",
      "value": "90",
      "condition": null
    }
  ]
  `,
});

const naturalLanguageToSegmentRulesFlow = ai.defineFlow(
  {
    name: 'naturalLanguageToSegmentRulesFlow',
    inputSchema: NaturalLanguageToSegmentRulesInputSchema,
    outputSchema: NaturalLanguageToSegmentRulesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
