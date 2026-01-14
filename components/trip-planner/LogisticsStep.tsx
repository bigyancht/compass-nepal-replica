'use client';

import { motion } from 'framer-motion';
import { Calendar, Users } from 'lucide-react';
import { AccommodationType, logisticsSchema } from '@/types/trip-planner';
import { useTripPlanner } from '@/hooks/use-trip-planner';
import { useState } from 'react';
import { format } from 'date-fns';

export default function LogisticsStep() {
  const { state, updateData } = useTripPlanner();
  const [formData, setFormData] = useState({
    startDate: state.data.logistics?.startDate || null,
    endDate: state.data.logistics?.endDate || null,
    groupSize: state.data.logistics?.groupSize || 2,
    accommodation: state.data.logistics?.accommodation || 'teahouses' as AccommodationType,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
    const date = value ? new Date(value) : null;
    const newData = { ...formData, [field]: date };
    setFormData(newData);
    
    // Validate and update
    if (newData.startDate && newData.endDate) {
      try {
        const validated = logisticsSchema.parse({
          ...newData,
          startDate: newData.startDate,
          endDate: newData.endDate,
        });
        updateData('logistics', validated);
        setErrors({});
      } catch (error: any) {
        const fieldErrors: Record<string, string> = {};
        error.errors?.forEach((err: any) => {
          fieldErrors[err.path[0]] = err.message;
        });
        setErrors(fieldErrors);
      }
    }
  };

  const handleGroupSizeChange = (value: number) => {
    const newData = { ...formData, groupSize: value };
    setFormData(newData);
    
    if (newData.startDate && newData.endDate) {
      try {
        const validated = logisticsSchema.parse({
          ...newData,
          startDate: newData.startDate,
          endDate: newData.endDate,
        });
        updateData('logistics', validated);
      } catch (error) {
        // Handle validation error
      }
    }
  };

  const handleAccommodationChange = (value: AccommodationType) => {
    const newData = { ...formData, accommodation: value };
    setFormData(newData);
    
    if (newData.startDate && newData.endDate) {
      try {
        const validated = logisticsSchema.parse({
          ...newData,
          startDate: newData.startDate,
          endDate: newData.endDate,
        });
        updateData('logistics', validated);
      } catch (error) {
        // Handle validation error
      }
    }
  };

  const accommodationOptions = [
    { value: 'teahouses' as AccommodationType, label: 'Teahouses', description: 'Traditional local lodges' },
    { value: 'luxury_lodges' as AccommodationType, label: 'Luxury Lodges', description: 'Premium mountain resorts' },
    { value: 'camping' as AccommodationType, label: 'Camping', description: 'Remote wilderness experience' },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Plan Your Logistics</h2>
        <p className="text-gray-600">Set your travel dates, group size, and accommodation preferences</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Date Range Picker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-4"
        >
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" />
                Start Date
              </div>
            </label>
            <input
              type="date"
              value={formData.startDate ? format(formData.startDate, 'yyyy-MM-dd') : ''}
              onChange={(e) => handleDateChange('startDate', e.target.value)}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-colors
                ${errors.startDate ? 'border-red-500' : 'border-gray-200 focus:border-blue-500'}
                focus:outline-none
              `}
              min={format(new Date(), 'yyyy-MM-dd')}
            />
            {errors.startDate && (
              <p className="text-sm text-red-500">{errors.startDate}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" />
                End Date
              </div>
            </label>
            <input
              type="date"
              value={formData.endDate ? format(formData.endDate, 'yyyy-MM-dd') : ''}
              onChange={(e) => handleDateChange('endDate', e.target.value)}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-colors
                ${errors.endDate ? 'border-red-500' : 'border-gray-200 focus:border-blue-500'}
                focus:outline-none
              `}
              min={formData.startDate ? format(formData.startDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd')}
            />
            {errors.endDate && (
              <p className="text-sm text-red-500">{errors.endDate}</p>
            )}
          </div>
        </motion.div>

        {/* Group Size Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <label className="block text-sm font-medium text-gray-700">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4" />
              Group Size
            </div>
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="20"
              value={formData.groupSize}
              onChange={(e) => handleGroupSizeChange(Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="w-16 text-center">
              <span className="text-2xl font-bold text-blue-600">{formData.groupSize}</span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Solo</span>
            <span>Large Group</span>
          </div>
        </motion.div>

        {/* Accommodation Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Accommodation Type
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {accommodationOptions.map((option) => {
              const isSelected = formData.accommodation === option.value;
              
              return (
                <motion.button
                  key={option.value}
                  onClick={() => handleAccommodationChange(option.value)}
                  className={`
                    p-4 rounded-lg border-2 transition-all text-left
                    ${isSelected 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 bg-white hover:border-gray-300'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-semibold">{option.label}</div>
                  <div className="text-sm text-gray-600 mt-1">{option.description}</div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>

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
