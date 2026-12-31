'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { Container } from '@/components/layout/container';
import { Button } from '@/components/ui/button';

const defaultImages = [
  '/dashboards/transport-dashboard.jpeg',
  '/dashboards/hotel-dashboard.jpeg',
  '/dashboards/event-ticketing.jpg',
  '/dashboards/app.jpeg',
];

interface HeroCarouselProps {
  images?: string[];
  className?: string;
  autoPlayInterval?: number;
}

export function HeroCarousel({
  images = defaultImages,
  className,
  autoPlayInterval = 6000,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, autoPlayInterval);

    return () => window.clearInterval(interval);
  }, [autoPlayInterval, images.length]);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  if (images.length === 0) return null;

  return (
    <section className={`relative min-h-[680px] overflow-hidden ${className ?? ''}`}>
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={images[activeIndex]}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.8 }, scale: { duration: 7 } }}
            className="absolute inset-0"
          >
            <Image
              src={images[activeIndex]}
              alt=""
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-slate-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-slate-950/20" />
      </div>

      <Container className="relative z-10 flex min-h-[680px] items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-white"
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-main-yellow-400">
            One platform. Every booking.
          </p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Book. Ride. Stay.
          </h1>
          <p className="mt-5 text-xl font-semibold text-main-yellow-400 sm:text-2xl">
            Modern Booking &amp; Management Software for Travel, Hospitality,
            Events and Mobility.
          </p>
          <p className="mt-6 max-w-2xl text-lg text-slate-200">
            One platform that helps businesses manage bookings, customers,
            payments and operations while giving customers a seamless booking
            experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/partner">
              <Button size="lg" className="group bg-primary text-white hover:bg-primary/90">
                Become a Partner
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button
                size="lg"
                variant="outline"
                className="group border-white/50 bg-white/10 text-white hover:bg-white hover:text-slate-950"
              >
                <Play className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                Book a Demo
              </Button>
            </Link>
            <Link href="/solutions">
              <Button
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                Explore Solutions
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous background image"
            className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/30 bg-slate-950/40 p-3 text-white backdrop-blur-sm transition hover:bg-slate-950/70 sm:block"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next background image"
            className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/30 bg-slate-950/40 p-3 text-white backdrop-blur-sm transition hover:bg-slate-950/70 sm:block"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {images.map((image, index) => (
              <button
                type="button"
                key={image}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show background image ${index + 1}`}
                aria-current={index === activeIndex}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? 'w-8 bg-main-yellow-400'
                    : 'w-2 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
