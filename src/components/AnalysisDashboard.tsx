import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { AnalysisResult } from "@/app/actions";
import { ScoreCharts } from "./ScoreCharts";
import { MissingSkills } from "./MissingSkills";
import { FeedbackCard } from "./FeedbackCard";
import { SummaryView } from "./SummaryView";
import { FileText, BarChart2 } from "lucide-react";

interface AnalysisDashboardProps {
  results: AnalysisResult[];
}

export function AnalysisDashboard({ results }: AnalysisDashboardProps) {
  const verdictMap: { [key: string]: { class: string; text: string } } = {
    High: { class: "text-green-600 bg-green-100 dark:text-green-300 dark:bg-green-900/50", text: "High Match" },
    Medium: { class: "text-yellow-600 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/50", text: "Medium Match" },
    Low: { class: "text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900/50", text: "Low Match" },
  };

  const getVerdict = (score: number) => {
    if (score >= 80) return verdictMap.High;
    if (score >= 60) return verdictMap.Medium;
    return verdictMap.Low;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Results</CardTitle>
        <CardDescription>
          Here's the breakdown of how each resume compares to the job description.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={results.length > 1 ? "summary" : "resume-0"} className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
             {results.length > 1 && (
                <TabsTrigger value="summary"><BarChart2 className="mr-2"/>Summary</TabsTrigger>
             )}
            {results.map((result, index) => (
              <TabsTrigger key={index} value={`resume-${index}`}>
                <FileText className="mr-2"/>{result.resumeName}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {results.length > 1 && (
            <TabsContent value="summary">
                <SummaryView results={results} />
            </TabsContent>
          )}

          {results.map((result, index) => {
            const verdict = getVerdict(result.overallFitScore);
            return (
              <TabsContent key={index} value={`resume-${index}`}>
                <div className="space-y-6 mt-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-x-4">
                      <div>
                        <CardTitle>Score Breakdown</CardTitle>
                        <CardDescription>Visual representation of the resume's alignment.</CardDescription>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium shrink-0 ${verdict.class}`}>
                        {verdict.text}
                      </div>
                    </CardHeader>
                    <CardContent>
                       <ScoreCharts result={result} />
                    </CardContent>
                  </Card>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <MissingSkills skills={result.missingSkills} />
                    <FeedbackCard feedback={result.feedback} />
                  </div>

                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </CardContent>
    </Card>
  );
}
