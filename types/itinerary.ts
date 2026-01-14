export interface DayItinerary {
  day: number;
  title: string;
  startLocation: string;
  endLocation: string;
  distance: number; // km
  duration: string;
  altitudeStart: number; // meters
  altitudeEnd: number; // meters
  altitudeGain: number;
  altitudeLoss: number;
  meals: {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
  };
  accommodation: string;
  highlights: string[];
  proTips?: string[];
  difficulty: 'easy' | 'moderate' | 'challenging' | 'strenuous';
}

export interface TrekItinerary {
  id: string;
  name: string;
  region: string;
  duration: number; // days
  maxAltitude: number;
  totalDistance: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  bestSeasons: string[];
  overview: string;
  heroImage: string;
  stats: {
    avgWalkingHours: string;
    restDays: number;
    teahouseNights: number;
    campingNights: number;
  };
  days: DayItinerary[];
  included: string[];
  notIncluded: string[];
  pricing: {
    basePrice: number;
    valueMultiplier: number;
    signatureMultiplier: number;
    luxeMultiplier: number;
  };
}

export interface BookingCalculation {
  basePrice: number;
  groupSize: number;
  tier: 'value' | 'signature' | 'luxe';
  totalPrice: number;
  pricePerPerson: number;
  deposit: number;
}

export interface WeatherOutlook {
  month: string;
  avgTempDay: number;
  avgTempNight: number;
  precipitation: number;
  conditions: string;
  recommendation: 'excellent' | 'good' | 'fair' | 'poor';
}
