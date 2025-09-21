"use client";

import { useForm, useFieldArray, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PlusCircle, Trash2, FileText, X } from "lucide-react";
import { useCallback } from "react";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  "application/pdf", 
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const fileSchema = z.instanceof(File)
  .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
  .refine(
    (file) => ACCEPTED_FILE_TYPES.includes(file.type),
    "Only .pdf and .docx formats are supported."
  );

const formSchema = z.object({
  jobDescription: fileSchema.nullable(),
  resumes: z.array(fileSchema).min(1, { message: "At least one resume file is required." }),
});

type FormValues = z.infer<typeof formSchema>;

interface ResumeAnalysisFormProps {
  onAnalyze: (jobDescription: File, resumes: File[]) => void;
  isLoading: boolean;
}

export function ResumeAnalysisForm({ onAnalyze, isLoading }: ResumeAnalysisFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescription: null,
      resumes: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "resumes",
  });
  
  const handleFileDrop = useCallback((files: FileList | null, field: any) => {
    if (files) {
      field.onChange(Array.from(files));
    }
  }, []);

  const onSubmit = (data: FormValues) => {
    if (data.jobDescription && data.resumes.length > 0) {
      onAnalyze(data.jobDescription, data.resumes);
    }
  };
  
  const FileDisplay = ({ file, onRemove }: { file: File, onRemove: () => void }) => (
    <div className="mt-2 flex items-center justify-between p-2 bg-muted rounded-md text-sm">
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-muted-foreground" />
        <span className="font-medium">{file.name}</span>
        <span className="text-muted-foreground">({(file.size / 1024).toFixed(2)} KB)</span>
      </div>
      <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={onRemove}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Controller
              control={form.control}
              name="jobDescription"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Job Description</FormLabel>
                   <FormControl>
                    <div
                      className="relative flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-background p-12 text-center transition-colors hover:border-primary/50"
                       onDragOver={(e) => e.preventDefault()}
                       onDrop={(e) => {
                         e.preventDefault();
                         if (e.dataTransfer.files) {
                           field.onChange(e.dataTransfer.files[0]);
                         }
                       }}
                    >
                      <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-4 text-muted-foreground">
                        Drag & drop a PDF or DOCX file here, or click to select a file.
                      </p>
                      <Input
                        type="file"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        accept={ACCEPTED_FILE_TYPES.join(",")}
                        onChange={(e) => field.onChange(e.target.files?.[0])}
                      />
                    </div>
                  </FormControl>
                  {field.value && <FileDisplay file={field.value} onRemove={() => field.onChange(null)} />}
                  <FormMessage>{fieldState.error?.message}</FormMessage>
                </FormItem>
              )}
            />
            
            <Controller
              control={form.control}
              name="resumes"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Resumes</FormLabel>
                   <FormControl>
                    <div
                      className="relative flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-background p-12 text-center transition-colors hover:border-primary/50"
                       onDragOver={(e) => e.preventDefault()}
                       onDrop={(e) => {
                         e.preventDefault();
                         handleFileDrop(e.dataTransfer.files, field);
                       }}
                    >
                      <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-4 text-muted-foreground">
                        Drag & drop one or more resume files (PDF, DOCX).
                      </p>
                      <Input
                        type="file"
                        multiple
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        accept={ACCEPTED_FILE_TYPES.join(",")}
                         onChange={(e) => {
                            if (e.target.files) {
                                field.onChange([...(field.value || []), ...Array.from(e.target.files)]);
                            }
                        }}
                      />
                    </div>
                  </FormControl>
                  {field.value && field.value.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {field.value.map((file, index) => (
                        <FileDisplay 
                          key={index} 
                          file={file} 
                          onRemove={() => {
                            const newFiles = [...field.value];
                            newFiles.splice(index, 1);
                            field.onChange(newFiles);
                          }}
                        />
                      ))}
                    </div>
                  )}
                  <FormMessage>{fieldState.error?.message || (fieldState.error as any)?.root?.message}</FormMessage>
                </FormItem>
              )}
            />

            <div className="flex flex-col sm:flex-row justify-end items-center gap-4">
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
