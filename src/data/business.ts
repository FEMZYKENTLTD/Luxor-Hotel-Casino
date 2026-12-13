/**
 * Verified business facts — extracted ONLY from the supplied Google Maps
 * listing. See docs/VERIFIED-INFORMATION.md for the full source record.
 * Do not add fields here that are not present on the listing.
 */

export const business = {
  name: 'Luxor Hotel & Casino',
  category: '4-star hotel · casino resort',
  tagline: 'Egypt-themed casino resort on the south end of the Strip',
  streetAddress: '3900 S Las Vegas Blvd',
  addressLine: '3900 S Las Vegas Blvd, Las Vegas, NV 89119',
  city: 'Las Vegas',
  region: 'NV',
  postalCode: '89119',
  plusCode: '3RWF+6H, Las Vegas, Nevada',
  latitude: 36.09551,
  longitude: -115.1760672,
  rating: '4.1',
  reviewCount: '106,314',
  photoCount: '271,156',
  checkIn: '3:00 PM',
  checkOut: '11:00 AM',
  pyramidStories: 30,
  beamWatts: '315,000',
  airportMiles: 2,
  description:
    'Housed in a 30-story pyramid topped with a 315,000-watt light beam, this vibrant Egypt-themed casino resort on the south end of the Strip is 2 miles from Harry Reid International Airport.',
} as const

export type Amenity = {
  label: string
  /** lucide-react icon name resolved in AmenityGrid */
  icon: string
}

/** "Hotel details" amenities exactly as listed on the Google Maps listing. */
export const amenities: Amenity[] = [
  { label: 'Free Wi-Fi', icon: 'Wifi' },
  { label: 'Breakfast', icon: 'Coffee' },
  { label: 'Parking', icon: 'Car' },
  { label: 'Accessible', icon: 'Accessibility' },
  { label: 'Outdoor pool', icon: 'Waves' },
  { label: 'Air-conditioned', icon: 'Snowflake' },
  { label: 'Business center', icon: 'Briefcase' },
  { label: 'Pet-friendly', icon: 'PawPrint' },
  { label: 'Room service', icon: 'ConciergeBell' },
  { label: 'Kid-friendly', icon: 'Baby' },
  { label: 'Restaurant', icon: 'Utensils' },
  { label: 'Airport shuttle', icon: 'Bus' },
  { label: 'Hot tub', icon: 'Droplets' },
  { label: 'Spa', icon: 'Sparkles' },
  { label: 'Fitness center', icon: 'Dumbbell' },
  { label: 'Bar', icon: 'Martini' },
  { label: 'Smoke-free', icon: 'CigaretteOff' },
]

/** A curated preview shown on the homepage. */
export const featuredAmenities: Amenity[] = [
  { label: 'Outdoor pool', icon: 'Waves' },
  { label: 'Spa', icon: 'Sparkles' },
  { label: 'Fitness center', icon: 'Dumbbell' },
  { label: 'Restaurant', icon: 'Utensils' },
  { label: 'Bar', icon: 'Martini' },
  { label: 'Free Wi-Fi', icon: 'Wifi' },
  { label: 'Room service', icon: 'ConciergeBell' },
  { label: 'Airport shuttle', icon: 'Bus' },
]

export type DirectoryCount = { label: string; count: string; icon: string }

/** Directory category counts exactly as shown in the listing's Directory. */
export const directoryCounts: DirectoryCount[] = [
  { label: 'Food & Drink', count: '19', icon: 'Utensils' },
  { label: 'Shopping', count: '6', icon: 'ShoppingBag' },
  { label: 'Recreations', count: '2', icon: 'Ticket' },
  { label: 'Services', count: '3', icon: 'Briefcase' },
  { label: 'Health & Beauty', count: '1', icon: 'Sparkles' },
  { label: 'Parking', count: '1', icon: 'Car' },
  { label: 'Other', count: '17', icon: 'LayoutGrid' },
  { label: 'More categories', count: '+3', icon: 'Plus' },
]

export type Attraction = {
  name: string
  type: string
  floor?: string
  /** Opening time exactly as displayed on the listing */
  hoursShown?: string
  image?: string
  imageAlt?: string
  icon: string
}

/** Directory entries explicitly shown on the listing. */
export const attractions: Attraction[] = [
  {
    name: 'Titanic: The Artifact Exhibition',
    type: 'Exhibit',
    floor: 'Floor 2',
    hoursShown: 'Opens 11 AM',
    image: 'images/exhibit.jpg',
    imageAlt:
      'Original artwork: dramatic museum gallery with a golden ceremonial mask under spotlights',
    icon: 'Landmark',
  },
  {
    name: 'Play Playground',
    type: 'Tourist attraction',
    floor: 'Floor 1',
    hoursShown: 'Opens 10 AM',
    image: 'images/playground.jpg',
    imageAlt:
      'Original artwork: colourful indoor interactive play structures with glowing floor panels',
    icon: 'Gamepad2',
  },
  {
    name: 'Blue Man Group Las Vegas',
    type: 'Entertainer',
    hoursShown: 'Opens 5 PM',
    image: 'images/stage.jpg',
    imageAlt:
      'Original artwork: theatrical stage with blue and white light beams cutting through haze',
    icon: 'Mic',
  },
  {
    name: "Discovering King Tut's Tomb",
    type: 'Exhibit',
    floor: 'Floor 1',
    hoursShown: 'Opens 10 AM',
    icon: 'Scroll',
  },
]

export type NearbyPlace = {
  name: string
  detail: string
  distance: string
}

export const nearbyPlaces: NearbyPlace[] = [
  { name: 'Excalibur Hotel & Casino', detail: '4.1 · 86,979 reviews', distance: '0.2 mi away' },
  { name: 'Desert Rose Resort', detail: '4.4 · 4,523 reviews', distance: '0.5 mi away' },
]

/** Room options displayed in the listing's price panel (rates excluded). */
export const roomOptions = ['1 king bed', '1 queen bed']

/** Gallery artwork used on The Resort page. */
export const gallery = [
  {
    src: 'images/lobby.jpg',
    alt: 'Original artwork: grand Egyptian-themed hotel lobby with towering carved columns',
    caption: 'Grand lobby — Egypt-inspired interiors',
  },
  {
    src: 'images/pool.jpg',
    alt: 'Original artwork: outdoor resort pool at dusk below the pyramid',
    caption: 'Outdoor pool — listed amenity',
  },
  {
    src: 'images/room.jpg',
    alt: 'Original artwork: upscale guest room with a night view of the Las Vegas Strip',
    caption: 'Guest rooms — king and queen options shown on the listing',
  },
  {
    src: 'images/casino.jpg',
    alt: 'Original artwork: warm-lit casino gaming floor with glowing machines',
    caption: 'Casino resort floor',
  },
  {
    src: 'images/dining.jpg',
    alt: 'Original artwork: sophisticated resort restaurant set for the evening',
    caption: 'Dining — restaurant and bar listed amenities',
  },
]
