'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing job applications.
 *
 * It takes a resume, cover letter, and job description as input, and generates a concise summary
 * highlighting the applicant's most relevant qualifications for the role.
 *
 * @exported summarizeJobApplication - The main function to summarize the job application.
 * @exported JobApplicationInput - The input type for the summarizeJobApplication function.
 * @exported JobApplicationOutput - The output type for the summarizeJobApplication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobApplicationInputSchema = z.object({
  resume: z.string().describe('The applicant\'s resume as a string.'),
  coverLetter: z.string().describe('The applicant\'s cover letter as a string.'),
  jobDescription: z.string().describe('The job description for the role.'),
});
export type JobApplicationInput = z.infer<typeof JobApplicationInputSchema>;

const JobApplicationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the applicant\'s qualifications for the role.'),
});
export type JobApplicationOutput = z.infer<typeof JobApplicationOutputSchema>;

const RelevantPointsSchema = z.object({
  point: z.string().describe("A relevant qualification from the applicant's resume or cover letter."),
  reason: z.string().describe('Why this qualification is relevant to the job description.'),
});

const GetRelevantPointsSchema = z.array(RelevantPointsSchema).describe("A list of the applicant's most relevant qualifications for the role and why they are relevant.");

const getRelevantPoints = ai.defineTool(
  {
    name: 'getRelevantPoints',
    description: 'Identifies the most relevant qualifications from the resume and cover letter based on the job description.',
    inputSchema: JobApplicationInputSchema,
    outputSchema: GetRelevantPointsSchema,
  },
  async (input) => {
    // This is a placeholder implementation.  In a real application, this would
    // use a more sophisticated method to extract the relevant points.
    const {resume, coverLetter, jobDescription} = input;
    const combinedText = resume + '\n' + coverLetter;
    const keywords = jobDescription.split(/[^a-zA-Z0-9]+/g);
    const relevantPoints: {point: string; reason: string}[] = [];
    keywords.forEach(keyword => {
      if (keyword.length > 3) {
        const regex = new RegExp(keyword, 'gi');
        let match;
        while ((match = regex.exec(combinedText)) !== null) {
          const sentenceStart = Math.max(0, match.index - 50);
          const sentenceEnd = Math.min(combinedText.length, match.index + 50);
          const sentence = combinedText.substring(sentenceStart, sentenceEnd);
          relevantPoints.push({
            point: sentence,
            reason: `Contains the keyword: ${keyword}.`,
          });
        }
      }
    });
    return relevantPoints;
  }
);

const summarizePrompt = ai.definePrompt({
  name: 'summarizeJobApplicationPrompt',
  input: {schema: JobApplicationInputSchema},
  output: {schema: JobApplicationOutputSchema},
  tools: [getRelevantPoints],
  prompt: `You are a hiring manager reviewing a job application.

  The applicant has provided a resume and cover letter. You also have the job description.
  Use the getRelevantPoints tool to identify the applicant's most relevant qualifications for the role.

  Then, write a concise summary (no more than 150 words) highlighting the applicant's key qualifications and why they are a good fit for the role.  Focus on the points identified by the tool.  Don't mention anything that wasn't identified by the tool.

  Job Description: {{{jobDescription}}}
  Resume: {{{resume}}}
  Cover Letter: {{{coverLetter}}} `,
});

const summarizeJobApplicationFlow = ai.defineFlow(
  {
    name: 'summarizeJobApplicationFlow',
    inputSchema: JobApplicationInputSchema,
    outputSchema: JobApplicationOutputSchema,
  },
  async input => {
    const {output} = await summarizePrompt(input);
    return output!;
  }
);

export async function summarizeJobApplication(input: JobApplicationInput): Promise<JobApplicationOutput> {
  return summarizeJobApplicationFlow(input);
}

