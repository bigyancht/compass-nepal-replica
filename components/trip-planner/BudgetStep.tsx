'use client';

import { motion } from 'framer-motion';
import { DollarSign, Star, Crown, Check } from 'lucide-react';
import { BudgetTier, BudgetTierCard } from '@/types/trip-planner';
import { useTripPlanner } from '@/hooks/use-trip-planner';
import { useState } from 'react';

const budgetTiers: BudgetTierCard[] = [
  {
    tier: 'value',
    level: 'Value',
    priceRange: '$800-$1200',
    benefits: ['Standard Transport', 'Group Guide', 'Shared Accommodation', 'Basic Meals Included'],
  },
  {
    tier: 'signature',
    level: 'Signature',
    priceRange: '$1500-$2500',
    benefits: ['Private Room', 'Lead Guide', 'Porter Service', 'Premium Meals', 'Travel Insurance'],
  },
  {
    tier: 'luxe',
    level: 'Luxe',
    priceRange: '$4000+',
    benefits: ['Heli-Evac Insurance', '5★ Kathmandu Stay', 'Oxygen Support', 'Personal Sherpa', 'Satellite Phone', 'Gourmet Dining'],
  },
];

const tierIcons = {
  value: DollarSign,
  signature: Star,
  luxe: Crown,
};

const tierColors = {
  value: {
    border: 'border-green-500',
    bg: 'bg-green-50',
    icon: 'bg-green-100 text-green-600',
    badge: 'bg-green-500',
  },
  signature: {
    border: 'border-blue-500',
    bg: 'bg-blue-50',
    icon: 'bg-blue-100 text-blue-600',
    badge: 'bg-blue-500',
  },
  luxe: {
    border: 'border-purple-500',
    bg: 'bg-purple-50',
    icon: 'bg-purple-100 text-purple-600',
    badge: 'bg-purple-500',
  },
};

export default function BudgetStep() {
  const { state, updateData } = useTripPlanner();
  const [selected, setSelected] = useState<BudgetTier | null>(
    state.data.budget?.tier || null
  );

  const handleSelect = (tier: BudgetTier) => {
    setSelected(tier);
    updateData('budget', { tier });
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Choose Your Budget Tier</h2>
        <p className="text-gray-600">Select the package that fits your travel style and budget</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {budgetTiers.map((card, index) => {
          const Icon = tierIcons[card.tier];
          const isSelected = selected === card.tier;
          const colors = tierColors[card.tier];
          const isRecommended = card.tier === 'signature';

          return (
            <motion.div
              key={card.tier}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="relative"
            >
              {isRecommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <motion.button
                onClick={() => handleSelect(card.tier)}
                className={`
                  relative w-full p-6 rounded-2xl border-2 transition-all text-left
                  ${isSelected 
                    ? `${colors.border} ${colors.bg} shadow-xl scale-105` 
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-lg'
                  }
                  ${isRecommended && !isSelected ? 'mt-4' : ''}
                `}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSelected && (
                  <motion.div
                    layoutId="budget-selected"
                    className={`absolute inset-0 border-2 ${colors.border} rounded-2xl`}
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}

                <div className="relative space-y-4">
                  {/* Icon and Title */}
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl ${isSelected ? colors.icon : 'bg-gray-100'}`}>
                      <Icon className={`w-6 h-6 ${isSelected ? '' : 'text-gray-600'}`} />
                    </div>
                    
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`w-6 h-6 rounded-full ${colors.badge} flex items-center justify-center`}
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </div>

                  {/* Title and Price */}
                  <div>
                    <h3 className="text-2xl font-bold">{card.level}</h3>
                    <p className="text-xl font-semibold text-gray-900 mt-1">{card.priceRange}</p>
                    <p className="text-sm text-gray-600">per person</p>
                  </div>

                  {/* Benefits List */}
                  <div className="space-y-2.5 pt-4 border-t border-gray-200">
                    {card.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          isSelected ? colors.badge : 'bg-gray-400'
                        }`} />
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-sm text-gray-600">
            Great choice! You've selected the <span className="font-semibold">{budgetTiers.find(t => t.tier === selected)?.level}</span> tier
          </p>
        </motion.div>
      )}
    </div>
  );
}
