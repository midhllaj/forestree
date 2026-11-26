// ─────────────────────────────────────────────────────────────────────────────
// Forestree Wilderness Holidays: all site content lives here.
// Edit this file, then run `node build.mjs` to regenerate /site.
//
// Anything set to null (or containing "TBC") renders as a clearly marked
// amber placeholder chip on the site. Search for TBC / null to find them all.
// See PLACEHOLDERS.md for the full checklist.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://www.forestree.in',
  name: 'Forestree Wilderness Holidays',
  short: 'Forestree',
  phone: '+91 94499 49772',
  phoneHref: 'tel:+919449949772',
  whatsapp: '919449949772',
  email: 'forestree.in@gmail.com',
  address: {
    street: 'M6CR+Q92, Kattayad Rd',
    locality: 'Sulthan Bathery',
    region: 'Kerala',
    district: 'Wayanad',
    postal: '673592',
    country: 'IN',
  },
  // Decoded from the Plus Code M6CR+Q92 (Sulthan Bathery)
  geo: { lat: 11.67195, lng: 76.24095 },
  mapsLink: 'https://share.google/cOgr19jMyzTUQysBU',
  mapsDirections: 'https://www.google.com/maps/dir/?api=1&destination=Forestree+Wilderness+Holidays+Sulthan+Bathery',
  mapsEmbed: 'https://maps.google.com/maps?q=Forestree%20Wilderness%20Holidays%2C%20Kattayad%20Rd%2C%20Sulthan%20Bathery&z=14&output=embed',
  google: { rating: 4.5, count: 280 },
  social: {
    facebook: 'https://www.facebook.com/forestree.in/',
    instagram: null, // TBC: paste Instagram URL
    youtube: null, // TBC: paste YouTube URL
  },
  // Host name and years from the Airbnb host profile. Add a photo / story later.
  owner: { name: 'Arun', years: 9, story: null },
  // From the Airbnb listings ("Check in after 1:00 pm, check out before 11:00 am")
  checkIn: '1:00 pm',
  checkOut: '11:00 am',
  waDefault: "Hi Forestree, I'd like to book [stay] for [dates]",
};

// Photos come from the existing forestree.in site (Wix media), served through
// Wix's image CDN which resizes them and returns AVIF/WebP automatically.
// To self-host later: drop files in site/assets/img/ and change IMG.base / ids.
export const IMG = { base: 'https://static.wixstatic.com/media/' };

