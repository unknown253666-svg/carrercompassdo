"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { ResumeAnalysisForm } from "@/components/ResumeAnalysisForm";
import { AnalysisDashboard } from "@/components/AnalysisDashboard";
import { useToast } from "@/hooks/use-toast";
import type { AnalysisResult } from "@/app/actions";
import { analyzeResumes } from "@/app/actions";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[] | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async (jobDescription: string, resumes: { name: string; text: string }[]) => {
    if (!jobDescription.trim()) {
      toast({
        title: "Job Description Missing",
        description: "Please provide a job description.",
        variant: "destructive",
      });
      return;
    }
    if (resumes.some(r => !r.text.trim())) {
      toast({
        title: "Resume Content Missing",
        description: "Please ensure all resumes have content.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    setAnalysisResults(null);

    try {
      const results = await analyzeResumes(jobDescription, resumes);
      setAnalysisResults(results);
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "An error occurred during analysis. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl font-headline">
              Optimize Your Resume with AI
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground sm:mt-4">
              Paste your resume and a job description to get instant feedback, a fit score, and identify missing skills.
            </p>
          </div>
          <ResumeAnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
          {isLoading && (
            <div className="flex justify-center items-center flex-col text-center p-8">
                <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div>
                <p className="mt-4 text-muted-foreground">Analyzing resumes... this may take a moment.</p>
            </div>
          )}
          {analysisResults && <AnalysisDashboard results={analysisResults} />}
        </div>
      </main>
    </div>
  );
}
