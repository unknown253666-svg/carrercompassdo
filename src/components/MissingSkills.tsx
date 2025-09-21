import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb } from 'lucide-react';

interface MissingSkillsProps {
  skills: string[];
}

export function MissingSkills({ skills }: MissingSkillsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Lightbulb className="mr-2 h-5 w-5 text-yellow-500" />
          Missing Skills
        </CardTitle>
        <CardDescription>Skills found in the job description but not in the resume.</CardDescription>
      </CardHeader>
      <CardContent>
        {skills && skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-sm">{skill}</Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No missing skills identified. Great job!</p>
        )}
      </CardContent>
    </Card>
  );
}