export const PHOTOS = {
  hutNight: {
    id: 'f7796f_2029ea1e4c6045ef82dcb275f75b9452~mv2_d_5208_3747_s_4_2.jpg', w: 5208, h: 3747,
    alt: 'The hut lit up at night, its porch glowing warm against the dark forest',
  },
  campfire: {
    id: 'f7796f_f5a0fe5ce68f41ecb821142a8acf49fd~mv2_d_6000_4000_s_4_2.jpg', w: 6000, h: 4000,
    alt: 'Guests gathered around a crackling campfire in the dark',
  },
  hutFront: {
    id: 'f7796f_75533818f3a34548ac2d17100a063921~mv2_d_6000_4000_s_4_2.jpg', w: 6000, h: 4000,
    alt: 'Front of the hut with its timber gable and porch, framed by forest trees',
  },
  hutTall: {
    id: 'f7796f_201c592ecef14432bd02e7358c654bc2~mv2_d_3416_6000_s_4_2.jpg', w: 3416, h: 6000,
    alt: 'The hut small beneath towering forest trees and a clear blue sky',
  },
  hutTrees: {
    id: 'f7796f_36e42d02681049be8e158412ac225d23~mv2_d_5480_3890_s_4_2.jpg', w: 5480, h: 3890,
    alt: 'Green-walled hut with a timber gable sheltered beneath tall trees',
  },
  bedroom: {
    id: 'f7796f_b3a0e1c786304ace8a640b46ed73fd0a~mv2_d_3450_1716_s_2.jpg', w: 3450, h: 1716,
    alt: 'Inside the hut: king bed, sofa, dining table and a warm timber ceiling',
  },
  roofNight: {
    id: 'f7796f_1058d22cefe5469f9a846de2260350ed~mv2_d_5584_3851_s_4_2.jpg', w: 5584, h: 3851,
    alt: 'A slatted timber roof glowing amber beneath a pitch-black night sky',
  },
  forest: {
    id: 'f7796f_c90ee4fef69f42f2adfda7b5cc8b7a9a~mv2_d_2000_1500_s_2.jpg', w: 2000, h: 1500,
    alt: 'Dense green forest undergrowth and young trees on the property',
  },
  caterpillar: {
    id: 'f7796f_f2f00af3688341ff8cc1f8d24c4c1746~mv2_d_5258_2960_s_4_2.jpg', w: 5258, h: 2960,
    alt: 'Macro shot of a fuzzy caterpillar on a leaf in the forest',
  },
  // ── From Forestree's own Airbnb listings (served by Airbnb's image CDN) ──
  // air: path after a0.muscache.com/im/pictures/   r: width / height
  wbFront: { air: 'hosting/Hosting-976691178738637920/original/76e42925-3380-4c2c-b970-8b50cacd20eb.jpeg', r: 0.75,
    alt: 'The Wildebeest: a two-storey timber hut with an upstairs balcony, under tall trees' },
  wbSide: { air: 'hosting/Hosting-976691178738637920/original/72956731-4972-44ef-bdf0-4ee100cb76d4.jpeg', r: 4 / 3,
    alt: 'The Wildebeest from the path, its timber upper floor and balcony among the trees' },
  wbBed: { air: 'hosting/Hosting-976691178738637920/original/c5ac37a8-a562-42be-a50d-33a6df86a9d2.jpeg', r: 0.75,
    alt: 'The upstairs bedroom of the Wildebeest, panelled in timber' },
  wbBar: { air: 'miso/Hosting-976691178738637920/original/44099444-f3a4-463e-b84e-fdd5fa7286d9.jpeg', r: 1.5,
    alt: 'The Wildebeest balcony with its bar table, stools and a hanging lamp' },
  wbLight: { air: 'miso/Hosting-976691178738637920/original/46bcf916-b045-41c4-8884-45d1782014a2.jpeg', r: 1.5,
    alt: 'Morning light through the trees, seen from the Wildebeest balcony' },
  wbView: { air: 'miso/Hosting-976691178738637920/original/18378ffb-d241-44f4-8f51-17175ec7d178.jpeg', r: 1.5,
    alt: 'A timber balcony looking out over a forested hillside' },
  poolNight: { air: 'miso/Hosting-976691178738637920/original/3f555c97-239e-4db2-937a-bba92c6bf98b.jpeg', r: 1.5,
    alt: 'The shared pool lit up at night, with a timber hut behind it' },
  pjDusk: { air: '6ae84229-4b72-44a0-8aee-4c7ca3fe24c2.jpg', r: 2.22,
    alt: 'Peaking Jungle at dusk: a timber treehouse cabin raised on gnarled wooden stilts' },
  pjNight: { air: 'f335c957-7379-45d9-9d20-1abaef78910a.jpg', r: 2.22,
    alt: 'The treehouse cabin glowing at night, its stairs and verandah lit' },
  pjRoom: { air: 'c604e163-2bd0-443b-a437-d9fd5015cc23.jpg', r: 1.69,
    alt: 'Inside Peaking Jungle: beds in red linen and glass doors onto the verandah' },
  pjBeds: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzMzODk1MjQ1MTk5MTIxODYw/original/7963ec68-91ae-46c2-8e1e-6cee74db5738.jpeg', r: 1.5,
    alt: 'Beds made up in red, with towels folded into flowers' },
  pjBench: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzMzODk1MjQ1MTk5MTIxODYw/original/143d6baa-9e18-4cb0-b0b8-f078b05053ba.jpeg', r: 1.5,
    alt: 'A timber bench on the verandah, looking into the forest' },
  pjDeck: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzMzODk1MjQ1MTk5MTIxODYw/original/407bb639-a128-47b9-9498-d76d8b636492.jpeg', r: 1.5,
    alt: 'A covered timber dining deck with tables among the trees' },
  pjDay: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NzMzODk1MjQ1MTk5MTIxODYw/original/e2e43534-461a-4234-99e1-612245447e7b.jpeg', r: 1.5,
    alt: 'A tiled-roof timber cabin raised on stilts in the forest, by day' },
  pjLamps: { air: '39cded1e-bb6d-4677-8a58-1042a8813476.jpg', r: 2.22,
    alt: 'The verandah at night, a small table lit by lamps' },
  waNight: { air: '5eebe275-d8c1-45b7-9ca0-9f9de310e651.jpg', r: 2.22,
    alt: 'Woods Away at night: lit windows and balconies deep in the trees' },
  waDusk: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/4849bca3-5865-4f22-9af7-921f98399976.jpeg', r: 0.8,
    alt: 'The villa’s stacked timber balconies, lit at dusk' },
  waDay: { air: 'a072effb-539c-4cfe-9994-6d7af90183f0.jpg', r: 2.16,
    alt: 'Woods Away by day, half hidden in the trees' },
  waLiving: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/4fdbd50d-603e-42f4-9ca0-1da842912a51.jpeg', r: 1.64,
    alt: 'One of the two living rooms: sofas, a timber ceiling and a staircase' },
  waLounge: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/f5275407-cd73-4b23-aecc-73f6ab3f4260.jpeg', r: 1.5,
    alt: 'Living room in warm lamplight under a timber ceiling' },
  waBed1: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/63c4a8ad-802b-4405-a7a0-ba43b7a13151.jpeg', r: 1.5,
    alt: 'Bedroom one at Woods Away: a king bed beneath a timber ceiling' },
  waBed2: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/a2e18e2f-a5ae-4cf6-b86e-7e738494e8d5.jpeg', r: 1.5,
    alt: 'Bedroom two at Woods Away, with timber-framed windows' },
  waKitchen: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/478e9dae-0a35-42f2-b2ae-61eb3d89a83f.jpeg', r: 0.67,
    alt: 'The kitchenette, with a sink, kettle and storage' },
  waBalcony: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/05f00ead-65b8-46fb-8f43-51447696e295.jpeg', r: 0.67,
    alt: 'A chair on the balcony, looking straight into the trees' },
  poolDusk: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/fa9020c3-8f33-47a8-a74c-5a034fe29450.jpeg', r: 1.5,
    alt: 'The shared pool at dusk, lit blue and edged by trees' },
  sign: { air: '0dd579a0-8e48-46d0-9719-5471b893d575.jpg', r: 2.16,
    alt: 'A lit sign in the dark that reads “Wilderness starts here”' },
  tower: { air: 'miso/Hosting-976691178738637920/original/6d0484cb-f700-424b-a315-78ee3847edbd.jpeg', r: 0.67,
    alt: 'A raised timber lookout on stilts among the trees' },
  track: { air: 'miso/Hosting-976691178738637920/original/ae978f67-f52a-432c-9200-3b551743734e.jpeg', r: 0.67,
    alt: 'A dirt track running into the forest' },
  map: { air: 'hosting/Hosting-976691178738637920/original/99475b67-4592-41e0-b5e6-d2e0e0833413.jpeg', r: 0.84,
    alt: 'A tourist map of Wayanad district on the wall, with distances to nearby sights' },
  fruit: { air: '8974d053-baae-4711-aab5-1ea76a9ef657.jpg', r: 2.22,
    alt: 'A wooden bowl of fresh fruit on the grass' },
  pond: { air: 'hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MzUyMjEyMDQ%3D/original/76517ec4-bda1-40d8-b61f-d4ce9717bef4.jpeg', r: 1.5,
    alt: 'A lily pond edged with stone' },
  ducks: { air: '24acf7d4-e8a1-42a4-843a-069e553d8cc3.jpg', r: 2.22,
    alt: 'White ducks on a timber walkway beside the plants' },
};

