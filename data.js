/* ═══════════════════════════════════════════
   data.js — Places, Tips & Static Data
═══════════════════════════════════════════ */

const PLACES = [
  {
    id: 'kedarnath', icon: '🕉️', name: 'Kedarnath',
    region: 'Rudraprayag • 3,583m',
    desc: 'One of the 12 sacred Jyotirlingas and holiest Shiva shrine, nestled against the Mandakini river and eternally snow-clad Himalayan peaks.',
    hotelRange: '₹800–₹5,000', foodRange: '₹200–₹600',
    hotelCost: 1800, foodCost: 400, entry: 300,
    trek: '16km trek or helicopter', altitude: 3583,
    tags: ['Char Dham', 'Spiritual', 'Trek'],
    season: 'May–Jun, Sep–Oct',
    tip: 'Register on the Devasthanam Board portal. Book helicopter months in advance.'
  },
  {
    id: 'tungnath', icon: '⛰️', name: 'Tungnath',
    region: 'Rudraprayag • 3,680m',
    desc: "World's highest Shiva temple. Enchanting rhododendron forests lead up to Chandrashila summit with 360° Himalayan views.",
    hotelRange: '₹600–₹3,000', foodRange: '₹150–₹500',
    hotelCost: 1200, foodCost: 300, entry: 0,
    trek: '4km from Chopta', altitude: 3680,
    tags: ['Spiritual', 'Trek', 'Nature'],
    season: 'May–Jun, Sep–Nov',
    tip: 'Combine with Chandrashila summit (4km more). Sunrise views are magical.'
  },
  {
    id: 'badrinath', icon: '🙏', name: 'Badrinath',
    region: 'Chamoli • 3,133m',
    desc: 'Sacred Vishnu shrine, one of the Char Dhams. Flanked by Nar-Narayan peaks with the turquoise Alaknanda flowing below.',
    hotelRange: '₹800–₹6,000', foodRange: '₹250–₹700',
    hotelCost: 2000, foodCost: 450, entry: 0,
    trek: 'Drive accessible', altitude: 3133,
    tags: ['Char Dham', 'Spiritual'],
    season: 'May–Jun, Sep–Oct',
    tip: 'Visit Mana Village — last Indian village before Tibet. 3km from Badrinath.'
  },
  {
    id: 'gangotri', icon: '🌊', name: 'Gangotri',
    region: 'Uttarkashi • 3,100m',
    desc: 'Origin of the sacred Ganga river. The Gangotri Glacier trek to Gomukh is legendary among pilgrims and Himalayan adventurers.',
    hotelRange: '₹600–₹4,000', foodRange: '₹200–₹500',
    hotelCost: 1500, foodCost: 350, entry: 0,
    trek: 'Gomukh 18km', altitude: 3100,
    tags: ['Char Dham', 'Spiritual', 'Glacier'],
    season: 'May–Jun, Sep–Oct',
    tip: 'Gomukh glacier trek requires permits. Stay in Gangotri overnight for peaceful early morning temple visit.'
  },
  {
    id: 'yamunotri', icon: '💧', name: 'Yamunotri',
    region: 'Uttarkashi • 3,293m',
    desc: 'Source of the holy Yamuna river and the first stop on the Char Dham Yatra. Natural hot springs at Janki Chatti.',
    hotelRange: '₹500–₹3,500', foodRange: '₹150–₹500',
    hotelCost: 1300, foodCost: 300, entry: 50,
    trek: '6km from Janki Chatti', altitude: 3293,
    tags: ['Char Dham', 'Spiritual', 'Hot Springs'],
    season: 'May–Jun, Sep–Oct',
    tip: 'Cook rice in the natural hot spring kund — a unique local tradition. Start early from Janki Chatti.'
  },
  {
    id: 'auli', icon: '🎿', name: 'Auli',
    region: 'Chamoli • 2,519m',
    desc: "India's premier ski resort with jaw-dropping panoramas of Nanda Devi. Beautiful Bugyal meadows and Asia's longest cable car.",
    hotelRange: '₹2,000–₹12,000', foodRange: '₹400–₹1,200',
    hotelCost: 4500, foodCost: 700, entry: 500,
    trek: 'Cable car or road', altitude: 2519,
    tags: ['Adventure', 'Ski', 'Scenic'],
    season: 'Jan–Mar (ski), May–Jun (meadows)',
    tip: "GMVN runs the gondola — Asia's longest at 4km. Book skiing equipment in advance during peak season."
  },
  {
    id: 'chopta', icon: '🌿', name: 'Chopta',
    region: 'Rudraprayag • 2,680m',
    desc: "Mini Switzerland of India. Pristine forests of oak, rhododendron and deodar. Base camp for Tungnath-Chandrashila trek.",
    hotelRange: '₹700–₹3,000', foodRange: '₹200–₹500',
    hotelCost: 1400, foodCost: 300, entry: 0,
    trek: 'Trek base camp', altitude: 2680,
    tags: ['Nature', 'Trek', 'Camping'],
    season: 'April–June, Sep–Nov',
    tip: 'Camping in Chopta is magical. Bring warm clothes — nights drop to 5°C even in summer.'
  },
  {
    id: 'rishikesh', icon: '🧘', name: 'Rishikesh',
    region: 'Dehradun • 356m',
    desc: "World yoga capital and adventure hub. White-water rafting, bungee jumping, ashrams and suspension bridges on the sacred Ganga ghats.",
    hotelRange: '₹800–₹10,000', foodRange: '₹300–₹1,000',
    hotelCost: 2500, foodCost: 550, entry: 200,
    trek: 'Flat / city', altitude: 356,
    tags: ['Adventure', 'Yoga', 'Spiritual'],
    season: 'Sep–May (year round)',
    tip: 'Do river rafting in Sep–Nov (best rapids). Ganga Aarti at Triveni Ghat is at sunset daily.'
  },
  {
    id: 'haridwar', icon: '🪔', name: 'Haridwar',
    region: 'Haridwar • 314m',
    desc: 'Gateway to the Char Dhams. The magnificent Ganga Aarti at Har ki Pauri is an unforgettable spiritual spectacle every evening.',
    hotelRange: '₹700–₹8,000', foodRange: '₹200–₹800',
    hotelCost: 2000, foodCost: 400, entry: 0,
    trek: 'Flat / city', altitude: 314,
    tags: ['Spiritual', 'Ghat', 'Gateway'],
    season: 'Year round (Kumbh Mela every 12 years)',
    tip: 'Visit Chandi Devi temple via ropeway. Evening Ganga Aarti at 6:30 PM is a must-see.'
  },
  {
    id: 'mussoorie', icon: '🏔️', name: 'Mussoorie',
    region: 'Dehradun • 2,005m',
    desc: "Queen of Hill Stations. Vibrant Mall Road, Kempty Falls and panoramic Himalayan sunrise views. Perfect for families.",
    hotelRange: '₹1,500–₹15,000', foodRange: '₹400–₹1,500',
    hotelCost: 4000, foodCost: 700, entry: 150,
    trek: 'Light walks', altitude: 2005,
    tags: ['Hill Station', 'Family', 'Colonial'],
    season: 'March–June, Sep–Nov',
    tip: "Avoid peak summer (May–Jun) if crowds bother you. Landour — Mussoorie's quieter sibling — is charming."
  },
  {
    id: 'nainital', icon: '🌊', name: 'Nainital',
    region: 'Kumaon • 2,084m',
    desc: 'Emerald lake nestled in forested Kumaon hills. Boating on Naini Lake, the Himalayan Zoo and scenic ropeway are highlights.',
    hotelRange: '₹1,200–₹12,000', foodRange: '₹350–₹1,200',
    hotelCost: 3500, foodCost: 650, entry: 200,
    trek: 'Light walks', altitude: 2084,
    tags: ['Lake', 'Family', 'Hill Station'],
    season: 'March–June, Oct–Nov',
    tip: 'Naini Lake is most beautiful at sunrise. Avoid weekends in May — book hotels well ahead.'
  },
  {
    id: 'jim_corbett', icon: '🐯', name: 'Jim Corbett NP',
    region: 'Nainital • 1,300m',
    desc: "India's oldest national park. Home to the Bengal Tiger, leopards, elephants, ghariyals and over 650 bird species.",
    hotelRange: '₹3,000–₹25,000', foodRange: '₹600–₹1,500',
    hotelCost: 7000, foodCost: 900, entry: 2000,
    trek: 'Safari required', altitude: 1300,
    tags: ['Wildlife', 'Safari', 'Nature'],
    season: 'Nov–June (closed Jul–Oct)',
    tip: 'Book Dhikala zone safari 45 days ahead on the official portal. Morning safaris have best tiger sightings.'
  },
  {
    id: 'valley_flowers', icon: '🌸', name: 'Valley of Flowers',
    region: 'Chamoli • 3,658m',
    desc: 'UNESCO World Heritage Site and Nanda Devi Biosphere. A magical carpet of 300+ alpine wildflower species in full bloom.',
    hotelRange: '₹600–₹3,000', foodRange: '₹200–₹500',
    hotelCost: 1200, foodCost: 300, entry: 150,
    trek: '4km from Ghangaria', altitude: 3658,
    tags: ['UNESCO', 'Trek', 'Nature', 'Flowers'],
    season: 'July–October ONLY',
    tip: 'Stay in Ghangaria (base camp). Peak bloom is mid-July to mid-August. Permits mandatory at forest office.'
  },
  {
    id: 'hemkund', icon: '⭐', name: 'Hemkund Sahib',
    region: 'Chamoli • 4,329m',
    desc: "One of the world's highest Gurudwaras, surrounded by seven Himalayan peaks beside a stunning glacial lake.",
    hotelRange: '₹500–₹2,000', foodRange: '₹100–₹300',
    hotelCost: 800, foodCost: 200, entry: 0,
    trek: '6km from Ghangaria', altitude: 4329,
    tags: ['Spiritual', 'Trek', 'Sikh Pilgrimage'],
    season: 'June–October',
    tip: 'Langar (free community food) is served at the Gurudwara. Acclimatize at Ghangaria before ascending.'
  },
  {
    id: 'lansdowne', icon: '🌲', name: 'Lansdowne',
    region: 'Pauri Garhwal • 1,706m',
    desc: 'A quiet British-era cantonment hill station surrounded by dense oak and pine forests. Peaceful and off the beaten path.',
    hotelRange: '₹800–₹6,000', foodRange: '₹250–₹800',
    hotelCost: 2200, foodCost: 450, entry: 0,
    trek: 'Light walks', altitude: 1706,
    tags: ['Hill Station', 'Peaceful', 'Colonial'],
    season: 'March–June, Oct–Nov',
    tip: 'Visit Bhulla Lake and the Garhwali Regimental War Memorial. No crowds — perfect for couples.'
  },
  {
    id: 'munsiyari', icon: '❄️', name: 'Munsiyari',
    region: 'Pithoragarh • 2,200m',
    desc: "Gateway to Nanda Devi East. Magnificent panoramic views of the Panchachuli peaks. Base for challenging Milam and Ralam glacier treks.",
    hotelRange: '₹700–₹5,000', foodRange: '₹200–₹700',
    hotelCost: 2000, foodCost: 400, entry: 0,
    trek: 'Multiple glacier treks', altitude: 2200,
    tags: ['Scenic', 'Trek', 'Remote'],
    season: 'April–June, Sep–Nov',
    tip: "Hire a local guide for glacier treks — they're excellent and affordable. Milam trek takes 5 days."
  }
];

