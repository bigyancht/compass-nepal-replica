'use client';

import { motion } from 'framer-motion';
import { Tent, Mountain, Pickaxe } from 'lucide-react';
import { ExperienceLevel, ExperienceCard } from '@/types/trip-planner';
import { useTripPlanner } from '@/hooks/use-trip-planner';
import { useState } from 'react';

const experienceCards: ExperienceCard[] = [
  {
    level: 'beginner',
    title: 'Beginner',
    subtitle: 'Gentle Slopes',
    metrics: ['< 3000m', '4-6 hrs walk/day'],
    icon: 'tent',
  },
  {
    level: 'intermediate',
    title: 'Intermediate',
    subtitle: 'Mountain Enthusiast',
    metrics: ['< 5000m', '6-8 hrs walk/day'],
    icon: 'mountain',
  },
  {
    level: 'advanced',
    title: 'Advanced',
    subtitle: 'High Passes',
    metrics: ['< 6000m', 'Strenuous'],
    icon: 'pickaxe',
  },
];

const iconMap = {
  tent: Tent,
  mountain: Mountain,
  pickaxe: Pickaxe,
};

export default function ExperienceStep() {
  const { state, updateData, nextStep } = useTripPlanner();
  const [selected, setSelected] = useState<ExperienceLevel | null>(
    state.data.experience?.level || null
  );

  const handleSelect = (level: ExperienceLevel) => {
    setSelected(level);
    updateData('experience', { level });
    // Auto-advance after a short delay
    setTimeout(() => {
      nextStep();
    }, 300);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Choose Your Experience Level</h2>
        <p className="text-gray-600">Select the difficulty that matches your trekking experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {experienceCards.map((card) => {
          const Icon = iconMap[card.icon as keyof typeof iconMap];
          const isSelected = selected === card.level;

          return (
            <motion.button
              key={card.level}
              onClick={() => handleSelect(card.level)}
              className={`
                relative p-6 rounded-2xl border-2 transition-all text-left
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }
              `}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {isSelected && (
                <motion.div
                  layoutId="selected-ring"
                  className="absolute inset-0 border-2 border-blue-500 rounded-2xl"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}

              <div className="relative space-y-4">
                <div className={`
                  p-3 w-fit rounded-xl
                  ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}
                `}>
                  <Icon className={`w-8 h-8 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                </div>

                <div>
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="text-sm text-gray-600">{card.subtitle}</p>
                </div>

                <div className="space-y-2">
                  {card.metrics.map((metric, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-blue-500' : 'bg-gray-400'}`} />
                      {metric}
                    </div>
                  ))}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