export const GALLERY = ['pjDusk', 'poolNight', 'wbFront', 'hutNight', 'waLiving', 'forest', 'pjRoom', 'campfire', 'tower', 'waDusk', 'pond', 'hutFront', 'sign', 'wbLight', 'ducks', 'caterpillar'];

// ── STAYS ────────────────────────────────────────────────────────────────────
// price: number in ₹ or null (TBC). airbnb: full URL or null (TBC).
// photos: keys from PHOTOS that genuinely show THIS stay. Leave [] until you
// have real photos. The page then shows an illustrated "photos coming" panel.
export const STAYS = [
  {
    slug: 'jaguar-paw',
    name: 'Jaguar Paw',
    full: 'Jaguar Paw Jungle Private Hut',
    kind: 'Private jungle hut',
    scene: 'hut',
    tagline: 'The whole hut, your own campfire, and the jungle at the door.',
    intro: 'Exquisite, wild but cosy, a holiday hut surrounded by deep jungle. We named it Jaguar Paw. Yet it is not far from the township.',
    guests: 4, bedrooms: 1, beds: 3, baths: 1,
    guestsNote: 'Standard 4 guests. Flexible arrangements for larger groups (up to 10). Ask us.',
    rating: { value: 4.73, count: 169, source: 'Airbnb' },
    price: null,
    airbnb: 'https://www.airbnb.co.in/rooms/25114883',
    photos: ['hutFront', 'hutNight', 'bedroom', 'hutTall', 'hutTrees', 'campfire', 'roofNight'],
    cardPhoto: 'hutFront',
    highlights: [
      ['campfire', 'Private campfire', 'Your own outdoor fire place for long evenings under the canopy.'],
      ['bbq', 'BBQ setup', 'Grill outdoors beside the hut, with the forest for company.'],
      ['kitchen', 'Small essential kitchen', 'Cook for yourself, or give us a heads-up and we arrange food.'],
      ['tower', 'Watch & dine tower', 'A table up in the tower, looking out over the jungle.'],
    ],
    body: [
      'Enjoy the wilderness, indoor and outdoor cooking, campfires and BBQ grills, and spot elephants, deer and wild squirrels from your own patch of forest.',
      'The hut sits on a 4-acre private forestry farm bordered by the Wayanad Forest Reserve. You drive in along our own 200-metre private road.',
      'Guest access: a large bedroom with dining, two lounges / porticos, kitchen, an outdoor campfire place, the watch & dine tower, and unlimited privacy throughout the property.',
    ],
    sleeping: 'One king-size bed, one sofa bed, one small bed on a need basis',
    amenities: [
      ['campfire', 'Outdoor fire place for campfires & grilling'],
      ['bbq', 'BBQ setup'],
      ['kitchen', 'Small essential kitchen'],
      ['tower', 'Watch tower over the jungle, with a table to sip & snack'],
      ['food', 'Dining inside and outside the hut'],
      ['snow', 'Air conditioning (rarely needed outside peak summer)'],
      ['droplet', 'Hot water for showers'],
      ['towel', 'Essentials: towels, bed sheets, soap, toilet paper'],
      ['tv', 'LCD TV with DTH channels in the bedroom'],
      ['washer', 'Washer & iron on request'],
      ['laptop', 'Laptop-friendly space (bring your own data)'],
      ['caretaker', 'Caretaker on site 24 hours'],
      ['parking', 'Free parking on the premises'],
      ['calendar', 'Long stays of 28+ days welcome'],
    ],
  },
  {
    slug: 'wildebeest',
    name: 'The Wildebeest',
    full: 'The Wildebeest Private Hut',
    kind: 'Duplex hut',
    scene: 'duplex',
    tagline: 'A tiny two-storey hut facing a forest stream.',
    intro: 'A small duplex hut tucked into the green, with a stream running past the front. Made for a couple, a biker, a trekker or anyone travelling solo.',
    guests: 2, bedrooms: 1, beds: 2, baths: 1,
    guestsNote: 'Two single beds upstairs. Note: a steep timber staircase leads up to the bedroom.',
    rating: { value: 4.71, count: 56, source: 'Airbnb' },
    price: null,
    airbnb: 'https://www.airbnb.co.in/rooms/976691178738637920',
    photos: ['wbSide', 'wbFront', 'wbBed', 'wbBar', 'wbLight', 'wbView', 'poolNight'],
    cardPhoto: 'wbFront',
    heroMobile: 'wbFront',
    highlights: [
      ['duplex', 'Two floors of timber', 'Bathroom and wash area below, the bedroom and a large balcony up a steep antique stair.'],
      ['droplet', 'A stream out front', 'A wild stream runs past the hut, with deep jungle beyond it.'],
      ['parking', 'Park at the door', 'Your car or bike stays right next to the cottage.'],
    ],
    body: [
      'Traditional design, antique and natural materials: rustic, but comfortable. Downstairs is the bathroom and wash area; a steep antique stair climbs to the bedroom, which opens onto a large balcony with a small bar table and stools.',
      'The roof is wrapped in nearby trees and climbers, so expect birdsong by day and the occasional civet taking a stroll at night.',
    ],
    sleeping: 'Two single beds in the upstairs bedroom',
    amenities: [
      ['door', 'Upstairs bedroom with a lock'],
      ['bath', 'Dedicated bathroom and wash area'],
      ['leaf', 'Large balcony with bar table and stools'],
      ['droplet', 'Shared outdoor pool, open all year at set hours'],
      ['tv', 'TV with cable / satellite channels'],
      ['laptop', 'Wi-Fi'],
      ['washer', 'Washing machine (paid)'],
      ['parking', 'Free parking next to the hut'],
    ],
  },
  {
    slug: 'peaking-jungle',
    name: 'Peaking Jungle',
    full: 'Peaking Jungle Treehouse',
    kind: 'Treehouse cabin',
    scene: 'cabin',
    tagline: 'A treehouse cabin with verandahs on every side.',
    intro: 'A timber treehouse cabin raised among the trees, close to Sulthan Bathery town yet surrounded by thick jungle.',
    guests: 4, bedrooms: 1, beds: 2, baths: 1,
    guestsNote: null,
    rating: { value: 4.77, count: 95, source: 'Airbnb' },
    price: null,
    airbnb: 'https://www.airbnb.co.in/rooms/733895245199121860',
    photos: ['pjDusk', 'pjNight', 'pjRoom', 'pjBeds', 'pjBench', 'pjDeck', 'pjLamps', 'poolDusk'],
    cardPhoto: 'pjDusk',
    highlights: [
      ['tower', 'Up in the trees', 'A raised timber cabin, its verandahs looking straight into the forest.'],
      ['users', 'Room for four', 'One large bedroom with two king beds and an attached bathroom.'],
      ['campfire', 'Fire pit & BBQ', 'Campfire and grill nights, arranged by the caretaker.'],
    ],
    body: [
      'Reconnect with the wild in a cosy cabin nestled in deep jungle, but not far from the township. Enjoy campfires and BBQ grills, and look out for elephants, deer and wild squirrels.',
      'The room is wrapped in timber-and-glass verandahs, so the greenery is with you even when you are inside.',
    ],
    sleeping: 'One bedroom with two king beds',
    amenities: [
      ['bed', 'Two king beds'],
      ['bath', 'Attached bathroom'],
      ['snow', 'Air conditioning'],
      ['droplet', 'Shared outdoor pool, open all year at set hours'],
      ['campfire', 'Fire pit and BBQ area (charged separately)'],
      ['tv', 'TV with cable / satellite channels'],
      ['laptop', 'Wi-Fi'],
      ['washer', 'Washing machine'],
      ['parking', 'Free parking on the premises'],
    ],
  },
  {
    slug: 'woods-away',
    name: 'Woods Away',
    full: 'Woods Away Private Villa',
    kind: 'Private villa',
    scene: 'villa',
    tagline: 'Two bedrooms, two living rooms, balconies in the trees.',
    intro: 'A private villa floor at the entrance of our 4-acre property, for families and groups who want space, quiet and the forest close by.',
    guests: 6, bedrooms: 2, beds: 4, baths: 2,
    guestsNote: null,
    rating: { value: 4.65, count: 92, source: 'Airbnb' },
    price: null,
    airbnb: 'https://www.airbnb.co.in/rooms/35221204',
    photos: ['waNight', 'waDusk', 'waLiving', 'waLounge', 'waBed1', 'waBed2', 'waKitchen', 'waBalcony', 'pond'],
    cardPhoto: 'waDusk',
    heroMobile: 'waDusk',
    highlights: [
      ['door', 'A whole floor to yourselves', 'Two bedrooms, two living areas and your own balconies.'],
      ['users', 'Sleeps six', 'Each bedroom has a king bed and a sofa bed.'],
      ['leaf', 'A pond nearby', 'A quiet, naturally kept pond to sit beside with a drink.'],
    ],
    body: [
      'Two spacious bedrooms, two large living areas with their own balconies, a step-in corridor and two well-built bathrooms. Woods Away sits right at the entrance of our 4-acre property, which runs back into deep jungle.',
      'We can arrange a BBQ, a campfire, fishing or self-cooking at a separate cost, and the caretakers can order food in from the best kitchens nearby.',
    ],
    sleeping: 'Bedroom 1: one king bed and a sofa bed. Bedroom 2: one king bed and a sofa bed',
    amenities: [
      ['bed', 'Two bedrooms, each with a king bed and a sofa bed'],
      ['bath', 'Two bathrooms'],
      ['kitchen', 'Kitchenette'],
      ['leaf', 'Private balconies and a valley view'],
      ['droplet', 'Shared outdoor pool, open all year at set hours'],
      ['laptop', 'Wi-Fi and a dedicated workspace'],
      ['tv', 'TV with cable / satellite channels'],
      ['washer', 'Washing machine'],
      ['parking', 'Free parking on the premises'],
    ],
  },
];

