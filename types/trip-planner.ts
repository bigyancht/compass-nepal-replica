import { z } from 'zod';

// Step 1: Experience Level
export const experienceLevels = ['beginner', 'intermediate', 'advanced'] as const;
export type ExperienceLevel = typeof experienceLevels[number];

export const experienceSchema = z.object({
  level: z.enum(experienceLevels),
});

export type ExperienceData = z.infer<typeof experienceSchema>;

// Step 2: Interests
export const interestOptions = ['photography', 'local_culture', 'flora_fauna', 'isolation'] as const;
export type InterestOption = typeof interestOptions[number];

export const interestsSchema = z.object({
  interests: z.array(z.enum(interestOptions)).min(1, 'Select at least one interest').max(4, 'Maximum 4 interests allowed'),
});

export type InterestsData = z.infer<typeof interestsSchema>;

// Step 3: Logistics
export const accommodationTypes = ['teahouses', 'luxury_lodges', 'camping'] as const;
export type AccommodationType = typeof accommodationTypes[number];

export const logisticsSchema = z.object({
  startDate: z.date({ required_error: 'Start date is required' }),
  endDate: z.date({ required_error: 'End date is required' }),
  groupSize: z.number().min(1).max(20),
  accommodation: z.enum(accommodationTypes),
}).refine((data) => data.endDate > data.startDate, {
  message: 'End date must be after start date',
  path: ['endDate'],
});

export type LogisticsData = z.infer<typeof logisticsSchema>;

// Step 4: Budget
export const budgetTiers = ['value', 'signature', 'luxe'] as const;
export type BudgetTier = typeof budgetTiers[number];

export const budgetSchema = z.object({
  tier: z.enum(budgetTiers),
});

export type BudgetData = z.infer<typeof budgetSchema>;

// Complete Trip Plan
export const tripPlanSchema = z.object({
  experience: experienceSchema,
  interests: interestsSchema,
  logistics: logisticsSchema,
  budget: budgetSchema,
});

export type TripPlan = z.infer<typeof tripPlanSchema>;

// Wizard State
export type WizardStep = 'experience' | 'interests' | 'logistics' | 'budget';

export interface WizardState {
  currentStep: number;
  data: Partial<TripPlan>;
  completedSteps: Set<number>;
}

// UI Card Data
export interface ExperienceCard {
  level: ExperienceLevel;
  title: string;
  subtitle: string;
  metrics: string[];
  icon: string;
}

export interface InterestCard {
  value: InterestOption;
  label: string;
  tagline: string;
  icon: string;
}

export interface BudgetTierCard {
  tier: BudgetTier;
  level: string;
  priceRange: string;
  benefits: string[];
}
