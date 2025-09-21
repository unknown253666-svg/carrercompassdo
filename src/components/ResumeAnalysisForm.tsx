"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Trash2 } from "lucide-react";

const formSchema = z.object({
  jobDescription: z.string().min(50, { message: "Job description must be at least 50 characters." }),
  resumes: z.array(z.object({
    text: z.string().min(50, { message: "Resume must be at least 50 characters." }),
  })).min(1, { message: "At least one resume is required." }),
});

type FormValues = z.infer<typeof formSchema>;

interface ResumeAnalysisFormProps {
  onAnalyze: (jobDescription: string, resumes: { name: string; text: string }[]) => void;
  isLoading: boolean;
}

export function ResumeAnalysisForm({ onAnalyze, isLoading }: ResumeAnalysisFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescription: "",
      resumes: [{ text: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "resumes",
  });

  const onSubmit = (data: FormValues) => {
    const resumesWithNames = data.resumes.map((resume, index) => ({
      name: `Resume ${index + 1}`,
      text: resume.text,
    }));
    onAnalyze(data.jobDescription, resumesWithNames);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="jobDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Job Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste the full job description here..."
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-6">
              {fields.map((field, index) => (
                <FormField
                  key={field.id}
                  control={form.control}
                  name={`resumes.${index}.text`}
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between">
                        <FormLabel className="text-lg font-semibold">Resume {index + 1}</FormLabel>
                        {fields.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => remove(index)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        )}
                      </div>
                      <FormControl>
                        <Textarea
                          placeholder={`Paste the content of resume ${index + 1} here...`}
                          className="min-h-[250px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
               <Button
                type="button"
                variant="outline"
                onClick={() => append({ text: "" })}
                disabled={isLoading}
              >
                <PlusCircle className="mr-2 h-4 w-4" /> Add Another Resume
              </Button>
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto text-base px-8 py-6">
                {isLoading ? "Analyzing..." : "Analyze Resumes"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
