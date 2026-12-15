// Worldwide destinations: Country -> State/Province -> City -> Top 10 Places.
// This is a seed dataset covering 2 countries as a starting point. The shape is
// fully data-driven, so adding more countries/states/cities later is just
// appending more entries here — no component changes needed.

function places(list) {
  return list.map((p, idx) => ({ id: `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, rank: idx + 1, ...p }));
}

export const countries = [
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    continent: 'Asia',
    heroImage: 'https://picsum.photos/seed/india-country/1600/600',
    description:
      'A vast and diverse country spanning tropical beaches, ancient temples, Himalayan peaks, and bustling tech cities.',
    states: [
      {
        id: 'karnataka',
        name: 'Karnataka',
        cities: [
          {
            id: 'bangalore',
            name: 'Bangalore',
            lat: 12.9716,
            lng: 77.5946,
            image: 'https://picsum.photos/seed/bangalore-city/900/500',
            description: "India's Silicon Valley, known for its gardens, palaces, and vibrant nightlife.",
            places: places([
              { name: 'Lalbagh Botanical Garden', lat: 12.9507, lng: 77.5848, category: 'Nature', image: 'lalbagh', description: 'A 240-acre botanical garden with a glasshouse and rare plant collections.' },
              { name: 'Bangalore Palace', lat: 12.9986, lng: 77.5920, category: 'Heritage', image: 'bangalore-palace', description: 'Tudor-style royal palace with lush lawns and period interiors.' },
              { name: 'Cubbon Park', lat: 12.9763, lng: 77.5929, category: 'Nature', image: 'cubbon-park', description: 'A sprawling green park in the heart of the city, great for walks.' },
              { name: 'ISKCON Temple Bangalore', lat: 13.0100, lng: 77.5510, category: 'Spiritual', image: 'iskcon-bangalore', description: 'A grand modern temple complex dedicated to Lord Krishna.' },
              { name: 'Vidhana Soudha', lat: 12.9794, lng: 77.5910, category: 'Heritage', image: 'vidhana-soudha', description: 'The iconic seat of Karnataka\'s state legislature, a Neo-Dravidian landmark.' },
              { name: 'Wonderla Amusement Park', lat: 12.8561, lng: 77.4057, category: 'Adventure', image: 'wonderla', description: 'Popular amusement park with water and land rides for the whole family.' },
              { name: "Tipu Sultan's Summer Palace", lat: 12.9591, lng: 77.5739, category: 'Heritage', image: 'tipu-palace', description: 'An ornate 18th-century wooden palace built by Tipu Sultan.' },
              { name: 'Bannerghatta National Park', lat: 12.7998, lng: 77.5774, category: 'Wildlife', image: 'bannerghatta', description: 'Safari park home to lions, tigers, and a butterfly enclosure.' },
              { name: 'Nandi Hills', lat: 13.3702, lng: 77.6835, category: 'Nature', image: 'nandi-hills', description: 'A scenic hill station popular for sunrise treks near the city.' },
              { name: 'UB City Mall', lat: 12.9716, lng: 77.5967, category: 'Shopping', image: 'ub-city', description: 'Upscale shopping and dining destination in central Bangalore.' },
            ]),
          },
          {
            id: 'mysore',
            name: 'Mysore',
            lat: 12.2958,
            lng: 76.6394,
            image: 'https://picsum.photos/seed/mysore-city/900/500',
            description: 'The City of Palaces, famed for its royal heritage and silk sarees.',
            places: places([
              { name: 'Mysore Palace', lat: 12.3052, lng: 76.6552, category: 'Heritage', image: 'mysore-palace', description: 'A magnificent Indo-Saracenic palace, illuminated nightly with 100,000 bulbs.' },
              { name: 'Chamundi Hills', lat: 12.2724, lng: 76.6730, category: 'Spiritual', image: 'chamundi-hills', description: 'Hilltop temple dedicated to Goddess Chamundeshwari with panoramic city views.' },
              { name: 'Brindavan Gardens', lat: 12.4244, lng: 76.5735, category: 'Nature', image: 'brindavan-gardens', description: 'Terraced garden with musical fountains beside the Krishna Raja Sagara dam.' },
              { name: "St. Philomena's Church", lat: 12.3135, lng: 76.6516, category: 'Heritage', image: 'st-philomena', description: 'One of the tallest neo-Gothic churches in Asia.' },
              { name: 'Mysore Zoo', lat: 12.3052, lng: 76.6654, category: 'Wildlife', image: 'mysore-zoo', description: 'One of India\'s oldest zoos, home to a wide variety of species.' },
              { name: 'Jaganmohan Palace Art Gallery', lat: 12.3068, lng: 76.6505, category: 'Museum', image: 'jaganmohan-palace', description: 'Art gallery housed in a former royal palace with rare paintings.' },
              { name: 'Rail Museum', lat: 12.3100, lng: 76.6480, category: 'Museum', image: 'rail-museum', description: 'Vintage locomotives and royal rail carriages on display.' },
              { name: 'Karanji Lake Nature Park', lat: 12.3010, lng: 76.6610, category: 'Nature', image: 'karanji-lake', description: 'A lake and aviary park ideal for birdwatching and boating.' },
              { name: 'Srirangapatna Fort', lat: 12.4160, lng: 76.6930, category: 'Heritage', image: 'srirangapatna', description: 'Historic island fort, former capital of Tipu Sultan.' },
              { name: 'Devaraja Market', lat: 12.3086, lng: 76.6540, category: 'Shopping', image: 'devaraja-market', description: 'A century-old market bursting with spices, flowers, and local crafts.' },
            ]),
          },
        ],
      },
      {
        id: 'kerala',
        name: 'Kerala',
        cities: [
          {
            id: 'kochi',
            name: 'Kochi',
            lat: 9.9312,
            lng: 76.2673,
            image: 'https://picsum.photos/seed/kochi-city/900/500',
            description: 'A coastal city blending colonial history with backwaters and beaches.',
            places: places([
              { name: 'Fort Kochi Beach', lat: 9.9654, lng: 76.2424, category: 'Beach', image: 'fort-kochi-beach', description: 'A laid-back beach lined with cafes and colonial-era buildings.' },
              { name: 'Chinese Fishing Nets', lat: 9.9667, lng: 76.2416, category: 'Heritage', image: 'chinese-nets', description: 'Iconic cantilevered fishing nets introduced by Chinese traders.' },
              { name: 'Mattancherry Palace', lat: 9.9580, lng: 76.2598, category: 'Heritage', image: 'mattancherry-palace', description: 'A 16th-century palace with Kerala murals depicting Hindu temple art.' },
              { name: 'Paradesi Synagogue', lat: 9.9578, lng: 76.2590, category: 'Heritage', image: 'jewish-synagogue', description: 'One of the oldest active synagogues in the Commonwealth.' },
              { name: 'Marine Drive Kochi', lat: 9.9755, lng: 76.2766, category: 'Nature', image: 'marine-drive', description: 'A scenic waterfront promenade popular for evening walks.' },
              { name: 'Hill Palace Museum', lat: 10.0088, lng: 76.3464, category: 'Museum', image: 'hill-palace', description: 'Kerala\'s largest archaeological museum, once a royal residence.' },
              { name: 'Cherai Beach', lat: 10.1397, lng: 76.1808, category: 'Beach', image: 'cherai-beach', description: 'A golden-sand beach known for dolphin sightings and calm waters.' },
              { name: 'Bolgatty Palace', lat: 9.9926, lng: 76.2707, category: 'Heritage', image: 'bolgatty-palace', description: 'A Dutch-era palace on an island, now a heritage hotel.' },
              { name: 'Kerala Folklore Museum', lat: 9.9400, lng: 76.3100, category: 'Museum', image: 'folklore-museum', description: 'A unique museum showcasing Kerala\'s traditional art and architecture.' },
              { name: 'Willingdon Island', lat: 9.9497, lng: 76.2680, category: 'Nature', image: 'willingdon-island', description: 'A man-made island offering harbor views and heritage hotels.' },
            ]),
          },
          {
            id: 'munnar',
            name: 'Munnar',
            lat: 10.0889,
            lng: 77.0595,
            image: 'https://picsum.photos/seed/munnar-city/900/500',
            description: 'A misty hill station famed for rolling tea plantations.',
            places: places([
              { name: 'Munnar Tea Gardens', lat: 10.0896, lng: 77.0598, category: 'Nature', image: 'tea-gardens', description: 'Endless emerald tea plantations draped across rolling hills.' },
              { name: 'Eravikulam National Park', lat: 10.1667, lng: 77.0500, category: 'Wildlife', image: 'eravikulam', description: 'Home to the endangered Nilgiri Tahr and the rare Neelakurinji flower.' },
              { name: 'Mattupetty Dam', lat: 10.1004, lng: 77.1267, category: 'Nature', image: 'mattupetty-dam', description: 'A scenic dam with boating amid pine and tea estates.' },
              { name: 'Top Station Viewpoint', lat: 10.1500, lng: 77.1667, category: 'Nature', image: 'top-station', description: 'The highest point near Munnar with sweeping Western Ghats views.' },
              { name: 'Anamudi Peak', lat: 10.1667, lng: 77.0667, category: 'Adventure', image: 'anamudi-peak', description: 'The highest peak in South India, popular with trekkers.' },
              { name: 'Echo Point', lat: 10.0833, lng: 77.1167, category: 'Nature', image: 'echo-point', description: 'A picturesque lake known for its natural echo effect.' },
              { name: 'Kundala Lake', lat: 10.1333, lng: 77.1167, category: 'Nature', image: 'kundala-lake', description: 'A high-altitude lake offering pedal boating surrounded by hills.' },
              { name: 'Tea Museum', lat: 10.0950, lng: 77.0650, category: 'Museum', image: 'tea-museum', description: 'Learn tea processing history and sample fresh estate tea.' },
              { name: 'Blossom Park', lat: 10.0880, lng: 77.0610, category: 'Nature', image: 'blossom-park', description: 'A flower park with topiary gardens and a mini waterfall.' },
              { name: 'Attukal Waterfalls', lat: 10.0700, lng: 77.0300, category: 'Nature', image: 'attukal-falls', description: 'A roadside waterfall cascading through rocky terrain.' },
            ]),
          },
        ],
      },
    ],
  },
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    continent: 'North America',
    heroImage: 'https://picsum.photos/seed/usa-country/1600/600',
    description:
      'From coast to coast — iconic skylines, national parks, world-class museums, and natural wonders.',
    states: [
      {
        id: 'california',
        name: 'California',
        cities: [
          {
            id: 'los-angeles',
            name: 'Los Angeles',
            lat: 34.0522,
            lng: -118.2437,
            image: 'https://picsum.photos/seed/los-angeles-city/900/500',
            description: 'The entertainment capital of the world, sun, surf, and Hollywood glamour.',
            places: places([
              { name: 'Hollywood Walk of Fame', lat: 34.1016, lng: -118.3417, category: 'Culture', image: 'walk-of-fame', description: 'Thousands of stars honoring entertainment icons line Hollywood Blvd.' },
              { name: 'Griffith Observatory', lat: 34.1184, lng: -118.3004, category: 'Museum', image: 'griffith-observatory', description: 'Panoramic city views and free public telescopes atop Griffith Park.' },
              { name: 'Santa Monica Pier', lat: 34.0094, lng: -118.4973, category: 'Beach', image: 'santa-monica-pier', description: 'An iconic pier with an amusement park and beach boardwalk.' },
              { name: 'Universal Studios Hollywood', lat: 34.1381, lng: -118.3534, category: 'Adventure', image: 'universal-studios', description: 'A theme park and working studio with thrill rides and tours.' },
              { name: 'The Getty Center', lat: 34.0780, lng: -118.4741, category: 'Museum', image: 'getty-center', description: 'Art museum with stunning architecture and gardens overlooking the city.' },
              { name: 'Venice Beach Boardwalk', lat: 33.9850, lng: -118.4695, category: 'Beach', image: 'venice-beach', description: 'A bohemian beachfront famous for street performers and Muscle Beach.' },
              { name: 'Hollywood Sign Viewpoint', lat: 34.1341, lng: -118.3215, category: 'Nature', image: 'hollywood-sign', description: 'Hiking trails leading to classic views of the famous sign.' },
              { name: 'LACMA', lat: 34.0639, lng: -118.3592, category: 'Museum', image: 'lacma', description: 'The largest art museum in the western United States.' },
              { name: 'Disneyland Park (Anaheim)', lat: 33.8121, lng: -117.9190, category: 'Adventure', image: 'disneyland', description: 'The original Disney theme park, a short drive from downtown LA.' },
              { name: 'Rodeo Drive', lat: 34.0670, lng: -118.4016, category: 'Shopping', image: 'rodeo-drive', description: 'World-famous luxury shopping street in Beverly Hills.' },
            ]),
          },
          {
            id: 'san-francisco',
            name: 'San Francisco',
            lat: 37.7749,
            lng: -122.4194,
            image: 'https://picsum.photos/seed/san-francisco-city/900/500',
            description: 'Hilly streets, cable cars, and the iconic Golden Gate Bridge.',
            places: places([
              { name: 'Golden Gate Bridge', lat: 37.8199, lng: -122.4783, category: 'Nature', image: 'golden-gate', description: 'One of the most photographed bridges in the world.' },
              { name: 'Alcatraz Island', lat: 37.8267, lng: -122.4230, category: 'Heritage', image: 'alcatraz', description: 'A former federal prison, now a popular guided-tour island.' },
              { name: "Fisherman's Wharf", lat: 37.8080, lng: -122.4177, category: 'Culture', image: 'fishermans-wharf', description: 'A lively waterfront with seafood, shops, and sea lion colonies.' },
              { name: 'Golden Gate Park', lat: 37.7694, lng: -122.4862, category: 'Nature', image: 'golden-gate-park', description: 'An expansive urban park with gardens, museums, and lakes.' },
              { name: 'Lombard Street', lat: 37.8021, lng: -122.4187, category: 'Culture', image: 'lombard-street', description: 'The famously crooked, flower-lined street with eight switchbacks.' },
              { name: 'Pier 39', lat: 37.8087, lng: -122.4098, category: 'Shopping', image: 'pier-39', description: 'A bustling pier with shops, restaurants, and resident sea lions.' },
              { name: 'Chinatown San Francisco', lat: 37.7941, lng: -122.4078, category: 'Culture', image: 'chinatown-sf', description: 'The oldest Chinatown in North America, rich in food and culture.' },
              { name: 'Cable Car Ride', lat: 37.7955, lng: -122.4096, category: 'Adventure', image: 'cable-car', description: 'A historic, hand-operated cable car system climbing the city\'s hills.' },
              { name: 'Twin Peaks Viewpoint', lat: 37.7544, lng: -122.4477, category: 'Nature', image: 'twin-peaks', description: 'One of the best 360-degree viewpoints over the entire city.' },
              { name: 'Exploratorium', lat: 37.8016, lng: -122.3975, category: 'Museum', image: 'exploratorium', description: 'An interactive science museum on the waterfront, fun for all ages.' },
            ]),
          },
        ],
      },
      {
        id: 'new-york',
        name: 'New York',
        cities: [
          {
            id: 'new-york-city',
            name: 'New York City',
            lat: 40.7128,
            lng: -74.0060,
            image: 'https://picsum.photos/seed/nyc-city/900/500',
            description: 'The city that never sleeps — skyscrapers, Broadway, and world-class museums.',
            places: places([
              { name: 'Statue of Liberty', lat: 40.6892, lng: -74.0445, category: 'Heritage', image: 'statue-of-liberty', description: 'A universal symbol of freedom on Liberty Island.' },
              { name: 'Central Park', lat: 40.7829, lng: -73.9654, category: 'Nature', image: 'central-park', description: 'An 843-acre green oasis in the middle of Manhattan.' },
              { name: 'Times Square', lat: 40.7580, lng: -73.9855, category: 'Culture', image: 'times-square', description: 'The dazzling, neon-lit heart of the Theater District.' },
              { name: 'Empire State Building', lat: 40.7484, lng: -73.9857, category: 'Culture', image: 'empire-state', description: 'An Art Deco skyscraper with an iconic observation deck.' },
              { name: 'Metropolitan Museum of Art', lat: 40.7794, lng: -73.9632, category: 'Museum', image: 'met-museum', description: 'One of the world\'s largest and finest art museums.' },
              { name: 'Brooklyn Bridge', lat: 40.7061, lng: -73.9969, category: 'Heritage', image: 'brooklyn-bridge', description: 'A 19th-century suspension bridge with stunning skyline views.' },
              { name: 'Broadway Theater District', lat: 40.7590, lng: -73.9845, category: 'Culture', image: 'broadway', description: 'The pinnacle of live theater, with dozens of famous shows.' },
              { name: 'One World Observatory', lat: 40.7127, lng: -74.0134, category: 'Culture', image: 'one-world', description: 'Panoramic views from the tallest building in the Western Hemisphere.' },
              { name: 'High Line Park', lat: 40.7480, lng: -74.0048, category: 'Nature', image: 'high-line', description: 'An elevated park built on a former freight rail line.' },
              { name: 'Rockefeller Center', lat: 40.7587, lng: -73.9787, category: 'Culture', image: 'rockefeller-center', description: 'An entertainment complex famous for its skating rink and Top of the Rock.' },
            ]),
          },
          {
            id: 'niagara-falls',
            name: 'Niagara Falls',
            lat: 43.0962,
            lng: -79.0377,
            image: 'https://picsum.photos/seed/niagara-city/900/500',
            description: 'Thundering waterfalls straddling the US-Canada border.',
            places: places([
              { name: 'American Falls Viewpoint', lat: 43.0828, lng: -79.0742, category: 'Nature', image: 'american-falls', description: 'A close-up view of one of the three waterfalls at Niagara.' },
              { name: 'Maid of the Mist Boat Tour', lat: 43.0806, lng: -79.0753, category: 'Adventure', image: 'maid-of-the-mist', description: 'A legendary boat ride right up to the base of the falls.' },
              { name: 'Cave of the Winds', lat: 43.0819, lng: -79.0719, category: 'Adventure', image: 'cave-of-winds', description: 'Walkways that bring you within feet of the Bridal Veil Falls.' },
              { name: 'Niagara Gorge Trail', lat: 43.0950, lng: -79.0600, category: 'Nature', image: 'niagara-gorge', description: 'Scenic hiking trails along the dramatic river gorge.' },
              { name: 'Niagara Falls State Park', lat: 43.0837, lng: -79.0670, category: 'Nature', image: 'niagara-state-park', description: 'The oldest state park in the US, surrounding the falls.' },
              { name: 'Whirlpool State Park', lat: 43.1225, lng: -79.0570, category: 'Nature', image: 'whirlpool-park', description: 'Views of the dramatic natural whirlpool in the Niagara River.' },
              { name: 'Goat Island', lat: 43.0806, lng: -79.0665, category: 'Nature', image: 'goat-island', description: 'The island separating the American and Horseshoe Falls.' },
              { name: 'Niagara Scenic Trolley', lat: 43.0837, lng: -79.0670, category: 'Culture', image: 'niagara-trolley', description: 'A guided trolley tour around the park\'s key viewpoints.' },
              { name: 'Aquarium of Niagara', lat: 43.0920, lng: -79.0460, category: 'Museum', image: 'niagara-aquarium', description: 'Home to seals, sharks, and penguins near the falls.' },
              { name: 'Three Sisters Islands', lat: 43.0793, lng: -79.0618, category: 'Nature', image: 'three-sisters', description: 'A trio of small islands with rapids views upstream of the falls.' },
            ]),
          },
        ],
      },
    ],
  },
];

export function findCountry(countryId) {
  return countries.find((c) => c.id === countryId);
}

export function findState(countryId, stateId) {
  const country = findCountry(countryId);
  return country?.states.find((s) => s.id === stateId);
}

export function findCity(countryId, stateId, cityId) {
  const state = findState(countryId, stateId);
  return state?.cities.find((c) => c.id === cityId);
}

export function allCities() {
  return countries.flatMap((country) =>
    country.states.flatMap((state) =>
      state.cities.map((city) => ({ country, state, city }))
    )
  );
}
