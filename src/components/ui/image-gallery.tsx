'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { useInView } from 'framer-motion';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const galleryImages = [
    { src: '/uploads/gl1.jpg', ratio: 16 / 9 },
    { src: '/uploads/gl2.jpg', ratio: 9 / 16 },
    { src: '/uploads/gl3.jpg', ratio: 1 / 1 },
    { src: '/uploads/gl4.jpg', ratio: 1 / 1 },
    { src: '/uploads/gl5.jpg', ratio: 16 / 9 },
    { src: '/uploads/gl6.jpg', ratio: 1 / 1 },
    { src: '/uploads/s (1).jpg', ratio: 9 / 16 },
    { src: '/uploads/s (2).jpg', ratio: 16 / 9 },
    { src: '/uploads/s (3).jpg', ratio: 9 / 16 },
];

export function ImageGallery() {
    const columns = 3;
    const imagesPerColumn = Math.ceil(galleryImages.length / columns);

	return (
		<div className="relative flex min-h-screen w-full flex-col items-center justify-center py-10 px-4">
             <h2 className="text-4xl md:text-5xl font-serif mb-12 text-center">Music Videos & TV Commercials</h2>
			<div className="mx-auto grid w-full max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
				
				{Array.from({ length: columns }).map((_, colIndex) => (
					<div key={colIndex} className="grid gap-6">
						{galleryImages.slice(colIndex * imagesPerColumn, (colIndex + 1) * imagesPerColumn).map((image, index) => {
							const isPortrait = image.ratio < 1;
							const width = isPortrait ? 1080 : 1920;
							const height = isPortrait ? 1920 : 1080;
							
							return (
								<AnimatedImage
									key={`${colIndex}-${index}`}
									alt={`Brand Story Image ${colIndex}-${index}`}
									src={image.src}
									ratio={image.ratio || 16/9}
									placeholder={`https://placehold.co/${width}x${height}/`}
								/>
							);
						})}
					</div>
				))}
			</div>
		</div>
	);
}

interface AnimatedImageProps {
	alt: string;
	src: string;
	className?: string;
	placeholder?: string;
	ratio: number;
}

function AnimatedImage({ alt, src, ratio, placeholder }: AnimatedImageProps) {
	const ref = React.useRef(null);
	const isInView = useInView(ref, { once: true });
	const [isLoading, setIsLoading] = React.useState(true);

	const [imgSrc, setImgSrc] = React.useState(src);

	const handleError = () => {
		if (placeholder) {
			setImgSrc(placeholder);
		}
	};

	return (
		<AspectRatio
			ref={ref}
			ratio={ratio}
			className="bg-card relative size-full rounded-lg border"
		>
			<img
				alt={alt}
				src={imgSrc}
				className={cn(
					'size-full rounded-lg object-cover opacity-0 transition-all duration-1000 ease-in-out',
					{
						'opacity-100': isInView && !isLoading,
					},
				)}
				onLoad={() => setIsLoading(false)}
				loading="lazy"
				onError={handleError}
			/>
		</AspectRatio>
	);
}
