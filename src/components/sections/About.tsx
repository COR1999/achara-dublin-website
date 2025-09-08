'use client';

import Image from 'next/image';
import Section, { SectionHeader } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import InfoCard from '@/components/ui/InfoCard';
import { aboutHighlights } from '@/data/siteData';

export default function About() {
  return (
    <Section background="white" size="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-yellow-600">Story</span>
            </h2>
            <div className="space-y-4 text-lg text-gray-600">
              <p>
                achara is a new restaurant in Dublin from the crew behind Crudo and Happy&apos;s. 
                We&apos;ve been obsessed with Thai food since our first travels across South East Asia.
              </p>
              <p>
                The flavours, the price, the smell of grilled meats walking around Chiang Mai, 
                the hustle and bustle of the night markets, that first pad Kra Pao after a 
                12 hour night train to Surat Thani.
              </p>
              <div className="pt-4">
                <Button
                  href="/about"
                  variant="outline"
                  className="text-yellow-600 border-yellow-600 hover:bg-yellow-600"
                >
                  Read our full story
                  <svg className="w-4 h-4 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              {aboutHighlights.map((highlight, index) => (
                <InfoCard
                  key={index}
                  title={<span className="text-yellow-600">{highlight.title}</span>}
                  description={highlight.description}
                  variant="highlight"
                />
              ))}
            </div>
          </div>
          
          <div className="relative">
            <Image 
              src="/images/achara-about.jpg"
              alt="Chef preparing authentic Thai cuisine at Achara Dublin"
              width={500}
              height={384}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
        </div>
    </Section>
  );
}