// Applies to every stay (from the existing site's property notes).
export const PROPERTY_AMENITIES = [
  ['caretaker', 'Caretaker on site 24 hours'],
  ['droplet', 'Shared outdoor pool, open all year at set hours'],
  ['parking', 'Free parking (spot may change with the weather)'],
  ['food', 'Breakfast, meals, snacks and BBQ to order (see the menu)'],
  ['compass', 'Sightseeing with our caretaker (at a fee)'],
];

// Food, pet stays, driver stays, kitchen, BBQ, grill and campfire are charged
// separately (from the Airbnb listings' "other things to note").
export const EXTRAS_NOTE = 'Food, pet stays, driver stays, kitchen use, BBQ, grill and campfire are charged separately from the room tariff.';

export const HOUSE_RULES = [
  ['clock', 'Check-in', 'checkIn'],
  ['clock', 'Check-out', 'checkOut'],
  ['moon', 'After dark, stay within the cottage boundary. Wildlife is active at night and equally dangerous.'],
  ['trail', 'Forest walks only with our caretaker or a guide.'],
  ['leaf', 'Keep food sealed and indoors. Never feed wild animals.'],
  ['shield', 'Expect forest insects such as bees. There are no mosquitoes, but do bring repellent for walks.'],
  ['tbc', 'Smoking, pets, parties & quiet hours'],
];

