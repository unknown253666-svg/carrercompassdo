"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { ResumeAnalysisForm } from "@/components/ResumeAnalysisForm";
import { AnalysisDashboard } from "@/components/AnalysisDashboard";
import { useToast } from "@/hooks/use-toast";
import type { AnalysisResult } from "@/app/actions";
import { analyzeResumes, getTextFromDoc } from "@/app/actions";
import { useAuth } from "./auth/auth-provider";
import { Skeleton } from "@/components/ui/skeleton";

const fileToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Analyzing resumes... this may take a moment.");
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[] | null>(null);
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const handleAnalyze = async (jobDescriptionFile: File, resumeFiles: File[]) => {
    if (!jobDescriptionFile) {
      toast({
        title: "Job Description Missing",
        description: "Please upload a job description file.",
        variant: "destructive",
      });
      return;
    }
    if (resumeFiles.length === 0) {
      toast({
        title: "Resumes Missing",
        description: "Please upload at least one resume file.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    setAnalysisResults(null);

    try {
      setLoadingMessage("Converting documents to text...");
      const jdDataUrl = await fileToDataUrl(jobDescriptionFile);
      const resumeDataUrls = await Promise.all(resumeFiles.map(fileToDataUrl));

      const jobDescriptionText = await getTextFromDoc(jdDataUrl);
      
      const resumeTexts = await Promise.all(
        resumeDataUrls.map((url, index) => {
            setLoadingMessage(`Reading resume ${index + 1} of ${resumeDataUrls.length}...`);
            return getTextFromDoc(url);
        })
      );

      const resumes = resumeFiles.map((file, index) => ({
        name: file.name || `Resume ${index + 1}`,
        text: resumeTexts[index],
      }));

      setLoadingMessage("Analyzing resumes... this may take a moment.");
      const results = await analyzeResumes(jobDescriptionText, resumes);
      setAnalysisResults(results);
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "An error occurred during analysis. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  if (authLoading || !user) {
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
                    Sign in to get instant feedback, a fit score, and identify missing skills.
                    </p>
                </div>
                 <div className="flex justify-center items-center flex-col text-center p-8">
                    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div>
                    <p className="mt-4 text-muted-foreground">Loading authentication...</p>
                </div>
            </div>
        </main>
      </div>
    );
  }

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
              Upload your resume and a job description to get instant feedback, a fit score, and identify missing skills.
            </p>
          </div>
          <ResumeAnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
          {isLoading && (
            <div className="flex justify-center items-center flex-col text-center p-8">
                <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div>
                <p className="mt-4 text-muted-foreground">{loadingMessage}</p>
            </div>
          )}
          {analysisResults && <AnalysisDashboard results={analysisResults} />}
        </div>
      </main>
    </div>
  );
}
