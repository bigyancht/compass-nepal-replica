'use client';

import { motion } from 'framer-motion';
import { DayItinerary } from '@/types/itinerary';
import { TrendingUp, TrendingDown, Utensils, Home, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { useState } from 'react';

interface DayCardProps {
  day: DayItinerary;
  isLast: boolean;
}

function DayCard({ day, isLast }: DayCardProps) {
  const [expanded, setExpanded] = useState(false);

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700 border-green-300',
    moderate: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    challenging: 'bg-orange-100 text-orange-700 border-orange-300',
    strenuous: 'bg-red-100 text-red-700 border-red-300',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Timeline Connector */}
      {!isLast && (
        <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-blue-500 to-blue-300 -z-10" />
      )}

      <div className="flex gap-6">
        {/* Day Number Circle */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">
            {day.day}
          </div>
        </div>

        {/* Card Content */}
        <div className="flex-1 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow mb-6 overflow-hidden">
          <div className="p-6 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">{day.title}</h3>
                <p className="text-gray-600 mt-1">
                  {day.startLocation} → {day.endLocation}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[day.difficulty]}`}>
                {day.difficulty}
              </span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-gray-100">
              <div>
                <div className="text-xs text-gray-500 mb-1">Distance</div>
                <div className="font-semibold text-gray-900">{day.distance} km</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Duration</div>
                <div className="font-semibold text-gray-900">{day.duration}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Gain
                </div>
                <div className="font-semibold text-green-600">+{day.altitudeGain}m</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" /> Loss
                </div>
                <div className="font-semibold text-red-600">-{day.altitudeLoss}m</div>
              </div>
            </div>

            {/* Meals & Accommodation */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-gray-500" />
                <div className="flex gap-1">
                  {day.meals.breakfast && <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded font-medium">B</span>}
                  {day.meals.lunch && <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">L</span>}
                  {day.meals.dinner && <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">D</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Home className="w-4 h-4" />
                {day.accommodation}
              </div>
            </div>

            {/* Highlights */}
            <div>
              <div className="text-sm font-semibold text-gray-700 mb-2">Highlights</div>
              <div className="flex flex-wrap gap-2">
                {day.highlights.map((highlight, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* Pro Tips (Expandable) */}
            {day.proTips && day.proTips.length > 0 && (
              <div>
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Lightbulb className="w-4 h-4" />
                  Pro Tips
                  {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-3 space-y-2 bg-yellow-50 rounded-lg p-4 border border-yellow-200"
                  >
                    {day.proTips.map((tip, idx) => (
                      <div key={idx} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-yellow-600 font-bold">•</span>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            )}

            {/* Altitude Range */}
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Altitude Range</span>
                <span className="font-semibold text-gray-900">
                  {day.altitudeStart}m → {day.altitudeEnd}m
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface ItineraryTimelineProps {
  days: DayItinerary[];
}

export default function ItineraryTimeline({ days }: ItineraryTimelineProps) {
  return (
    <div className="space-y-0">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Day-by-Day Itinerary</h2>
        <p className="text-gray-600 mt-2">Detailed breakdown of your trek with altitude profiles and pro tips</p>
      </div>

      {days.map((day, index) => (
        <DayCard key={day.day} day={day} isLast={index === days.length - 1} />
      ))}
    </div>
  );
}