// ── EXPERIENCES ──────────────────────────────────────────────────────────────
export const EXPERIENCES = [
  { title: 'Watching from the tower', icon: 'binoculars', photo: 'tower',
    text: 'Elephants, deer and gaur move through the reserve next door. Climb the lookout at dawn or dusk and wait quietly.' },
  { title: 'Forest walks', icon: 'trail', photo: 'track',
    text: 'Walk the farm’s tracks with the caretaker. Guests often find pugmarks on the path along the forest edge.' },
  { title: 'A swim under the trees', icon: 'droplet', photo: 'poolDusk',
    text: 'A shared outdoor pool, open all year at set hours, shaded by the farm’s big trees.' },
  { title: 'Birds & small things', icon: 'camera', photo: 'caterpillar',
    text: 'The forest edge is busy with birdsong from first light, and the slow walker finds caterpillars, flowers and fruit.' },
  { title: 'Campfire & BBQ nights', icon: 'campfire', photo: 'campfire',
    text: 'A fire, a grill and a forest full of night sounds. Arranged by the caretaker, charged separately.' },
  { title: 'Local food, to order', icon: 'food', photo: 'pjDeck',
    text: 'Dosa and vada at breakfast, biryani and Kerala parotta at night. Order 1.5 hours ahead.', href: '#food' },
  { title: 'The pond & the ducks', icon: 'leaf', photo: 'ducks',
    text: 'A quiet lily pond near Woods Away, and the farm’s ducks doing their rounds.' },
  { title: 'Day trips with our caretaker', icon: 'compass', photo: 'map',
    text: 'Caves, peaks, lakes and waterfalls. Our caretaker can take you around, at a fee.', href: '#wayanad' },
];

