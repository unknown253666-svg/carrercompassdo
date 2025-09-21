// A Genkit Flow for analyzing a resume against a job description using LLM reasoning.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeScoringInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume.'),
  jobDescriptionText: z.string().describe('The text content of the job description.'),
});
export type ResumeScoringInput = z.infer<typeof ResumeScoringInputSchema>;

const ResumeScoringOutputSchema = z.object({
  hardMatchScore: z.number().describe('A score based on keyword matching between the resume and job description.'),
  semanticScore: z.number().describe('A score based on the semantic similarity between the resume and job description.'),
  overallFitScore: z.number().describe('A weighted combination of hard match and semantic scores, representing the overall fit.'),
  feedback: z.string().describe('Personalized feedback for improving the resume based on the job description.'),
});
export type ResumeScoringOutput = z.infer<typeof ResumeScoringOutputSchema>;

export async function analyzeResume(input: ResumeScoringInput): Promise<ResumeScoringOutput> {
  return resumeScoringFlow(input);
}

const resumeScoringPrompt = ai.definePrompt({
  name: 'resumeScoringPrompt',
  input: {schema: ResumeScoringInputSchema},
  output: {schema: ResumeScoringOutputSchema},
  prompt: `You are a resume expert. Analyze the resume below against the job description and provide scores and feedback.

Resume:
{{resumeText}}

Job Description:
{{jobDescriptionText}}

Consider the following factors when determining the scores:
- Hard keyword matches
- Semantic similarity
- Overall fit and relevance

Provide a hardMatchScore, semanticScore, and overallFitScore (weighted combination of the two).  Also provide detailed feedback on how to improve the resume.

Format the output as a JSON object.`,
});

const resumeScoringFlow = ai.defineFlow(
  {
    name: 'resumeScoringFlow',
    inputSchema: ResumeScoringInputSchema,
    outputSchema: ResumeScoringOutputSchema,
  },
  async input => {
    const {output} = await resumeScoringPrompt(input);
    return output!;
  }
);
