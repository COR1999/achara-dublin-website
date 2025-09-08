export interface ContactInfo {
  address: {
    street: string;
    city: string;
    country: string;
    full: string;
  };
  phone: {
    display: string;
    tel: string;
  };
  email: string;
  hours: {
    day: string;
    time: string;
  }[];
  transport: {
    type: string;
    description: string;
  }[];
}

export interface Award {
  title: string;
  organization: string;
  description: string;
  year?: string;
}

export interface Review {
  quote: string;
  source: string;
  rating: string;
  link?: string;
}

export interface CompanyValue {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const contactInfo: ContactInfo = {
  address: {
    street: '123 Temple Bar',
    city: 'Dublin 2',
    country: 'Ireland',
    full: '123 Temple Bar, Dublin 2, Ireland',
  },
  phone: {
    display: '+353 1 234 5678',
    tel: '+35312345678',
  },
  email: 'hello@achara.ie',
  hours: [
    { day: 'Monday - Wednesday', time: '5:00 PM - 10:00 PM' },
    { day: 'Thursday - Saturday', time: '5:00 PM - 11:00 PM' },
    { day: 'Sunday', time: '5:00 PM - 9:00 PM' },
  ],
  transport: [
    { type: 'DART', description: 'Tara Street Station (5 min walk)' },
    { type: 'Bus', description: 'Multiple routes to Temple Bar' },
    { type: 'Parking', description: 'Q-Park Temple Bar nearby' },
  ],
};

export const awards: Award[] = [
  {
    title: 'Restaurant of the Year 2024',
    organization: 'Dublin Food Awards',
    description: 'Recognized for outstanding contribution to Dublin\'s culinary scene',
    year: '2024',
  },
  {
    title: 'Best Thai Restaurant',
    organization: 'Irish Food Guide',
    description: 'Excellence in authentic Thai cuisine and service',
  },
  {
    title: 'Michelin Recommended',
    organization: 'Michelin Guide',
    description: 'High quality cooking worth a stop',
  },
];

export const reviews: Review[] = [
  {
    quote: 'We had such a brilliant experience in Achara I couldn\'t recommend it highly enough - food that was some of the best we\'ve ever had.',
    source: 'Google Reviews',
    rating: '★★★★★',
    link: 'https://www.google.com/maps/search/achara+dublin',
  },
  {
    quote: 'If you want the best food, experience, service and atmosphere Achara is the place to be. Fantastic food and wonderful service.',
    source: 'OpenTable Reviews (4.5★)',
    rating: '★★★★★',
    link: 'https://www.opentable.ie/r/achara-dublin-2',
  },
  {
    quote: 'A stellar Thai-influenced new opening where everything is spot on - a totally happy place with delicious food.',
    source: 'The Irish Times',
    rating: '★★★★★',
  },
];

export const companyValues: CompanyValue[] = [
  {
    icon: '🌱',
    title: 'Fresh Ingredients',
    description: 'We source the finest local produce and import authentic Thai ingredients for the perfect balance of flavors.',
  },
  {
    icon: '🔥',
    title: 'Traditional Techniques', 
    description: 'Our charcoal grilling and traditional cooking methods ensure authentic taste and aroma in every dish.',
  },
  {
    icon: '❤️',
    title: 'Warm Hospitality',
    description: 'Thai hospitality is at the heart of our service, making every guest feel welcome and valued.',
  },
  {
    icon: '🎯',
    title: 'Excellence',
    description: 'We strive for perfection in every aspect, from ingredient selection to presentation and service.',
  },
];

export const heroStats: Stat[] = [
  { value: '2024', label: 'Restaurant of the Year' },
  { value: '4.5★', label: 'OpenTable Rating' },
  { value: '100%', label: 'Fresh Ingredients' },
];

export const aboutHighlights: CompanyValue[] = [
  {
    icon: '',
    title: 'Fresh Daily',
    description: 'Ingredients sourced locally',
  },
  {
    icon: '',
    title: 'Charcoal Grilled', 
    description: 'Traditional cooking methods',
  },
];