// ── MENU ─────────────────────────────────────────────────────────────────────
// Copied from Forestree's printed menu (photo in the Woods Away Airbnb listing).
// Prices in ₹. Update here when the menu changes.
export const MENU = {
  note: 'There’s nothing called fast food. Tastefulness takes time! Please place orders 1.5 hours in advance. We source food from an external kitchen. Ask the caretaker about any specific food options.',
  sections: [
    { name: 'Breakfast', time: '8:30 – 10:30 am', items: [['Dosa', '100'], ['Poori', '100'], ['Vada', '50'], ['Tea or coffee', '25']] },
    { name: 'Lunch & dinner', time: '1 – 2 pm · 7:30 – 9 pm', items: [['Biryani, veg / non-veg', '190 / 270'], ['Curry, veg / non-veg', '160 / 250'], ['Non-veg kebab or fry', '250'], ['Kerala parotta or chapati', '25']] },
    { name: 'Little bites', time: '10:30 am – 6:30 pm', items: [['Banana fry, veg samosa', '110'], ['Non-veg cutlet or puff', '150'], ['Tea or coffee', '25']] },
    { name: 'BBQ', time: '7:30 – 9 pm', items: [['A full chicken in 8 pieces', '680']] },
  ],
};

// ── WILDLIFE ─────────────────────────────────────────────────────────────────
export const ANIMALS = [
  { key: 'elephant', name: 'Elephant', note: 'Herds roam the reserve. You often hear them before you see them.' },
  { key: 'tiger', name: 'Tiger', note: 'Guests call this an active tiger zone. Pugmarks are the usual sign.' },
  { key: 'leopard', name: 'Leopard', note: 'Shy, nocturnal and rarely seen. Mostly a rumour in the dark.' },
  { key: 'deer', name: 'Deer', note: 'Spotted deer and sambar graze the forest edges.' },
  { key: 'bear', name: 'Bear', note: 'Sloth bears forage at night. Another reason to stay in after dark.' },
  { key: 'bison', name: 'Bison', note: 'The gaur, the forest’s heavyweight, is huge and best admired from far away.' },
  { key: 'monkey', name: 'Monkeys', note: 'Bold, curious, brilliant at stealing snacks. Keep doors closed.' },
  { key: 'boar', name: 'Wild boar', note: 'Night-time diggers. You will find their furrows in the morning.' },
  { key: 'reptile', name: 'Reptiles', note: 'Lizards, and occasionally snakes. Watch your step on trails.' },
];

export const SAFETY = [
  ['moon', 'Stay in after dark', 'Please don’t roam beyond the cottage boundary late at night. The animals are exotic, and equally dangerous.'],
  ['trail', 'Walk with a guide', 'Explore trails with our caretaker or a guide, never alone and never after dusk.'],
  ['binoculars', 'Keep your distance', 'Never approach, follow or corner an animal, especially elephants and gaur. Use zoom, not footsteps.'],
  ['leaf', 'Seal your food', 'Keep food indoors and waste in closed bins. Never feed monkeys or any wildlife.'],
  ['jeep', 'Drive slow, yield always', 'On forest roads, animals have right of way. Never stop or honk near elephants.'],
  ['phone', 'Help is a call away', 'A caretaker is on site 24 hours. Save +91 94499 49772 before you arrive.'],
];

