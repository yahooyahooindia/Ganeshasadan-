export const BUSINESS = {
  name: 'GANESHA SADAN',
  displayName: 'Ganesha Sadan',
  tagline: 'A Welcoming Stay',
  phoneDisplay: '+91 88937 59574',
  phoneHref: 'tel:+918893759574',
  whatsappNumber: '918893759574',
  website: 'ganeshasadanreserve.site',
  websiteUrl: 'https://ganeshasadanreserve.site',
  copyrightYear: 2026,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Namaste Ganesha Sadan, I would like to enquire about room availability, booking details, and room tariffs for an upcoming stay.';

export const IMAGES = {
  propertyExterior: '/src/assets/images/regenerated_image_1797670332252.webp',
  interiorLobby: '/src/assets/images/interior_lobby_1797669079705.jpg',
  roomStandard: '/src/assets/images/regenerated_image_1797670494857.webp',
  roomFamily: '/src/assets/images/room_family_suite_1797669078442.jpg',
  courtyardVeranda: '/src/assets/images/courtyard_veranda_1797669079580.jpg',
} as const;

export interface GallerySpace {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_SPACES: GallerySpace[] = [
  {
    id: 'lobby',
    title: 'Guest Room Interiors',
    caption: 'Clean tiled floors & warm lighting',
    image: IMAGES.interiorLobby,
    alt: 'Spacious guest room at Ganesha Sadan with double bed, air conditioning, attached bathroom, and warm lighting',
  },
  {
    id: 'double',
    title: 'Restful Bedrooms',
    caption: 'Crisp linens & quiet morning light',
    image: IMAGES.roomStandard,
    alt: 'Double bedroom accommodation at Ganesha Sadan prepared with clean bedding for families and pilgrims',
  },
  {
    id: 'family',
    title: 'Family Interiors',
    caption: 'Spacious layouts for shared stays',
    image: IMAGES.roomFamily,
    alt: 'Spacious family suite and group room at Ganesha Sadan with multiple beds and seating area',
  },
  {
    id: 'veranda',
    title: 'Group Stay Space',
    caption: 'Flexible arrangements for travelling groups',
    image: IMAGES.courtyardVeranda,
    alt: 'Group stay accommodation layout at Ganesha Sadan with comfortable floor and bed sleeping arrangements',
  },
];

export interface AboutFeature {
  id: string;
  title: string;
  description: string;
  icon: 'users' | 'compass' | 'messageSquare' | 'phoneCall';
}

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    id: 'family-focused',
    title: 'Family-Focused',
    description:
      'Multiple accommodation options suited for parents, elders, and children travelling together.',
    icon: 'users',
  },
  {
    id: 'pilgrim-friendly',
    title: 'Pilgrim-Friendly',
    description:
      'A calm, welcoming pilgrim stay for devotees, religious visits, and early-morning journeys.',
    icon: 'compass',
  },
  {
    id: 'easy-enquiries',
    title: 'Easy Enquiries',
    description:
      'Simple room availability enquiries—share your travel dates and guest count directly.',
    icon: 'messageSquare',
  },
  {
    id: 'guest-communication',
    title: 'Guest Communication',
    description:
      'Direct WhatsApp booking communication at +91 88937 59574 for prompt, personal replies.',
    icon: 'phoneCall',
  },
];

export interface RoomFaq {
  question: string;
  answer: string;
}

export interface RoomCategory {
  number: string;
  slug: string;
  name: string;
  ctaLabel: string;
  maxGuests: number;
  capacityMeta: string;
  description: string;
  secondaryCopy: string;
  facilities: string[];
  seoTitle: string;
  seoDescription: string;
  pageHeading: string;
  image: string;
  imageAlt: string;
  idealFor: string[];
  overviewParagraphs: string[];
  faqs: RoomFaq[];
}

