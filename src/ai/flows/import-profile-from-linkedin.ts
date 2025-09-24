
'use server';

/**
 * @fileOverview Imports profile information from LinkedIn to pre-populate the platform profile.
 *
 * - importProfileFromLinkedIn - A function that handles the profile import process.
 * - ImportProfileFromLinkedInInput - The input type for the importProfileFromLinkedIn function.
 * - ImportProfileFromLinkedInOutput - The return type for the importProfileFromLinkedIn function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImportProfileFromLinkedInInputSchema = z.object({
  linkedinData: z
    .string()
    .describe("The user's LinkedIn profile data, likely fetched via their API."),
});
export type ImportProfileFromLinkedInInput = z.infer<typeof ImportProfileFromLinkedInInputSchema>;

const ImportProfileFromLinkedInOutputSchema = z.object({
  name: z.string().describe('The full name of the job seeker.'),
  email: z.string().email().describe('The email address of the job seeker.'),
  phone: z.string().optional().describe('The phone number of the job seeker.'),
  location: z.string().describe('The location of the job seeker.'),
  experience: z
    .array(
      z.object({
        title: z.string().describe('The job title.'),
        company: z.string().describe('The company name.'),
        startDate: z.string().describe('The start date of the job.'),
        endDate: z.string().describe('The end date of the job, or null if current.'),
        description: z.string().describe('The job description.'),
      })
    )
    .describe('The job seeker experience.'),
  education:
    z
      .array(
        z.object({
          schoolName: z.string().describe('The name of the school.'),
          degreeName: z.string().describe('The degree name.'),
          fieldOfStudy: z.string().describe('The field of study.'),
          startDate: z.string().describe('The start date of the education.'),
          endDate: z.string().describe('The end date of the education.'),
        })
      )
      .describe('The job seeker education.'),
  skills: z.array(z.string()).describe('The job seeker skills.'),
  summary: z.string().describe('A summary of the job seeker profile.'),
});
export type ImportProfileFromLinkedInOutput = z.infer<typeof ImportProfileFromLinkedInOutputSchema>;

export async function importProfileFromLinkedIn(
  input: ImportProfileFromLinkedInInput
): Promise<ImportProfileFromLinkedInOutput> {
  return importProfileFromLinkedInFlow(input);
}

const prompt = ai.definePrompt({
  name: 'importProfileFromLinkedInPrompt',
  input: {schema: ImportProfileFromLinkedInInputSchema},
  output: {schema: ImportProfileFromLinkedInOutputSchema},
  prompt: `You are an expert at extracting information from LinkedIn profiles.

  Given the following LinkedIn profile data, extract all available information, including name, email, phone, location, experience, education, skills, and summary.

  LinkedIn Profile Data: {{{linkedinData}}}

  Return the information in a structured format according to the schema. Make sure the email is a valid email.
  If there is no email available, make something up.
  Dates are returned as strings.
  If a field cannot be determined, return null.
  Experience and education are returned as arrays of objects, even if there is only one entry.
  Skills are returned as an array of strings.
  `,
});

const importProfileFromLinkedInFlow = ai.defineFlow(
  {
    name: 'importProfileFromLinkedInFlow',
    inputSchema: ImportProfileFromLinkedInInputSchema,
    outputSchema: ImportProfileFromLinkedInOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

    