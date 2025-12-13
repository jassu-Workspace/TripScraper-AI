export enum TripType {
  LEISURE = 'LEISURE',
  BUSINESS = 'BUSINESS',
  HYBRID = 'HYBRID'
}

export enum TravelStyle {
  CHEAPEST = 'CHEAPEST',
  FASTEST = 'FASTEST',
  BALANCED = 'BALANCED',
  SCENIC = 'SCENIC'
}

export interface BusinessDetails {
  location: string;
  timings: string; // e.g., "10 AM - 5 PM"
  days: string[];
}

export interface UserPreferences {
  origin: string;
  destination: string;
  startDate: string;
  returnDate: string;
  budget: number;
  tripType: TripType;
  travelStyle: TravelStyle;
  trainClass: string;
  flightClass: string;
  accommodationType: string;
  foodPreference: string;
  businessDetails?: BusinessDetails;
  transportMode: 'FLIGHT' | 'TRAIN' | 'ANY'; // New explicit preference
}

export interface UserProfile {
  name: string;
  phone: string;
  location: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface ScrapedItem {
  id: string;
  title: string;
  description: string;
  time: string;
  cost: number;
  category: 'TRAVEL' | 'STAY' | 'FOOD' | 'ACTIVITY' | 'BUSINESS';
  sourceUrl: string;
  sourceName: string;
  confidenceScore: number;
  location?: string;
  rating?: string;
  actionLink?: string; 
}

export interface DayItinerary {
  day: number;
  date: string;
  items: ScrapedItem[];
}

export interface TripPlan {
  destination: string;
  totalCost: number;
  days: DayItinerary[];
  summary: string;
  warnings?: string[]; // For budget/flight mismatch warnings
  tickets?: {
    type: 'FLIGHT' | 'TRAIN' | 'HOTEL';
    details: string;
    reference: string;
  }[];
}