export const ROOMS: RoomCategory[] = [
  {
    number: '01',
    slug: 'standard-room',
    name: 'Standard Room',
    ctaLabel: 'Enquire About Standard Room',
    maxGuests: 2,
    capacityMeta: 'Up to 2 Guests · Everyday Comfort',
    description:
      'Looking for a simple and convenient room booking option? Explore the Standard Room at Ganesha Sadan.',
    secondaryCopy:
      'Contact us to check room availability, occupancy details and applicable room tariffs.',
    facilities: [
      'Double bed with clean linens',
      'Attached private bathroom with hot water',
      'Ceiling fan & good ventilation',
      'Storage space & drinking water',
    ],
    seoTitle: 'Standard Room Booking | Ganesha Sadan',
    seoDescription:
      'Looking for a simple and convenient room booking option? Explore the Standard Room at Ganesha Sadan and enquire on WhatsApp at +91 88937 59574.',
    pageHeading: 'Standard Room Accommodation at Ganesha Sadan',
    image: IMAGES.roomStandard,
    imageAlt: 'Standard Room double bed accommodation at Ganesha Sadan with fresh linens and clean calm interior',
    idealFor: ['Couples & Solo Pilgrims', 'Short Stay Accommodation', 'Simple Convenient Booking'],
    overviewParagraphs: [
      'Looking for a simple and convenient room booking option? Explore the Standard Room at Ganesha Sadan. Prepared for dependable rest, it offers clean bedding, good ventilation, and a private attached bathroom with hot water.',
      'Contact us directly to check Standard Room availability, occupancy details, and applicable room tariffs for your upcoming visit.',
    ],
    faqs: [
      {
        question: 'How many guests can stay in the Standard Room?',
        answer:
          'Contact our booking team with your guest count—the Standard Room is suited for up to 2 guests with a double bed. For three guests, you can also explore our 3-Bed Room.',
      },
      {
        question: 'How can I check Standard Room availability and tariff?',
        answer:
          'Send a WhatsApp room enquiry to +91 88937 59574 with your check-in and check-out dates for current tariffs and availability.',
      },
      {
        question: 'Is the Standard Room suitable for pilgrim and short stays?',
        answer:
          'Yes, it is a convenient accommodation option for pilgrims, devotees, couples, and guests planning short visits.',
      },
    ],
  },
  {
    number: '02',
    slug: 'deluxe-ac-double-room',
    name: 'Deluxe AC Double Room',
    ctaLabel: 'Book Deluxe AC Double Room',
    maxGuests: 2,
    capacityMeta: 'Up to 2 Guests · Air-Conditioned',
    description:
      'Explore our Deluxe AC Double Room accommodation at Ganesha Sadan. This room category is suitable for guests looking for a double-bed room with air conditioning.',
    secondaryCopy:
      'Contact us for room availability and booking information.',
    facilities: [
      'Air conditioning with climate control',
      'Double bed with crisp bedding',
      'Attached modern bathroom & geyser',
      'Seating chair, mirror & charging points',
    ],
    seoTitle: 'Deluxe AC Double Room Booking | Ganesha Sadan',
    seoDescription:
      'Explore our Deluxe AC Double Room accommodation at Ganesha Sadan—a double-bed room with air conditioning. Enquire on WhatsApp for availability.',
    pageHeading: 'Deluxe AC Double Room at Ganesha Sadan',
    image: IMAGES.interiorLobby,
    imageAlt: 'Deluxe AC Double Room at Ganesha Sadan featuring air conditioning, double bed, and attached bathroom',
    idealFor: ['AC Room Booking', 'Couples & Pilgrims', 'Double-Bed Comfort'],
    overviewParagraphs: [
      'Explore our Deluxe AC Double Room accommodation at Ganesha Sadan. This room category is suitable for guests looking for a double-bed room with air conditioning and calm rest after travel.',
      'Contact our booking team directly on WhatsApp at +91 88937 59574 for room availability, current tariffs, and booking information.',
    ],
    faqs: [
      {
        question: 'Does the Deluxe AC Double Room include air conditioning?',
        answer:
          'Yes. This category is specifically designed for guests seeking a double-bed room with air conditioning and an attached private bathroom.',
      },
      {
        question: 'Can families or senior citizens enquire about this room?',
        answer:
          'Yes. Share any floor preference or comfort requests in your WhatsApp enquiry so our team can assist based on availability.',
      },
      {
        question: 'How do I book the Deluxe AC Double Room?',
        answer:
          'Submit a room enquiry through the website form or WhatsApp (+91 88937 59574) to confirm availability and booking terms directly.',
      },
    ],
  },
  {
    number: '03',
    slug: 'premium-double-room',
    name: 'Premium Double Room',
    ctaLabel: 'Enquire About Premium Room',
    maxGuests: 3,
    capacityMeta: 'Up to 2–3 Guests · Extra Space',
    description:
      'Discover the Premium Double Room accommodation option at Ganesha Sadan.',
    secondaryCopy:
      'Guests can contact our booking team to enquire about room facilities, availability and applicable tariffs.',
    facilities: [
      'Spacious layout with AC & ceiling fan',
      'Comfortable mattress & fresh linens',
      'Dedicated sitting corner for relaxation',
      'Private bathroom with hot water',
    ],
    seoTitle: 'Premium Double Room Booking | Ganesha Sadan',
    seoDescription:
      'Discover the Premium Double Room accommodation option at Ganesha Sadan. Contact our booking team on WhatsApp for facilities, availability and tariffs.',
    pageHeading: 'Premium Double Room at Ganesha Sadan',
    image: IMAGES.interiorLobby,
    imageAlt: 'Spacious Premium Double Room interior at Ganesha Sadan with comfortable mattress and AC',
    idealFor: ['Small Families (2–3 Guests)', 'Extra Floor Space', 'Longer Calm Stays'],
    overviewParagraphs: [
      'Discover the Premium Double Room accommodation option at Ganesha Sadan—offering additional floor space, comfortable bedding, and a calm sitting corner for relaxed stays.',
      'Guests can contact our booking team on WhatsApp to enquire about room facilities, AC or non-AC availability, occupancy details, and applicable tariffs.',
    ],
    faqs: [
      {
        question: 'Is the Premium Double Room suitable for a small family?',
        answer:
          'Yes. Many families and small groups enquire about the Premium Double Room as well as our Family Suite for added space.',
      },
      {
        question: 'How do I learn about Premium Double Room facilities and tariffs?',
        answer:
          'Contact Ganesha Sadan directly on WhatsApp at +91 88937 59574 with your preferred dates for current tariff and facility details.',
      },
      {
        question: 'Can I enquire for both AC and non-AC room preferences?',
        answer:
          'Yes. Mention your preferred room option in the enquiry form or WhatsApp message and our team will share available choices.',
      },
    ],
  },
  {
    number: '04',
    slug: 'family-suite',
    name: 'Family Suite',
    ctaLabel: 'Book Family Suite',
    maxGuests: 4,
    capacityMeta: 'Up to 4 Guests · Family Layout',
    description:
      'Planning a family stay? Explore the Family Suite accommodation option at Ganesha Sadan.',
    secondaryCopy:
      'Contact our team to discuss your family accommodation requirements, occupancy and booking availability.',
    facilities: [
      'Two comfortable double beds',
      'Air conditioning & airy windows',
      'Spacious attached bathroom & hot water',
      'Seating area & storage space',
    ],
    seoTitle: 'Family Suite Booking | Ganesha Sadan',
    seoDescription:
      'Planning a family stay? Explore the Family Suite accommodation option at Ganesha Sadan and contact our team on WhatsApp for booking availability.',
    pageHeading: 'Family Suite Accommodation at Ganesha Sadan',
    image: IMAGES.roomFamily,
    imageAlt: 'Family Suite at Ganesha Sadan featuring spacious layout with multiple beds and seating area for families',
    idealFor: ['Family Accommodation', 'Parents, Elders & Children', 'Multi-Day Family Visits'],
    overviewParagraphs: [
      'Planning a family stay? Explore the Family Suite accommodation option at Ganesha Sadan, arranged so parents, elders, and children can rest comfortably together in one spacious room.',
      'Contact our team on WhatsApp to discuss your family accommodation requirements, exact occupancy, check-in and check-out dates, and current booking availability.',
    ],
    faqs: [
      {
        question: 'Which room is best for a family stay at Ganesha Sadan?',
        answer:
          'You can enquire about the Family Suite, Premium Double Room, and other suitable room categories depending on your family size.',
      },
      {
        question: 'How many beds are in the Family Suite?',
        answer:
          'The Family Suite features two comfortable double beds suited for up to 4 guests staying together.',
      },
      {
        question: 'How can I confirm Family Suite availability?',
        answer:
          'Share your check-in date, check-out date, and guest count on WhatsApp at +91 88937 59574 for direct confirmation.',
      },
    ],
  },
  {
    number: '05',
    slug: 'group-stay-room',
    name: 'Group Stay Room',
    ctaLabel: 'Enquire About Group Stay',
    maxGuests: 10,
    capacityMeta: 'Up to 6+ Guests · Pilgrim & Group Stays',
    description:
      'Travelling with friends, family members or a group? Ganesha Sadan offers a Group Stay Room category for group accommodation enquiries.',
    secondaryCopy:
      'Share your group size and travel dates to enquire about suitable room availability.',
    facilities: [
      'Multiple beds in one shared room',
      'Space for luggage & belongings',
      'Well-ventilated with fan/AC options',
      'Coordinated group arrival enquiries',
    ],
    seoTitle: 'Group Stay Room & Group Accommodation | Ganesha Sadan',
    seoDescription:
      'Travelling with friends, family or a pilgrim group? Enquire about Group Stay Room accommodation at Ganesha Sadan via WhatsApp.',
    pageHeading: 'Group Stay Room & Group Accommodation at Ganesha Sadan',
    image: IMAGES.courtyardVeranda,
    imageAlt: 'Group Stay Room layout at Ganesha Sadan with multiple comfortable sleeping arrangements for group travel',
    idealFor: ['Pilgrim Groups & Devotees', 'Extended Family Tours', 'Friends Group Stays'],
    overviewParagraphs: [
      'Travelling with friends, family members or a group? Ganesha Sadan offers a Group Stay Room category for group accommodation enquiries so everyone can stay together conveniently.',
      'Share your group size, number of required rooms, and check-in and check-out dates on WhatsApp at +91 88937 59574 to enquire about suitable room availability.',
    ],
    faqs: [
      {
        question: 'How do we enquire for group accommodation?',
        answer:
          'Share your travel dates, total number of guests, and required rooms on WhatsApp (+91 88937 59574) to discuss available group stay arrangements.',
      },
      {
        question: 'Can pilgrimage groups enquire ahead of travel?',
        answer:
          'Yes. Pilgrims, devotees, and visitors are encouraged to contact our booking team before their visit to check room availability and booking requirements.',
      },
      {
        question: 'Are multiple beds arranged inside the Group Stay Room?',
        answer:
          'Yes, the Group Stay Room provides multiple sleeping arrangements in one shared space for travelling groups.',
      },
    ],
  },
  {
    number: '06',
    slug: 'three-bed-room',
    name: '3-Bed Room',
    ctaLabel: 'Book 3-Bed Room',
    maxGuests: 3,
    capacityMeta: 'Up to 3 Guests · Triple Occupancy',
    description:
      'Looking for a three-bed room for your family or group? Explore the 3-Bed Room accommodation category at Ganesha Sadan.',
    secondaryCopy:
      'Contact us to check availability and room details.',
    facilities: [
      'Three comfortable sleeping arrangements',
      'Attached bathroom with hot water',
      'Clean tiled flooring & fresh towels',
      'Bedside lighting & charging points',
    ],
    seoTitle: '3-Bed Room & Three Bed Room Booking | Ganesha Sadan',
    seoDescription:
      'Looking for a three-bed room for your family or group? Explore the 3-Bed Room at Ganesha Sadan and enquire on WhatsApp at +91 88937 59574.',
    pageHeading: '3-Bed Room (Three Bed Accommodation) at Ganesha Sadan',
    image: IMAGES.roomFamily,
    imageAlt: 'Triple occupancy 3-Bed Room accommodation at Ganesha Sadan with neat flooring and comfortable bedding',
    idealFor: ['Families of Three', 'Pilgrim Companions', 'Three Friends Travelling'],
    overviewParagraphs: [
      'Looking for a three-bed room for your family or group? Explore the 3-Bed Room accommodation category at Ganesha Sadan, designed for balanced comfort when three guests travel together.',
      'Contact us directly via WhatsApp or the enquiry form to check 3-Bed Room availability, occupancy details, and applicable booking terms.',
    ],
    faqs: [
      {
        question: 'Is the 3-Bed Room suitable for three adults or a small family?',
        answer:
          'Yes, it is arranged specifically with three sleeping spaces for families of three, pilgrim companions, or three friends.',
      },
      {
        question: 'How can I check 3-Bed Room availability?',
        answer:
          'Submit the enquiry form with 3-Bed Room selected or send a WhatsApp message to +91 88937 59574 with your travel dates.',
      },
      {
        question: 'How do I know the room tariff for the 3-Bed Room?',
        answer:
          'Contact Ganesha Sadan directly for current room prices and applicable booking terms for your travel dates.',
      },
    ],
  },
];

