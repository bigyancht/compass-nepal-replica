'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { TrekItinerary } from '@/types/itinerary';
import { Mountain, TrendingUp, Calendar, CloudRain } from 'lucide-react';
import { useRef } from 'react';

interface ItineraryHeroProps {
  itinerary: TrekItinerary;
}

export default function ItineraryHero({ itinerary }: ItineraryHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const stats = [
    {
      icon: Mountain,
      label: 'Max Altitude',
      value: `${itinerary.maxAltitude}m`,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: TrendingUp,
      label: 'Total Distance',
      value: `${itinerary.totalDistance}km`,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Calendar,
      label: 'Duration',
      value: `${itinerary.duration} days`,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      icon: CloudRain,
      label: 'Best Season',
      value: itinerary.bestSeasons[0],
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  const difficultyColors = {
    beginner: 'bg-green-500',
    intermediate: 'bg-yellow-500',
    advanced: 'bg-red-500',
  };

  return (
    <div ref={ref} className="relative h-[600px] overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900"
      >
        <div className="absolute inset-0 bg-[url('/mountain-pattern.svg')] opacity-10" />
      </motion.div>

      {/* Overlay Content */}
      <motion.div
        style={{ opacity }}
        className="relative h-full flex items-center justify-center px-4"
      >
        <div className="max-w-6xl w-full space-y-8">
          {/* Title Section */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-3"
            >
              <span className={`px-4 py-2 rounded-full text-white text-sm font-bold ${difficultyColors[itinerary.difficulty]}`}>
                {itinerary.difficulty.toUpperCase()}
              </span>
              <span className="px-4 py-2 rounded-full bg-white/20 text-white text-sm font-semibold">
                {itinerary.region}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-bold text-white"
            >
              {itinerary.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-blue-100 max-w-3xl mx-auto"
            >
              {itinerary.overview}
            </motion.p>
          </div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg"
              >
                <div className={`${stat.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-xl transition-shadow">
              Download PDF Itinerary
            </button>
            <button className="px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors">
              Share with Group
            </button>
            <button className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm">
              Save to Profile
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
