// src/ai/flows/campaign-performance-summarization.ts
'use server';

/**
 * @fileOverview Generates a human-readable summary of campaign performance, including key insights like delivery rates for different customer segments.
 *
 * - generateCampaignSummary - A function that generates the campaign summary.
 * - CampaignSummaryInput - The input type for the generateCampaignSummary function.
 * - CampaignSummaryOutput - The return type for the generateCampaignSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CampaignSummaryInputSchema = z.object({
  campaignName: z.string().describe('The name of the campaign.'),
  audienceSize: z.number().describe('The total number of users in the audience.'),
  messagesSent: z.number().describe('The total number of messages sent.'),
  messagesDelivered: z.number().describe('The total number of messages delivered successfully.'),
  highSpendDeliveryRate: z.number().describe('Delivery rate for customers with > ₹10K spend (as a percentage).'),
});
export type CampaignSummaryInput = z.infer<typeof CampaignSummaryInputSchema>;

const CampaignSummaryOutputSchema = z.object({
  summary: z.string().describe('A human-readable summary of the campaign performance.'),
});
export type CampaignSummaryOutput = z.infer<typeof CampaignSummaryOutputSchema>;

export async function generateCampaignSummary(input: CampaignSummaryInput): Promise<CampaignSummaryOutput> {
  return campaignSummaryFlow(input);
}

const campaignSummaryPrompt = ai.definePrompt({
  name: 'campaignSummaryPrompt',
  input: {schema: CampaignSummaryInputSchema},
  output: {schema: CampaignSummaryOutputSchema},
  prompt: `You are an expert marketing analyst. You are tasked with summarizing the performance of a marketing campaign.

  Here are the campaign details:
  Campaign Name: {{{campaignName}}}
  Audience Size: {{{audienceSize}}}
  Messages Sent: {{{messagesSent}}}
  Messages Delivered: {{{messagesDelivered}}}
  Delivery Rate for High Spend Customers (> ₹10K spend): {{{highSpendDeliveryRate}}}%

  Based on this information, generate a concise and insightful summary of the campaign's performance, highlighting key metrics and any notable trends or observations. Focus on providing a human-readable interpretation of the data, rather than just restating the numbers. Mention the high spend customer delivery rate specifically.
`,
});

const campaignSummaryFlow = ai.defineFlow(
  {
    name: 'campaignSummaryFlow',
    inputSchema: CampaignSummaryInputSchema,
    outputSchema: CampaignSummaryOutputSchema,
  },
  async input => {
    const {output} = await campaignSummaryPrompt(input);
    return output!;
  }
);
