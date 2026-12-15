// Traveler personas used across Activities / Safety / Insurance pages.
// Photos are from randomuser.me — a free, public placeholder-portrait service
// commonly used as stand-ins for "model" photos in demos (not real individuals'
// private photos being used without consent; it's a purpose-built placeholder API).
export const travelerPersonas = {
  boy: {
    name: 'Aiden',
    role: 'Adventure Traveler',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  girl: {
    name: 'Mia',
    role: 'Culture & Heritage Explorer',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
};

export const activities = [
  {
    id: 'trekking-hiking',
    name: 'Trekking & Hiking',
    image: 'https://picsum.photos/seed/trekking-activity/640/420',
    description: 'Guided trails through hills, forests, and national parks for all fitness levels.',
    bestFor: ['Nandi Hills', 'Eravikulam National Park', 'Anamudi Peak', 'Niagara Gorge Trail'],
  },
  {
    id: 'wildlife-safari',
    name: 'Wildlife Safari',
    image: 'https://picsum.photos/seed/safari-activity/640/420',
    description: 'Jeep and walking safaris to spot native wildlife in protected sanctuaries.',
    bestFor: ['Bannerghatta National Park', 'Eravikulam National Park'],
  },
  {
    id: 'water-sports',
    name: 'Water Sports & Boating',
    image: 'https://picsum.photos/seed/watersports-activity/640/420',
    description: 'Kayaking, pedal boats, and speed boat rides on lakes, backwaters, and rivers.',
    bestFor: ['Kundala Lake', 'Mattupetty Dam', 'Maid of the Mist Boat Tour'],
  },
  {
    id: 'adventure-riding',
    name: 'Adventure Riding (Bike / ATV)',
    image: 'https://picsum.photos/seed/riding-activity/640/420',
    description: 'Off-road biking and ATV rides through scenic hill and trail terrain.',
    bestFor: ['Munnar Tea Gardens', 'Top Station Viewpoint'],
  },
  {
    id: 'museum-heritage-tours',
    name: 'Museum & Heritage Tours',
    image: 'https://picsum.photos/seed/museum-activity/640/420',
    description: 'Guided walkthroughs of palaces, museums, and UNESCO-recognized heritage sites.',
    bestFor: ['Mysore Palace', 'Metropolitan Museum of Art', 'Mattancherry Palace'],
  },
  {
    id: 'theme-parks',
    name: 'Theme Parks & Rides',
    image: 'https://picsum.photos/seed/themepark-activity/640/420',
    description: 'Roller coasters, water rides, and family-friendly entertainment parks.',
    bestFor: ['Wonderla Amusement Park', 'Universal Studios Hollywood', 'Disneyland Park'],
  },
  {
    id: 'beach-relaxation',
    name: 'Beach & Coastal Relaxation',
    image: 'https://picsum.photos/seed/beach-activity/640/420',
    description: 'Sunbathing, beach walks, and seaside dining along the coast.',
    bestFor: ['Fort Kochi Beach', 'Cherai Beach', 'Santa Monica Pier', 'Venice Beach Boardwalk'],
  },
  {
    id: 'photography-tours',
    name: 'Photography Tours',
    image: 'https://picsum.photos/seed/photography-activity/640/420',
    description: 'Golden-hour viewpoints and guided photo walks through scenic landmarks.',
    bestFor: ['Hollywood Sign Viewpoint', 'Twin Peaks Viewpoint', 'Echo Point'],
  },
];
