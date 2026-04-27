'use server';
/**
 * @fileOverview This file defines a Genkit flow for an enhanced content search feature.
 *
 * - enhancedContentSearch - A function that handles the AI-powered content search process.
 * - EnhancedContentSearchInput - The input type for the enhancedContentSearch function.
 * - EnhancedContentSearchOutput - The return type for the enhancedContentSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const EnhancedContentSearchInputSchema = z.object({
  query: z.string().describe('The user\'s search query.'),
  siteContent: z.array(z.object({
    id: z.string().describe('Unique identifier for the content item.'),
    title: z.string().describe('The title of the content item.'),
    content: z.string().describe('The full text content of the item.'),
  })).describe('An array of available site content pages or articles to search through.'),
});
export type EnhancedContentSearchInput = z.infer<typeof EnhancedContentSearchInputSchema>;

// Output Schema
const EnhancedContentSearchOutputSchema = z.object({
  results: z.array(z.object({
    id: z.string().describe('Unique identifier for the content item.'),
    title: z.string().describe('The title of the relevant content item.'),
    snippet: z.string().describe('A short, relevant snippet extracted from the content item, directly addressing the query.'),
  })).describe('An array of the most relevant search results, including snippets.'),
});
export type EnhancedContentSearchOutput = z.infer<typeof EnhancedContentSearchOutputSchema>;

// Wrapper function to call the Genkit flow
export async function enhancedContentSearch(input: EnhancedContentSearchInput): Promise<EnhancedContentSearchOutput> {
  return enhancedContentSearchFlow(input);
}

// Define the Genkit prompt for enhanced content search
const searchPrompt = ai.definePrompt({
  name: 'enhancedContentSearchPrompt',
  input: {schema: EnhancedContentSearchInputSchema},
  output: {schema: EnhancedContentSearchOutputSchema},
  prompt: `You are an intelligent search assistant for a law firm website.
Your goal is to understand the user's query and find the most relevant information from the provided site content.
For each relevant piece of content, extract a concise snippet that directly answers or relates to the user's query.
If no relevant content is found, return an empty array for results.

User Query: {{{query}}}

Available Site Content:
{{#each siteContent}}
---
ID: {{{id}}}
Title: {{{title}}}
Content: {{{content}}}
---
{{/each}}

Based on the user's query, identify the 2-3 most relevant pieces of content from the "Available Site Content" section.
For each relevant piece, provide its ID, Title, and a concise snippet (1-3 sentences) that directly addresses the user's query.
Return the results in a JSON array as specified by the output schema.`,
});

// Define the Genkit flow for enhanced content search
const enhancedContentSearchFlow = ai.defineFlow(
  {
    name: 'enhancedContentSearchFlow',
    inputSchema: EnhancedContentSearchInputSchema,
    outputSchema: EnhancedContentSearchOutputSchema,
  },
  async (input) => {
    const {output} = await searchPrompt(input);
    return output!;
  }
);
