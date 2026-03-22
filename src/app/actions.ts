'use server';

import { z } from 'zod';
import { summarizeJobApplication, type JobApplicationInput } from '@/ai/flows/job-application-summarizer';

// Schema for Contact Form
const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

// Schema for Job Application
const jobApplicationSchema = z.object({
  resume: z.string().min(50, 'Resume content is too short.'),
  coverLetter: z.string().min(50, 'Cover letter content is too short.'),
  jobDescription: z.string(),
});

type ContactFormState = {
  message: string;
  status: 'success' | 'error' | 'idle';
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors[Object.keys(validatedFields.error.flatten().fieldErrors)[0]][0] || 'Invalid input.',
      status: 'error',
    };
  }

  try {
    // In a real application, you would send an email, save to a database, etc.
    console.log('Contact form submitted:', validatedFields.data);
    return { message: 'Thank you for your message! We will get back to you shortly.', status: 'success' };
  } catch (error) {
    return { message: 'An unexpected error occurred. Please try again.', status: 'error' };
  }
}


type JobSummaryState = {
    summary: string;
    message: string;
    status: 'success' | 'error' | 'idle';
};

export async function getJobSummary(
    prevState: JobSummaryState,
    formData: FormData
): Promise<JobSummaryState> {
    const validatedFields = jobApplicationSchema.safeParse({
        resume: formData.get('resume'),
        coverLetter: formData.get('coverLetter'),
        jobDescription: formData.get('jobDescription'),
    });

    if (!validatedFields.success) {
        return {
            summary: '',
            message: 'Invalid input. Please ensure your resume and cover letter are filled out.',
            status: 'error',
        };
    }
    
    const input: JobApplicationInput = validatedFields.data;

    try {
        const result = await summarizeJobApplication(input);
        if (result.summary) {
            return {
                summary: result.summary,
                message: 'Summary generated successfully.',
                status: 'success',
            };
        }
        return { summary: '', message: 'Could not generate summary.', status: 'error' };
    } catch (error) {
        console.error('Error generating summary:', error);
        return { summary: '', message: 'An AI-related error occurred. Please try again.', status: 'error' };
    }
}
