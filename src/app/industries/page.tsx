import type { Metadata } from 'next';
import PageHeader from '@/components/page-header';
import { INDUSTRIES } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description: 'Discover how Apex Solutions provides tailored solutions for various industries, including finance, healthcare, and manufacturing.',
};

const IndustriesGrid = () => (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Expertise Across Sectors</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                We combine deep industry knowledge with technical expertise to solve the unique challenges of your sector.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((industry) => (
            <Card key={industry.name} className="text-center hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    <industry.icon className="w-8 h-8" />
                  </div>
                </div>
                <CardTitle className="text-xl">{industry.name}</CardTitle>
                <CardDescription className="pt-2">{industry.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
);

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Industries We Serve"
        subtitle="Delivering specialized solutions for a diverse market."
        imageId="hero-industries"
      />
      <IndustriesGrid />
    </>
  );
}
