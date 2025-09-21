import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageSquareQuote } from 'lucide-react';

interface FeedbackCardProps {
  feedback: string;
}

export function FeedbackCard({ feedback }: FeedbackCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageSquareQuote className="mr-2 h-5 w-5 text-primary" />
          Personalized Feedback
        </CardTitle>
        <CardDescription>AI-powered suggestions to improve your resume's alignment.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">{feedback}</p>
      </CardContent>
    </Card>
  );
}