const STATIC_TIPS = [
  { icon: '📅', title: 'Best Season', text: 'May–June and September–October are ideal. Monsoon (July–August) causes landslides on mountain roads. High-altitude spots like Kedarnath and Valley of Flowers close in winter (Nov–April).' },
  { icon: '🏥', title: 'Altitude Safety', text: 'For places above 3,000m, ascend slowly. Symptoms of altitude sickness include headache, nausea and breathlessness. Carry Diamox (consult doctor) and descend immediately if symptoms worsen.' },
  { icon: '💳', title: 'Cash is King', text: 'ATMs are rare in remote areas like Kedarnath, Gangotri, and Munsiyari. Carry sufficient cash (₹5,000–₹10,000 extra). Some hotels accept UPI but connectivity is unreliable.' },
  { icon: '🚗', title: 'Road Conditions', text: 'Mountain roads are narrow and often blocked by landslides. Always check road conditions before travel. Hire experienced local drivers who know the terrain. Avoid night driving on mountain roads.' },
  { icon: '📱', title: 'Connectivity', text: 'BSNL and Jio have the best coverage in remote Uttarakhand. Airtel and Vi have limited reach in high-altitude areas. Download offline maps (Google Maps or Maps.me) before leaving cellular range.' },
  { icon: '🎒', title: 'Essential Packing', text: 'Layered warm clothing is crucial — temperatures drop sharply at night even in summer. Pack a first aid kit, sunscreen (SPF 50+), sunglasses, lip balm, and water purification tablets for treks.' },
  { icon: '📋', title: 'Required Permits', text: 'Char Dham Yatra registration is mandatory (online at uttarakhandtourism.gov.in). Valley of Flowers and national parks require forest department entry permits. Gomukh trek needs special permits.' },
  { icon: '🙏', title: 'Temple Etiquette', text: "Remove footwear before entering temples. Dress modestly — avoid shorts/sleeveless. Photography is restricted inside most sanctum sanctorums. Don't disturb worshippers during aarti." }
];

// Cost matrices
const HOTEL_COSTS = { budget: 700, mid: 2200, luxury: 7000, camp: 500 };
const FOOD_COSTS = { local: 300, mid: 600, restaurant: 1200 };
const TRAVEL_BASE = { delhi: 4500, dehradun: 1800, haridwar: 2200, kathgodam: 3000 };
const TRAVEL_MULT = { bus: 0.45, car: 1.0, bike: 0.65, helicopter: 6.0 };
const CHART_COLORS = ['#E8732A', '#C9952B', '#4A7A28', '#2D7D9A', '#8B4A8A'];
