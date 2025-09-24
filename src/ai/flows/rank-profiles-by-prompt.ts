'use server';

/**
 * @fileOverview Ranks job seeker profiles based on a prompt or job description.
 *
 * - rankProfilesByPrompt - A function that ranks profiles based on a given prompt.
 * - RankProfilesByPromptInput - The input type for the rankProfilesByPrompt function.
 * - RankProfilesByPromptOutput - The return type for the rankProfilesByPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RankProfilesByPromptInputSchema = z.object({
  prompt: z
    .string()
    .describe(
      'A prompt describing the ideal candidate or a copy-pasted job description.'
    ),
  profiles: z.array(z.string()).describe('An array of job seeker profiles.'),
});
export type RankProfilesByPromptInput = z.infer<typeof RankProfilesByPromptInputSchema>;

const RankProfilesByPromptOutputSchema = z.array(z.object({
  profile: z.string().describe('The job seeker profile.'),
  rank: z.number().describe('The rank of the profile based on the prompt.'),
  reason: z.string().describe('The reason for the ranking.'),
})).describe('An array of ranked job seeker profiles.');
export type RankProfilesByPromptOutput = z.infer<typeof RankProfilesByPromptOutputSchema>;

export async function rankProfilesByPrompt(input: RankProfilesByPromptInput): Promise<RankProfilesByPromptOutput> {
  return rankProfilesByPromptFlow(input);
}

const rankProfilesPrompt = ai.definePrompt({
  name: 'rankProfilesPrompt',
  input: {schema: RankProfilesByPromptInputSchema},
  output: {schema: RankProfilesByPromptOutputSchema},
  prompt: `You are an expert job recruiter.  Given the following prompt or job description and array of profiles, rank the profiles by best match.

Prompt or Job Description: {{{prompt}}}

Profiles:
{{#each profiles}}- {{{this}}}\n{{/each}}

Rank each profile and provide a reason for the ranking. Return the results as a JSON array of objects, where each object has the profile, rank (as a number), and reason.
`,
});

const rankProfilesByPromptFlow = ai.defineFlow(
  {
    name: 'rankProfilesByPromptFlow',
    inputSchema: RankProfilesByPromptInputSchema,
    outputSchema: RankProfilesByPromptOutputSchema,
  },
  async input => {
    const {output} = await rankProfilesPrompt(input);
    return output!;
  }
);