export const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Select Room Category',
    description: 'Select your preferred room category from our six stay options.',
  },
  {
    number: '02',
    title: 'Check-in Date',
    description: 'Share your expected check-in date.',
  },
  {
    number: '03',
    title: 'Check-out Date',
    description: 'Share your planned check-out date.',
  },
  {
    number: '04',
    title: 'Guests & Rooms',
    description: 'Provide the number of guests and rooms required.',
  },
  {
    number: '05',
    title: 'Contact on WhatsApp',
    description: 'Contact our team through WhatsApp at +91 88937 59574.',
  },
  {
    number: '06',
    title: 'Confirm Directly',
    description: 'Confirm availability, tariff and booking terms directly.',
  },
] as const;

export const STAY_HIGHLIGHTS = [
  {
    id: 'family',
    title: 'Family Accommodation at Ganesha Sadan',
    description:
      'Looking for family accommodation? Ganesha Sadan provides different room categories for families travelling together. Explore Standard Rooms, Premium Double Rooms, Family Suites and other available accommodation options.',
    ctaText: 'Contact us for family room availability and booking enquiries.',
    roomLink: '/rooms/family-suite',
    roomLinkLabel: 'Explore Family Suite',
  },
  {
    id: 'pilgrim',
    title: 'Pilgrim Accommodation',
    description:
      'Planning a pilgrimage or religious visit? Find out about accommodation options at Ganesha Sadan. Pilgrims, devotees and visitors can enquire about available rooms, group accommodation and family stay arrangements.',
    ctaText: 'Contact our team before your visit to check room availability and booking requirements.',
    roomLink: '/rooms/standard-room',
    roomLinkLabel: 'Explore Standard Room',
  },
  {
    id: 'group',
    title: 'Group Accommodation',
    description:
      'Travelling with a group? Ganesha Sadan welcomes group accommodation enquiries. Share your travel dates, number of guests and required rooms to discuss available accommodation options.',
    ctaText: 'Contact us directly for group room booking enquiries.',
    roomLink: '/rooms/group-stay-room',
    roomLinkLabel: 'Explore Group Stay Room',
  },
] as const;

