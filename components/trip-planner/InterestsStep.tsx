'use client';

import { motion } from 'framer-motion';
import { Camera, Church, Bird, Map, Check } from 'lucide-react';
import { InterestOption, InterestCard, interestsSchema } from '@/types/trip-planner';
import { useTripPlanner } from '@/hooks/use-trip-planner';
import { useState } from 'react';

const interestCards: InterestCard[] = [
  {
    value: 'photography',
    label: 'Photography',
    tagline: 'Golden hour spots',
    icon: 'camera',
  },
  {
    value: 'local_culture',
    label: 'Local Culture',
    tagline: 'Monastery visits',
    icon: 'church',
  },
  {
    value: 'flora_fauna',
    label: 'Flora & Fauna',
    tagline: 'Rare wildlife',
    icon: 'bird',
  },
  {
    value: 'isolation',
    label: 'Isolation',
    tagline: 'Off-the-beaten-path',
    icon: 'map',
  },
];

const iconMap = {
  camera: Camera,
  church: Church,
  bird: Bird,
  map: Map,
};

const MAX_SELECTIONS = 4;

export default function InterestsStep() {
  const { state, updateData } = useTripPlanner();
  const [selected, setSelected] = useState<InterestOption[]>(
    state.data.interests?.interests || []
  );
  const [error, setError] = useState<string>('');

  const handleToggle = (interest: InterestOption) => {
    setError('');
    
    if (selected.includes(interest)) {
      const newSelected = selected.filter((i) => i !== interest);
      setSelected(newSelected);
      updateData('interests', { interests: newSelected });
    } else {
      if (selected.length >= MAX_SELECTIONS) {
        setError(`Maximum ${MAX_SELECTIONS} interests allowed`);
        return;
      }
      const newSelected = [...selected, interest];
      setSelected(newSelected);
      updateData('interests', { interests: newSelected });
    }
  };

  const isValid = selected.length >= 1 && selected.length <= MAX_SELECTIONS;

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">What Interests You?</h2>
        <p className="text-gray-600">
          Select up to {MAX_SELECTIONS} interests to personalize your trek
        </p>
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="text-sm font-medium">
            {selected.length} / {MAX_SELECTIONS} selected
          </span>
          {isValid && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-green-600"
            >
              <Check className="w-5 h-5" />
            </motion.div>
          )}
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 text-sm"
          >
            {error}
          </motion.p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {interestCards.map((card, index) => {
          const Icon = iconMap[card.icon as keyof typeof iconMap];
          const isSelected = selected.includes(card.value);

          return (
            <motion.button
              key={card.value}
              onClick={() => handleToggle(card.value)}
              className={`
                relative p-6 rounded-xl border-2 transition-all text-left
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                  : 'border-gray-200 bg-white hover:border-gray-300'
                }
                ${selected.length >= MAX_SELECTIONS && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              whileHover={selected.length < MAX_SELECTIONS || isSelected ? { scale: 1.02 } : {}}
              whileTap={selected.length < MAX_SELECTIONS || isSelected ? { scale: 0.98 } : {}}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              disabled={selected.length >= MAX_SELECTIONS && !isSelected}
            >
              <div className="flex items-start gap-4">
                <div className={`
                  p-3 rounded-lg flex-shrink-0
                  ${isSelected ? 'bg-blue-100' : 'bg-gray-100'}
                `}>
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-blue-600' : 'text-gray-600'}`} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{card.label}</h3>
                  <p className="text-sm text-gray-600 mt-1">{card.tagline}</p>
                </div>

                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex-shrink-0"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
