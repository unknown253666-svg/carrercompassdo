"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { AnalysisResult } from '@/app/actions';

interface ScoreChartsProps {
  result: AnalysisResult;
}

export function ScoreCharts({ result }: ScoreChartsProps) {
  const scoreData = [
    { subject: 'Keyword Match', score: result.hardMatchScore, fullMark: 100 },
    { subject: 'Semantic Match', score: result.semanticScore, fullMark: 100 },
    { subject: 'Overall Fit', score: result.overallFitScore, fullMark: 100 },
  ];

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={scoreData}>
          <PolarGrid stroke="hsl(var(--border))" />
          <PolarAngleAxis dataKey="subject" stroke="hsl(var(--muted-foreground))" fontSize={14} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--background))',
              borderColor: 'hsl(var(--border))',
              borderRadius: 'var(--radius)',
            }}
          />
          <Radar name={result.resumeName} dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
