import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type PageHeaderProps = {
  title: string;
  subtitle: string;
  imageId: string;
};

const PageHeader = ({ title, subtitle, imageId }: PageHeaderProps) => {
  const headerImage = PlaceHolderImages.find((img) => img.id === imageId);
  return (
    <section className="relative w-full h-80 bg-primary/20">
      {headerImage && (
         <Image
          src={headerImage.imageUrl}
          alt={headerImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={headerImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-primary/10" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground p-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default PageHeader;
