'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { getJobSummary } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Analyzing...' : 'Generate Summary'}
    </Button>
  );
}

interface JobApplicationFormProps {
  job: {
    id: string;
    title: string;
    description: string;
    responsibilities: string[];
    qualifications: string[];
  };
}

export default function JobApplicationForm({ job }: JobApplicationFormProps) {
  const initialState = { summary: '', message: '', status: 'idle' as const };
  const [state, formAction] = useFormState(getJobSummary, initialState);
  const { toast } = useToast();

  const fullJobDescription = `
    Title: ${job.title}\n
    Description: ${job.description}\n
    Responsibilities:\n- ${job.responsibilities.join('\n- ')}\n
    Qualifications:\n- ${job.qualifications.join('\n- ')}
  `;

  useEffect(() => {
    if (state.status === 'error') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="space-y-4">
        <form action={formAction} className="space-y-4">
            <input type="hidden" name="jobDescription" value={fullJobDescription} />
            <div className="space-y-2">
                <Label htmlFor={`resume-${job.id}`}>Your Resume</Label>
                <Textarea id={`resume-${job.id}`} name="resume" placeholder="Paste your resume content here..." required rows={8} />
            </div>
            <div className="space-y-2">
                <Label htmlFor={`coverLetter-${job.id}`}>Your Cover Letter</Label>
                <Textarea id={`coverLetter-${job.id}`} name="coverLetter" placeholder="Paste your cover letter content here..." required rows={8} />
            </div>
            <SubmitButton />
        </form>

        {state.status === 'success' && state.summary && (
            <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                    <h4 className="font-bold text-md mb-2 text-primary">Your AI-Generated Summary</h4>
                    <p className="text-sm text-muted-foreground">{state.summary}</p>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