// ── A DAY AT FORESTREE ───────────────────────────────────────────────────────
export const DAY = [
  { time: '05:45', label: 'Misty dawn', photo: 'forest', bg: '#D9DED6', fg: '#1F2E25', accent: '#4A5A39', sun: 0.04,
    text: 'Mist lifts off the canopy. The forest is already awake: the first calls, the drip of dew, something moving just out of sight.' },
  { time: '08:00', label: 'Birdsong & chai', photo: 'wbLight', bg: '#F3EFE6', fg: '#1F2E25', accent: '#8F5419', sun: 0.28,
    text: 'Tea on the portico while the birds hold their morning meeting. No schedule. Just the light coming down through the trees.' },
  { time: '13:00', label: 'Into the green', photo: 'track', bg: '#4F5D3F', fg: '#F3EFE6', accent: '#F7D9AE', sun: 0.52,
    text: 'Walk the forest farm with a guide, or drive out to Edakkal, Muthanga or a waterfall. The jungle hums in the heat.' },
  { time: '18:15', label: 'Golden hour, up the tower', photo: 'tower', bg: '#5E4433', fg: '#F3EFE6', accent: '#F7C68A', sun: 0.8,
    text: 'Climb the watch & dine tower as the light turns amber. This is the hour animals come to the forest edge, so keep watching.' },
  { time: '21:00', label: 'Campfire night', photo: 'campfire', bg: '#111914', fg: '#F3EFE6', accent: '#E39A4B', sun: 1,
    text: 'Flames, a grill, and a forest full of night sounds. Somewhere out there, something is listening back.' },
];

// ── NEARBY ATTRACTIONS ───────────────────────────────────────────────────────
// km = APPROXIMATE road distance from Forestree. Please verify on Google Maps.
// x/y = position on the illustrated map (600×500 viewBox), projected from lat/lng.
export const PLACES = [
  { name: 'Jain Temple', sub: 'Sulthan Bathery', km: 3, x: 404, y: 262,
    text: 'A 13th-century granite temple in the heart of town, quiet and beautifully carved.' },
  { name: 'Edakkal Caves', sub: 'Ambukuthi Mala', km: 14, x: 366, y: 300,
    text: 'Neolithic rock engravings inside a cleft high on the hill. A steep, rewarding climb.' },
  { name: 'Muthanga Wildlife Sanctuary', sub: 'Wayanad Wildlife Sanctuary', km: 18, x: 526, y: 250,
    text: 'Elephant country on the Kerala–Karnataka border. Jeep safaris at set hours.' },
  { name: 'Kuruva Island', sub: 'Kabini river', km: 42, x: 224, y: 102,
    text: 'Forested river islets on the Kabini, reached by bamboo raft.' },
  { name: 'Soochipara Falls', sub: 'Meppadi', km: 40, x: 296, y: 405,
    text: 'A three-tiered waterfall at the end of a forest walk.' },
  { name: 'Chembra Peak', sub: 'Meppadi', km: 42, x: 221, y: 407,
    text: 'Wayanad’s highest peak, with its famous heart-shaped lake on the trail.' },
  { name: 'Pookode Lake', sub: 'Vythiri', km: 38, x: 155, y: 378,
    text: 'A natural freshwater lake ringed by evergreen forest. Pedal boats and quiet paths.' },
  { name: 'Banasura Sagar Dam', sub: 'Padinjarathara', km: 45, x: 81, y: 248,
    text: 'A vast earth dam whose reservoir is scattered with small islands.' },
];

// ── HOW TO REACH ─────────────────────────────────────────────────────────────
export const ROUTES = [
  { icon: 'plane', from: 'Kozhikode (Calicut) Airport', dist: '≈ 100 km', time: '≈ 3 hrs',
    text: 'The closest airport. Drive up the scenic Thamarassery ghat road (9 hairpin bends) via Kalpetta.' },
  { icon: 'plane', from: 'Kannur International Airport', dist: '≈ 120 km', time: '≈ 3.5 hrs', tbc: true,
    text: 'Via Mananthavady. A good option for flights from the Gulf and the north.' },
  { icon: 'car', from: 'Bengaluru', dist: '≈ 250 km', time: '≈ 5.5–6 hrs',
    text: 'Via Mysuru, Gundlupet and the Bandipur–Muthanga forest stretch on NH 766.' },
  { icon: 'car', from: 'Mysuru', dist: '≈ 115 km', time: '≈ 2.5–3 hrs',
    text: 'South via Nanjangud and Gundlupet, then through Bandipur and Muthanga forests.' },
  { icon: 'train', from: 'By rail', dist: 'Kozhikode / Mysuru', time: 'then by road',
    text: 'Nearest railheads are Kozhikode (≈ 100 km) and Mysuru (≈ 115 km). We can help arrange a cab.' },
];

