
'use client';
          
import type { Metadata } from 'next';
import { Inter, Playfair_Display, Great_Vibes, Newsreader, Noto_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useState, useEffect } from 'react';
import Preloader from '@/components/preloader';
import { ThemeProvider } from "@/components/theme-provider";
import FeedbackPopover from '@/components/feedback-popover';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfairDisplay = Playfair_Display({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'] });
const greatVibes = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-great-vibes' });
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-display' });
const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans-alt' });

/*
export const metadata: Metadata = {
  title: {
    default: 'Illution Entertainment - Elevating Corporate Narratives',
    template: '%s | Illution Entertainment',
  },
  description:
    'Crafting powerful, cinematic B2B media solutions that resonate and drive results.',
  keywords: ['corporate video', 'brand storytelling', 'commercial production', 'cinematic media'],
};
*/

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);

  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <title>Illution Entertainment - Elevating Corporate Narratives</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className={cn(
        'relative h-full antialiased selection:bg-brand-gold selection:text-brand-dark bg-brand-dark text-white',
        inter.variable, 
        playfairDisplay.variable,
        greatVibes.variable,
        newsreader.variable,
        notoSans.variable,
        'font-sans'
      )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {loading ? (
            <Preloader onComplete={() => setLoading(false)} />
          ) : (
            <div>
              <Header />
              <main className="relative overflow-x-hidden">
                {children}
              </main>
              <Footer />
              <Toaster />
              <div className="fixed bottom-8 right-8 z-50">
                <FeedbackPopover />
              </div>
            </div>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
