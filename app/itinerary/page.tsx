'use client';

import { useSearchParams } from 'next/navigation';
import { sampleItineraries } from '@/lib/sample-data';
import ItineraryHero from '@/components/itinerary/ItineraryHero';
import ItineraryTimeline from '@/components/itinerary/ItineraryTimeline';
import BookingSidebar from '@/components/itinerary/BookingSidebar';
import { Suspense } from 'react';

function ItineraryContent() {
  const searchParams = useSearchParams();
  const experience = searchParams.get('experience') || 'beginner';
  const tier = searchParams.get('tier') as 'value' | 'signature' | 'luxe' || 'signature';
  const groupSize = Number(searchParams.get('groupSize')) || 2;

  const itinerary = sampleItineraries[experience] || sampleItineraries.beginner;

  return (
    <div className="min-h-screen bg-gray-50">
      <ItineraryHero itinerary={itinerary} />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <ItineraryTimeline days={itinerary.days} />

            {/* What's Included/Not Included */}
            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What's Included</h3>
                <ul className="space-y-2">
                  {itinerary.included.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-600 font-bold">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Not Included</h3>
                <ul className="space-y-2">
                  {itinerary.notIncluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-red-600 font-bold">✗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <BookingSidebar 
              itinerary={itinerary} 
              initialGroupSize={groupSize}
              initialTier={tier}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ItineraryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ItineraryContent />
    </Suspense>
  );
}