// ── REVIEWS ──────────────────────────────────────────────────────────────────
// REAL guest reviews only, word for word. Add more from Google/Airbnb here.
// Airbnb reviews copied from each listing's review page (Nov 2026).
export const REVIEWS = [
  { name: 'Siddharth', stars: 5, source: 'Airbnb', stay: 'Peaking Jungle', date: 'January 2026',
    text: 'The stay was absolutely amazing, tucked away in the heart of the forest. Our cottage opened right into the woods, making the experience incredibly serene. Easily one of our best stays compared to any other Airbnb. The forest walk just behind the property was crazy, we even spotted a pugmark.' },
  { name: 'Michel', stars: 5, source: 'Google', text: 'Kudos to the owner for creating a jungle getaway experience.' },
  { name: 'Thea', stars: 5, source: 'Airbnb', stay: 'Peaking Jungle', date: 'December 2025',
    text: 'A lovely place to stay. Delicious breakfast and swimming under jackfruit trees was really special. All staff were kind and welcoming.' },
  { name: 'Bala', stars: 5, source: 'Airbnb', stay: 'Woods Away', date: 'June 2026',
    text: 'We stayed here with our family and had a great experience. The home was well maintained, peaceful, and had everything we needed. Check in was smooth, and the host was very welcoming. Our kids also enjoyed the stay. Highly recommended for families.' },
  { name: 'Ranjeeth', stars: 5, source: 'Airbnb', stay: 'The Wildebeest', date: 'October 2026',
    text: 'This is a great stay surrounded with greenery and the place is also close to city but doesn\'t seem so as the forest is close by very calm well maintained I\'m visiting with entire family again' },
  { name: 'Joshi', stars: 4, source: 'Google', text: 'Located in an active tiger zone even though it is close to the main town.' },
  { name: 'Deepak', stars: 5, source: 'Airbnb', stay: 'Peaking Jungle', date: 'June 2026',
    text: 'Best place to stay if you want to experience the real jungle stay experience. Host was so helpful . Breakfast was topnotch.' },
  { name: 'Rohit', stars: 5, source: 'Airbnb', stay: 'The Wildebeest', date: 'September 2026',
    text: 'The stay was great! Caretaker was super sweet and responsive to our requests. The room was a bit small but very cozy. All in all -great experience !!!' },
  { name: 'Salman', stars: 5, source: 'Google', text: 'Nice place to spend time with excellent food, good service' },
  { name: 'Sumant', stars: 5, source: 'Airbnb', stay: 'Peaking Jungle', date: 'December 2025',
    text: 'Fantastic place. The kids loved it. Nice on-site support.' },
];

// ── FAQ ──────────────────────────────────────────────────────────────────────
// a: string (HTML allowed). Use {{TBC: …}} to render a placeholder chip.
export const FAQ = [
  { q: 'What are the check-in and check-out times?',
    a: 'Check-in is after 1:00 pm and check-out before 11:00 am. Our caretaker is on site 24 hours to let you in. Just tell us your arrival time on WhatsApp.' },
  { q: 'What is the cancellation policy?',
    a: 'Airbnb bookings follow the policy shown on each listing. For direct bookings, please ask us about cancellation when you enquire. {{TBC: direct-booking cancellation policy}}' },
  { q: 'Is food available?',
    a: 'Yes. Breakfast, lunch, dinner, snacks and a BBQ chicken can be ordered from our menu (see <a href="#food">the menu</a>); please order 1.5 hours ahead, as the food comes from an outside kitchen. Jaguar Paw also has a small kitchen for self-catering, and Woods Away a kitchenette. Food, kitchen use, BBQ and campfire are charged separately.' },
  { q: 'Is it suitable for children?',
    a: '{{TBC: policy on children}} This is a wild forest. Children must be supervised by an adult at all times, especially outdoors and after dusk.' },
  { q: 'Are pets allowed?',
    a: 'Pets can stay for an extra charge. Please tell us when you book, and remember that wild animals roam the area.' },
  { q: 'Is there mobile network and Wi-Fi?',
    a: 'Our stays have Wi-Fi, but connections in the forest can drop, so bring mobile data as a backup. Coverage by operator: {{TBC: which networks work best}}. Most guests enjoy the chance to switch off.' },
  { q: 'Is there a swimming pool?',
    a: 'Yes, a shared outdoor pool, open all year at set hours. The caretaker will tell you the timings.' },
  { q: 'Is it safe with wild animals around?',
    a: 'Yes, as long as you respect the forest. Stay within the cottage boundary after dark, walk trails only with a guide, keep food sealed and never approach animals. Our caretaker is on site 24 hours.' },
  { q: 'Are there mosquitoes?',
    a: 'There are no mosquitoes, but do expect other insects such as bees. It’s a forest!' },
  { q: 'Can we park at the property?',
    a: 'Yes, free parking on the premises. The parking spot may change with the weather. You drive in along our own 200-metre private road.' },
  { q: 'Do you accept long stays?',
    a: 'Yes. Stays of 28 days or more are welcome. Message us for long-stay rates.' },
];
