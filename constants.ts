import { TripType, TravelStyle, UserPreferences } from './types';

export const INITIAL_PREFERENCES: UserPreferences = {
  origin: '',
  destination: '',
  startDate: '',
  returnDate: '',
  budget: 0,
  tripType: TripType.LEISURE,
  travelStyle: TravelStyle.BALANCED,
  trainClass: '3 Tier AC',
  flightClass: 'Economy',
  accommodationType: 'Hotel',
  foodPreference: 'Any',
  transportMode: 'ANY'
};

export const MOCK_LOADING_STEPS = [
  "Initializing TripScraper Engine...",
  "Authenticating with Flight & Train APIs...",
  "Comparing Budget vs. Transport Costs...",
  "Scraping Hotel & Airbnb Availability...",
  "Finding Best Rated Food Spots...",
  "Generating Digital Wallet Tickets...",
  "Finalizing Itinerary..."
];
