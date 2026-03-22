import type { Metadata } from 'next';
import PageHeader from '@/components/page-header';
import { JOB_OPENINGS } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import JobApplicationForm from '@/components/job-application-form';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the Apex Solutions team. Explore our open positions and discover a rewarding career in a dynamic and innovative environment.',
};

const JobListing = () => (
    <div className="space-y-8">
        {JOB_OPENINGS.map((job) => (
            <Card key={job.id} className="overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-2xl text-primary">{job.title}</CardTitle>
                    <div className="flex items-center gap-4 text-muted-foreground text-sm pt-1">
                        <div className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> {job.location}</div>
                        <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Sydney</div>
                    </div>
                </CardHeader>
                <CardContent>
                    <CardDescription>{job.description}</CardDescription>
                </CardContent>
                <CardFooter>
                     <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value={`item-${job.id}`}>
                            <AccordionTrigger>
                                <Button>Apply & See Details</Button>
                            </AccordionTrigger>
                            <AccordionContent className="pt-6">
                               <div className="grid md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="font-bold text-lg mb-2">Responsibilities</h3>
                                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                            {job.responsibilities.map(r => <li key={r}>{r}</li>)}
                                        </ul>
                                        <h3 className="font-bold text-lg mt-6 mb-2">Qualifications</h3>
                                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                            {job.qualifications.map(q => <li key={q}>{q}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-4">Quick Apply</h3>
                                        <JobApplicationForm job={job} />
                                    </div>
                               </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardFooter>
            </Card>
        ))}
    </div>
);

export default function CareersPage() {
    return (
        <>
            <PageHeader
                title="Careers at Apex Solutions"
                subtitle="Shape the future of enterprise technology with us."
                imageId="hero-careers"
            />
            <section className="py-16 lg:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary">Open Positions</h2>
                        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                            We're always looking for talented individuals to join our team.
                        </p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <JobListing />
                    </div>
                </div>
            </section>
        </>
    );
}