export const WHY_ENQUIRE_POINTS = [
  'Multiple room categories',
  'Accommodation options for families',
  'Room options for group travellers',
  'AC and other room categories as listed',
  'Direct WhatsApp booking enquiries',
  'Easy room availability enquiries',
  'Simple booking communication',
] as const;

export const GUEST_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5–6 Guests',
  '7–10 Guests',
  '10+ Guests (Group Stay)',
] as const;

export interface HouseRule {
  number: string;
  title: string;
  description: string;
}

export const HOUSE_RULES: HouseRule[] = [
  {
    number: '01',
    title: 'Check-In & Check-Out',
    description:
      'Please coordinate your arrival and departure times in advance via WhatsApp. Early check-in or late check-out is accommodated whenever rooms are available.',
  },
  {
    number: '02',
    title: 'Valid Photo Identification',
    description:
      'All adult guests are requested to present a valid government-issued photo ID (Aadhaar, Passport, Driving Licence, or Voter ID) at the time of check-in.',
  },
  {
    number: '03',
    title: 'Peaceful Atmosphere',
    description:
      'Ganesha Sadan welcomes families and pilgrims seeking rest. Guests are kindly asked to keep noise levels low, particularly during late evenings and early mornings.',
  },
  {
    number: '04',
    title: 'Cleanliness & Care',
    description:
      'We take pride in maintaining clean rooms and common areas. Please help preserve the surroundings by disposing of waste responsibly and keeping linens tidy.',
  },
  {
    number: '05',
    title: 'Visitors & Safety',
    description:
      'For the comfort and safety of all residing families, outside visitors are permitted only in common reception areas and with prior notice to the host.',
  },
  {
    number: '06',
    title: 'Respect for Property & Traditions',
    description:
      'Smoking, alcohol consumption, and disruptive activities are strictly discouraged inside rooms and premises to maintain a wholesome family environment.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How can I book a room at Ganesha Sadan?',
    answer:
      'You can contact Ganesha Sadan through WhatsApp and enquire about your preferred room category and travel dates.',
  },
  {
    id: 'faq-2',
    question: 'Does Ganesha Sadan offer online room booking?',
    answer:
      'You can submit a room enquiry through the website or WhatsApp. Confirm your reservation directly with the booking team.',
  },
  {
    id: 'faq-3',
    question: 'What types of rooms are available?',
    answer:
      'The listed categories include Standard Room, Deluxe AC Double Room, Premium Double Room, Family Suite, Group Stay Room and 3-Bed Room.',
  },
  {
    id: 'faq-4',
    question: 'Can families stay at Ganesha Sadan?',
    answer:
      'Families can enquire about suitable room categories and occupancy requirements.',
  },
  {
    id: 'faq-5',
    question: 'Is a group room available?',
    answer:
      'You can enquire about Group Stay Room availability by sharing your group size and travel dates.',
  },
  {
    id: 'faq-6',
    question: 'How can I check room availability?',
    answer:
      'Contact our booking team with your check-in and check-out dates.',
  },
  {
    id: 'faq-7',
    question: 'How can I know the room tariff?',
    answer:
      'Contact Ganesha Sadan directly for current room prices and applicable booking terms.',
  },
  {
    id: 'faq-8',
    question: 'Can I book through WhatsApp?',
    answer:
      'Yes. Send your room enquiry through our WhatsApp booking contact.',
  },
  {
    id: 'faq-9',
    question: 'Which room is suitable for a family?',
    answer:
      'You can enquire about the Family Suite, Premium Double Room and other suitable room options.',
  },
  {
    id: 'faq-10',
    question: 'How can I contact Ganesha Sadan?',
    answer:
      'WhatsApp Booking Number: +91 88937 59574.',
  },
];
