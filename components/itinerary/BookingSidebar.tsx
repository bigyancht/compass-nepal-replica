'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Shield, Calendar, Users, DollarSign, Check } from 'lucide-react';
import { TrekItinerary, BookingCalculation } from '@/types/itinerary';

interface BookingSidebarProps {
  itinerary: TrekItinerary;
  initialGroupSize?: number;
  initialTier?: 'value' | 'signature' | 'luxe';
}

export default function BookingSidebar({ itinerary, initialGroupSize = 2, initialTier = 'signature' }: BookingSidebarProps) {
  const [groupSize, setGroupSize] = useState(initialGroupSize);
  const [tier, setTier] = useState<'value' | 'signature' | 'luxe'>(initialTier);
  const [calculation, setCalculation] = useState<BookingCalculation | null>(null);

  useEffect(() => {
    const multiplier = tier === 'value' 
      ? itinerary.pricing.valueMultiplier
      : tier === 'signature'
      ? itinerary.pricing.signatureMultiplier
      : itinerary.pricing.luxeMultiplier;

    const basePrice = itinerary.pricing.basePrice * multiplier;
    const totalPrice = basePrice * groupSize;
    const deposit = totalPrice * 0.3; // 30% deposit

    setCalculation({
      basePrice,
      groupSize,
      tier,
      totalPrice,
      pricePerPerson: basePrice,
      deposit,
    });
  }, [groupSize, tier, itinerary]);

  const guarantees = [
    'No Hidden Fees',
    'Local Guide Guaranteed',
    '100% Refundable Deposit',
    'Free Itinerary Changes',
    '24/7 Emergency Support',
  ];

  const tierOptions = [
    { value: 'value' as const, label: 'Value', color: 'green' },
    { value: 'signature' as const, label: 'Signature', color: 'blue' },
    { value: 'luxe' as const, label: 'Luxe', color: 'purple' },
  ];

  return (
    <div className="sticky top-8 space-y-6">
      {/* Main Booking Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-6 space-y-6"
      >
        {/* Price Display */}
        <div className="text-center pb-6 border-b border-gray-200">
          <div className="text-sm text-gray-600 mb-1">From</div>
          <div className="text-4xl font-bold text-gray-900">
            ${calculation?.pricePerPerson.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 mt-1">per person</div>
        </div>

        {/* Tier Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Package
          </label>
          <div className="grid grid-cols-3 gap-2">
            {tierOptions.map((option) => {
              const isSelected = tier === option.value;
              const colors = {
                green: 'border-green-500 bg-green-50 text-green-700',
                blue: 'border-blue-500 bg-blue-50 text-blue-700',
                purple: 'border-purple-500 bg-purple-50 text-purple-700',
              };

              return (
                <button
                  key={option.value}
                  onClick={() => setTier(option.value)}
                  className={`
                    px-3 py-2 rounded-lg border-2 font-semibold text-sm transition-all
                    ${isSelected 
                      ? colors[option.color] 
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }
                  `}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Group Size */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Group Size: {groupSize}
            </div>
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={groupSize}
            onChange={(e) => setGroupSize(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Solo</span>
            <span>Large Group</span>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-3 py-4 border-y border-gray-200">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Base price × {groupSize}</span>
            <span className="font-semibold">${calculation?.totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Deposit (30%)</span>
            <span className="font-semibold text-green-600">${calculation?.deposit.toLocaleString()}</span>
          </div>
        </div>

        {/* CTA Button */}
        <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
          Book Now - ${calculation?.deposit.toLocaleString()} Deposit
        </button>

        {/* Availability Indicator */}
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-green-600" />
          <span className="text-gray-700">
            <span className="font-semibold text-green-600">Available</span> for next 60 days
          </span>
        </div>
      </motion.div>

      {/* Guarantees Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-green-50 rounded-2xl p-6 border-2 border-green-200"
      >
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-green-600" />
          <h3 className="font-bold text-gray-900">Our Guarantees</h3>
        </div>
        <ul className="space-y-2">
          {guarantees.map((guarantee, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
              <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <span>{guarantee}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Contact Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200 text-center"
      >
        <DollarSign className="w-8 h-8 text-blue-600 mx-auto mb-3" />
        <h3 className="font-bold text-gray-900 mb-2">Need a Custom Quote?</h3>
        <p className="text-sm text-gray-700 mb-4">
          Talk to our trekking experts for personalized planning
        </p>
        <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:shadow-md transition-shadow border border-blue-200">
          Contact Us
        </button>
      </motion.div>

      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}
