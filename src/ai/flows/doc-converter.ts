'use server';

/**
 * @fileOverview A flow to convert a document to text.
 *
 * - docToText - A function that converts a document to text.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DocToTextInputSchema = z.object({
  docDataUrl: z
    .string()
    .describe(
      "A document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. Supported MIME types are application/pdf, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ),
});
type DocToTextInput = z.infer<typeof DocToTextInputSchema>;

const DocToTextOutputSchema = z.object({
  text: z.string().describe('The text content of the document.'),
});
type DocToTextOutput = z.infer<typeof DocToTextOutputSchema>;

export async function docToText(input: DocToTextInput): Promise<DocToTextOutput> {
  return docToTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'docToTextPrompt',
  input: {schema: DocToTextInputSchema},
  output: {schema: DocToTextOutputSchema},
  prompt: `Extract the text from this document: {{media url=docDataUrl}}`,
});

const docToTextFlow = ai.defineFlow(
  {
    name: 'docToTextFlow',
    inputSchema: DocToTextInputSchema,
    outputSchema: DocToTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
