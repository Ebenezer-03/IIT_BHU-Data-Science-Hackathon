// Mock data for Krishi Bhaiya AI prototype

export interface Market {
  id: string;
  name: string;
  location: string;
  distance: number;
  type: 'wholesaler' | 'retailer' | 'exporter';
  rating: number;
  pricePerKg: number;
  contact: string;
  acceptedCrops: string[];
}

export interface Scheme {
  id: string;
  name: string;
  nameHindi: string;
  description: string;
  descriptionHindi: string;
  eligibility: string[];
  eligibilityHindi: string[];
  benefit: string;
  benefitHindi: string;
  applicationLink: string;
  state: string;
}

export interface CropRecommendation {
  crop: string;
  cropHindi: string;
  suitability: number;
  expectedYield: string;
  expectedYieldHindi: string;
  marketPrice: number;
  pros: string[];
  prosHindi: string[];
  cons: string[];
  consHindi: string[];
  investment: string;
  investmentHindi: string;
}

export const mockMarkets: Market[] = [
  {
    id: '1',
    name: 'Green Valley Wholesale Market',
    location: 'Sector 12, New Delhi',
    distance: 5.2,
    type: 'wholesaler',
    rating: 4.5,
    pricePerKg: 45,
    contact: '+91 98765 43210',
    acceptedCrops: ['wheat', 'rice', 'tomato', 'onion']
  },
  {
    id: '2',
    name: 'Farmers Direct Export Co.',
    location: 'Industrial Area, Gurgaon',
    distance: 12.8,
    type: 'exporter',
    rating: 4.8,
    pricePerKg: 52,
    contact: '+91 87654 32109',
    acceptedCrops: ['wheat', 'rice', 'pulses']
  },
  {
    id: '3',
    name: 'Local Retail Hub',
    location: 'Main Market, Faridabad',
    distance: 8.5,
    type: 'retailer',
    rating: 4.2,
    pricePerKg: 48,
    contact: '+91 76543 21098',
    acceptedCrops: ['vegetables', 'fruits', 'grains']
  }
];

export const mockSchemes: Scheme[] = [
  {
    id: '1',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    nameHindi: 'प्रधानमंत्री फसल बीमा योजना',
    description: 'Comprehensive crop insurance scheme for farmers against crop loss',
    descriptionHindi: 'फसल नुकसान के खिलाफ किसानों के लिए व्यापक फसल बीमा योजना',
    eligibility: [
      'All farmers (owner/tenant/sharecropper)',
      'Must have Aadhaar card',
      'Land ownership documents required'
    ],
    eligibilityHindi: [
      'सभी किसान (मालिक/किरायेदार/बटाईदार)',
      'आधार कार्ड होना आवश्यक',
      'भूमि स्वामित्व दस्तावेज आवश्यक'
    ],
    benefit: 'Up to ₹2 lakh compensation for crop loss',
    benefitHindi: 'फसल नुकसान के लिए ₹2 लाख तक मुआवजा',
    applicationLink: 'https://pmfby.gov.in',
    state: 'All States'
  },
  {
    id: '2',
    name: 'Kisan Credit Card (KCC)',
    nameHindi: 'किसान क्रेडिट कार्ड',
    description: 'Credit facility for farmers to meet production credit needs',
    descriptionHindi: 'उत्पादन ऋण आवश्यकताओं को पूरा करने के लिए किसानों के लिए ऋण सुविधा',
    eligibility: [
      'Farmers with land ownership',
      'Tenant farmers with valid documents',
      'Self Help Group members'
    ],
    eligibilityHindi: [
      'भूमि स्वामित्व वाले किसान',
      'वैध दस्तावेजों के साथ किरायेदार किसान',
      'स्वयं सहायता समूह के सदस्य'
    ],
    benefit: 'Flexible credit up to ₹3 lakh at 4% interest',
    benefitHindi: '4% ब्याज पर ₹3 लाख तक लचीला ऋण',
    applicationLink: 'https://kcc.gov.in',
    state: 'All States'
  }
];

export const mockCropRecommendations: CropRecommendation[] = [
  {
    crop: 'Wheat',
    cropHindi: 'गेहूं',
    suitability: 95,
    expectedYield: '40-45 quintals per hectare',
    expectedYieldHindi: '40-45 क्विंटल प्रति हेक्टेयर',
    marketPrice: 2100,
    pros: [
      'High market demand',
      'Government procurement guaranteed',
      'Good storage life',
      'Multiple varieties available'
    ],
    prosHindi: [
      'बाजार में अधिक मांग',
      'सरकारी खरीद की गारंटी',
      'अच्छी भंडारण क्षमता',
      'कई किस्में उपलब्ध'
    ],
    cons: [
      'Requires proper irrigation',
      'Pest management needed'
    ],
    consHindi: [
      'उचित सिंचाई की आवश्यकता',
      'कीट प्रबंधन आवश्यक'
    ],
    investment: '₹25,000 - ₹30,000 per hectare',
    investmentHindi: '₹25,000 - ₹30,000 प्रति हेक्टेयर'
  },
  {
    crop: 'Rice',
    cropHindi: 'चावल',
    suitability: 88,
    expectedYield: '35-40 quintals per hectare',
    expectedYieldHindi: '35-40 क्विंटल प्रति हेक्टेयर',
    marketPrice: 2000,
    pros: [
      'Staple food crop',
      'Government support price',
      'Multiple cropping seasons'
    ],
    prosHindi: [
      'मुख्य खाद्य फसल',
      'सरकारी समर्थन मूल्य',
      'कई फसली मौसम'
    ],
    cons: [
      'High water requirement',
      'Labor intensive'
    ],
    consHindi: [
      'अधिक पानी की आवश्यकता',
      'श्रम गहन'
    ],
    investment: '₹35,000 - ₹40,000 per hectare',
    investmentHindi: '₹35,000 - ₹40,000 प्रति हेक्टेयर'
  }
];

export const weatherData = {
  today: {
    temperature: 28,
    humidity: 65,
    condition: 'Partly Cloudy',
    conditionHindi: 'आंशिक बादल',
    rainfall: 0,
    windSpeed: 12
  },
  forecast: [
    { day: 'Tomorrow', temp: 30, condition: 'Sunny', rainfall: 0 },
    { day: 'Day 3', temp: 32, condition: 'Sunny', rainfall: 0 },
    { day: 'Day 4', temp: 29, condition: 'Rainy', rainfall: 15 },
    { day: 'Day 5', temp: 26, condition: 'Rainy', rainfall: 25 }
  ]
};

export const todaysTasks = [
  {
    id: '1',
    task: 'Check soil moisture levels',
    taskHindi: 'मिट्टी की नमी का स्तर जांचें',
    time: '6:00 AM',
    priority: 'high',
    completed: false
  },
  {
    id: '2',
    task: 'Apply organic fertilizer',
    taskHindi: 'जैविक उर्वरक डालें',
    time: '8:00 AM',
    priority: 'medium',
    completed: false
  },
  {
    id: '3',
    task: 'Monitor pest activity',
    taskHindi: 'कीट गतिविधि की निगरानी करें',
    time: '5:00 PM',
    priority: 'high',
    completed: true
  }
];

export const stateLanguages: Record<string, string> = {
  'Delhi': 'Hindi',
  'Punjab': 'Punjabi',
  'Haryana': 'Hindi',
  'Uttar Pradesh': 'Hindi',
  'Tamil Nadu': 'Tamil',
  'Karnataka': 'Kannada',
  'Maharashtra': 'Marathi',
  'Gujarat': 'Gujarati',
  'West Bengal': 'Bengali',
  'Rajasthan': 'Hindi'
};