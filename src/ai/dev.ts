import { config } from 'dotenv';
config();

import '@/ai/flows/missing-skills-identification.ts';
import '@/ai/flows/resume-scoring-with-llm.ts';
import '@/ai/flows/doc-converter.ts';
