export interface SwappableActivity {
  id: string;
  title: string;
  description: string;
  standoutMoment: string;
  additionalCost: number;
}

export interface LodgeOption {
  id: string;
  name: string;
  tier: "Classic Luxury" | "Elite Sanctuary" | "Ultra-Exclusive";
  description: string;
  image: string;
  pricePerNight: number;
}

export interface ItineraryDay {
  dayNumber: string;
  title: string;
  description: string;
  image: string;
  standoutMoment: string;
  originalTitle: string;
  originalDescription: string;
  originalStandoutMoment: string;
  swappableActivities?: SwappableActivity[];
  selectedActivityId?: string; // If swapped
  lodgeId?: string; // Lodging for that night
}

export interface Lodge {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  amenities: string[];
  location: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  startDate: string;
  guestsCount: number;
  specialRequests: string;
  customChoices: {
    [dayNum: string]: SwappableActivity | null;
  };
  totalEstimatedPrice: number;
  upgradedLodgeIds: string[];
}

export interface SavedInquiry {
  id: string;
  timestamp: string;
  form: InquiryForm;
  status: "Draft" | "Pending Concierge Review" | "Assigned to Elite Specialist" | "Confirmed";
  agentName?: string;
}
