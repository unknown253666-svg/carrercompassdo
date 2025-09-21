'use server';

/**
 * @fileOverview Identifies skills missing from a resume that are present in a job description.
 *
 * - identifyMissingSkills - A function that identifies the missing skills.
 * - IdentifyMissingSkillsInput - The input type for the identifyMissingSkills function.
 * - IdentifyMissingSkillsOutput - The return type for the identifyMissingSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyMissingSkillsInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume.'),
  jobDescriptionText: z.string().describe('The text content of the job description.'),
});
export type IdentifyMissingSkillsInput = z.infer<typeof IdentifyMissingSkillsInputSchema>;

const IdentifyMissingSkillsOutputSchema = z.object({
  missingSkills: z.array(z.string()).describe('An array of skills missing from the resume but present in the job description.'),
});
export type IdentifyMissingSkillsOutput = z.infer<typeof IdentifyMissingSkillsOutputSchema>;

export async function identifyMissingSkills(input: IdentifyMissingSkillsInput): Promise<IdentifyMissingSkillsOutput> {
  return identifyMissingSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyMissingSkillsPrompt',
  input: {schema: IdentifyMissingSkillsInputSchema},
  output: {schema: IdentifyMissingSkillsOutputSchema},
  prompt: `You are an expert career advisor. Your task is to identify skills that are present in a job description but missing from a resume.

  Given the following resume text:
  {{resumeText}}

  And the following job description text:
  {{jobDescriptionText}}

  Identify the skills that are present in the job description but not explicitly mentioned in the resume.  Return a JSON array of strings.  Do not include any preamble, postamble or other text.  Only return the JSON array.
  `,
});

const identifyMissingSkillsFlow = ai.defineFlow(
  {
    name: 'identifyMissingSkillsFlow',
    inputSchema: IdentifyMissingSkillsInputSchema,
    outputSchema: IdentifyMissingSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
