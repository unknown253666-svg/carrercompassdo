'use server';

import { analyzeResume, type ResumeScoringOutput } from '@/ai/flows/resume-scoring-with-llm';
import { identifyMissingSkills, type IdentifyMissingSkillsOutput } from '@/ai/flows/missing-skills-identification';

export interface AnalysisResult extends ResumeScoringOutput {
  missingSkills: IdentifyMissingSkillsOutput['missingSkills'];
  resumeName: string;
}

export async function analyzeResumes(jobDescriptionText: string, resumes: { name: string; text: string }[]): Promise<AnalysisResult[]> {
  try {
    const analysisPromises = resumes.map(async (resume) => {
      const input = { resumeText: resume.text, jobDescriptionText };

      const [scoringResult, missingSkillsResult] = await Promise.all([
        analyzeResume(input),
        identifyMissingSkills(input)
      ]);

      return {
        ...scoringResult,
        missingSkills: missingSkillsResult.missingSkills,
        resumeName: resume.name,
      };
    });

    const results = await Promise.all(analysisPromises);
    return results;
  } catch (error) {
    console.error("Error during resume analysis:", error);
    throw new Error("An error occurred while analyzing the resumes. Please check the server logs.");
  }
}
