'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useTripPlanner, TripPlannerProvider } from '@/hooks/use-trip-planner';
import ExperienceStep from './ExperienceStep';
import InterestsStep from './InterestsStep';
import LogisticsStep from './LogisticsStep';
import BudgetStep from './BudgetStep';

const steps = [
  { id: 'experience', title: 'Experience', component: ExperienceStep },
  { id: 'interests', title: 'Interests', component: InterestsStep },
  { id: 'logistics', title: 'Logistics', component: LogisticsStep },
  { id: 'budget', title: 'Budget', component: BudgetStep },
];

function WizardContent() {
  const { state, nextStep, prevStep, canGoNext, canGoPrev, isStepCompleted } = useTripPlanner();
  const currentStepData = steps[state.currentStep];
  const CurrentStepComponent = currentStepData.component;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const canProceed = () => {
    const step = state.currentStep;
    switch (step) {
      case 0:
        return !!state.data.experience?.level;
      case 1:
        return state.data.interests?.interests && state.data.interests.interests.length > 0;
      case 2:
        return state.data.logistics?.startDate && state.data.logistics?.endDate;
      case 3:
        return !!state.data.budget?.tier;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="relative flex flex-col items-center">
                  <motion.div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
                      transition-all duration-300 z-10
                      ${state.currentStep === index 
                        ? 'bg-blue-500 text-white shadow-lg scale-110' 
                        : isStepCompleted(index)
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                      }
                    `}
                    whileHover={{ scale: 1.1 }}
                  >
                    {isStepCompleted(index) ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </motion.div>
                  <span className={`
                    mt-2 text-xs font-medium
                    ${state.currentStep === index ? 'text-blue-600' : 'text-gray-600'}
                  `}>
                    {step.title}
                  </span>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="flex-1 h-1 mx-4 bg-gray-200 rounded relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-blue-500"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isStepCompleted(index) ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: 'left' }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 min-h-[500px]">
          <AnimatePresence mode="wait" custom={1}>
            <motion.div
              key={state.currentStep}
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
            >
              <CurrentStepComponent />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8">
          <motion.button
            onClick={prevStep}
            disabled={!canGoPrev}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
              ${canGoPrev 
                ? 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:shadow-md' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }
            `}
            whileHover={canGoPrev ? { scale: 1.05, x: -5 } : {}}
            whileTap={canGoPrev ? { scale: 0.95 } : {}}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </motion.button>

          <div className="text-sm text-gray-600">
            Step {state.currentStep + 1} of {steps.length}
          </div>

          {canGoNext ? (
            <motion.button
              onClick={nextStep}
              disabled={!canProceed()}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                ${canProceed()
                  ? 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
              whileHover={canProceed() ? { scale: 1.05, x: 5 } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          ) : (
            <motion.button
              onClick={() => {
                // Navigate to itinerary page with query params
                const experience = state.data.experience?.level || 'beginner';
                const tier = state.data.budget?.tier || 'signature';
                const groupSize = state.data.logistics?.groupSize || 2;
                
                window.location.href = `/itinerary?experience=${experience}&tier=${tier}&groupSize=${groupSize}`;
              }}
              disabled={!canProceed()}
              className={`
                flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all
                ${canProceed()
                  ? 'bg-green-500 text-white hover:bg-green-600 hover:shadow-lg' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
              whileHover={canProceed() ? { scale: 1.05 } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
            >
              <Check className="w-5 h-5" />
              View Your Itinerary
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TripPlannerWizard() {
  return (
    <TripPlannerProvider>
      <WizardContent />
    </TripPlannerProvider>
  );
}
