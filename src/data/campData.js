/**
 * Thamsar Base Camp — Single-source content & configuration file.
 *
 * HOW TO REPLACE PLACEHOLDER IMAGES:
 * 1. Place your real photos inside `public/images/` (e.g. `public/images/hero-camp.jpg`).
 * 2. Set the `src` field on any `image` object below to `"/images/hero-camp.jpg"`.
 *    When `src` is `null`, the site renders a clearly labelled mountain placeholder.
 */

export const siteConfig = {
  brandName: "Thamsar Base Camp",
  tagline: "Rajgundha Valley • Dhauladhar Range",
  locationShort: "Rajgundha Valley, Himachal Pradesh",
  address: "Rajgundha, Himachal Pradesh 175013",
  coordinates: {
    lat: 32.0959,
    lng: 76.7627,
  },
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  instagramUrl: "https://www.instagram.com/thamsarbasecamp_rajgundha",
  instagramHandle: "@thamsarbasecamp_rajgundha",
  priceLabel: "Price on request",
  seasonClosedLabel: "Season closed, enquire for next season",
};

export const homeContent = {
  hero: {
    eyebrow: "Rajgundha Valley • Himachal Pradesh",
    title: "Camp under the Dhauladhar",
    subtitle:
      "A quiet mountain base camp beside pine forests and the Uhl River, hosting alpine tent stays and guided treks from day ridges to high Himalayan passes.",
    primaryCta: { label: "Explore Treks", to: "/treks" },
    secondaryCta: { label: "Enquire Now", to: "/contact" },
    image: {
      src: "/images/hero.webp",
      alt: "Alpine tents pitched at Thamsar Base Camp beneath the snow-dusted Dhauladhar ridges in Rajgundha Valley",
      placeholderId: "HERO_CAMP_IMAGE",
      placeholderLabel: "Missing: public/images/hero.webp (3:4 portrait or landscape)",
      aspect: "portrait",
    },
  },
  intro: {
    heading: "A base camp built for the mountains",
    body: [
      "Tucked into Rajgundha Valley at the edge of the Dhauladhar range, Thamsar Base Camp is a starting point for walkers, trekkers, and anyone looking to slow down in the hills.",
      "Stay in sturdy alpine tents with home-cooked meals from our camp kitchen, or head out with our local mountain team on trails ranging from a single-day ridge climb to the 4,700 m Thamsar Pass.",
    ],
    image: {
      src: "/images/camp.webp",
      alt: "Campsite meadow and alpine tents surrounded by pine and deodar forest at Thamsar Base Camp",
      placeholderId: "INTRO_VALLEY_IMAGE",
      placeholderLabel: "Missing: public/images/camp.webp",
      aspect: "landscape",
    },
  },
  highlights: [
    {
      title: "Alpine Tent Stays",
      description:
        "Weather-ready alpine tents pitched on flat meadow ground with views of the surrounding Dhauladhar ridges.",
      icon: "tent",
    },
    {
      title: "Camp Café & Kitchen",
      description:
        "Freshly prepared home-cooked meals, hot tea, and trail snacks served daily from 7 AM to 8 PM.",
      icon: "coffee",
    },
    {
      title: "Guided Local Treks",
      description:
        "Four routes from 1-day ridge hikes to multi-day high-altitude crossings over Thamsar Pass.",
      icon: "mountain",
    },
    {
      title: "Essential Comforts",
      description:
        "Clean washrooms and running water on site so you can rest well before and after the trail.",
      icon: "droplets",
    },
  ],
  gallery: [
    {
      src: "/images/hero.webp",
      alt: "Morning light over the Dhauladhar range above Thamsar Base Camp",
      placeholderId: "GALLERY_01",
      placeholderLabel: "Missing: public/images/hero.webp",
    },
    {
      src: "/images/camp.webp",
      alt: "Alpine tents set up on the Rajgundha meadow at Thamsar Base Camp",
      placeholderId: "GALLERY_02",
      placeholderLabel: "Missing: public/images/camp.webp",
    },
    {
      src: "/images/hanuman-garh.webp",
      alt: "Ridge trail climbing toward the Hanuman Garh hilltop shrine and fort site",
      placeholderId: "GALLERY_03",
      placeholderLabel: "Missing: public/images/hanuman-garh.webp",
    },
    {
      src: "/images/palachak.webp",
      alt: "Palachak riverside meadow along the Uhl River surrounded by deodar trees",
      placeholderId: "GALLERY_04",
      placeholderLabel: "Missing: public/images/palachak.webp",
    },
    {
      src: "/images/thamsar-pass.webp",
      alt: "High-altitude snowfields and glacial terrain leading to Thamsar Pass",
      placeholderId: "GALLERY_05",
      placeholderLabel: "Missing: public/images/thamsar-pass.webp",
    },
    {
      src: "/images/bada-bhangal.webp",
      alt: "Remote mountain valley trail over Thamsar Pass toward Bada Bhangal",
      placeholderId: "GALLERY_06",
      placeholderLabel: "Missing: public/images/bada-bhangal.webp",
    },
  ],
};

export const photoCredits = [
  {
    file: "hero.webp",
    subject: "Dhauladhar peak & ridges",
    photographer: "Ashray1999 (Wikimedia Commons)",
    licence: "CC BY-SA 4.0",
  },
  {
    file: "camp.webp",
    subject: "Camping at the foothills of the Himalayas",
    photographer: "T.prachi (Wikimedia Commons)",
    licence: "CC BY-SA 4.0",
  },
  {
    file: "hanuman-garh.webp",
    subject: "Mountains & valley from Bir-Billing ridge",
    photographer: "Okorok (Wikimedia Commons)",
    licence: "CC BY-SA 3.0",
  },
  {
    file: "palachak.webp",
    subject: "Uhl River at Barot",
    photographer: "Timothy Gonsalves (Wikimedia Commons)",
    licence: "CC BY-SA 4.0",
  },
  {
    file: "thamsar-pass.webp",
    subject: "Thamsar Pass snowfields & ridge",
    photographer: "Wikimate786 (Wikimedia Commons)",
    licence: "CC BY-SA 4.0",
  },
  {
    file: "bada-bhangal.webp",
    subject: "Chamba Valley (Bada Bhangal region)",
    photographer: "Voobie (Wikimedia Commons)",
    licence: "CC BY-SA 2.0",
  },
];

export const stayContent = {
  heading: "Stay at Thamsar Base Camp",
  subheading:
    "Simple, dependable mountain hospitality in Rajgundha Valley—pitched beneath pine slopes and open sky.",
  heroImage: {
    src: "/images/camp.webp",
    alt: "Alpine tents and camp grounds at Thamsar Base Camp in Rajgundha Valley",
    placeholderId: "STAY_HERO_IMAGE",
    placeholderLabel: "Missing: public/images/camp.webp",
  },
  kitchenHours: "7 AM – 8 PM",
  amenities: [
    {
      title: "Alpine Tents",
      description:
        "Sturdy, weather-resistant alpine tents suited for mountain nights, set up with sleeping gear for solo travellers, friends, and trekking groups.",
      image: {
        src: "/images/camp.webp",
        alt: "Weather-ready alpine tents pitched on flat meadow ground at camp",
        placeholderId: "STAY_TENTS_IMAGE",
        placeholderLabel: "Missing: public/images/camp.webp",
      },
    },
    {
      title: "Camp Café & Home-Cooked Meals",
      description:
        "Our kitchen serves warm, home-cooked meals, local Himachali staples, chai, and coffee. Kitchen hours are 7 AM – 8 PM daily.",
      image: {
        src: "/images/camp.webp",
        alt: "Thamsar Base Camp site where home-cooked meals and tea are served from 7 AM to 8 PM",
        placeholderId: "STAY_CAFE_IMAGE",
        placeholderLabel: "Missing: public/images/camp.webp",
      },
    },
    {
      title: "Washrooms & Running Water",
      description:
        "Dedicated washrooms with running water at the campsite so you can freshen up comfortably after long trail days.",
      image: {
        src: "/images/palachak.webp",
        alt: "Fresh mountain water stream along the Uhl River valley near the campsite",
        placeholderId: "STAY_FACILITIES_IMAGE",
        placeholderLabel: "Missing: public/images/palachak.webp",
      },
    },
  ],
  notes: [
    "Kitchen operates from 7 AM to 8 PM. Early trail breakfasts or packed lunches for early departures can be arranged with the camp team the evening before.",
    "Tariffs and group packages are shared on request—reach out on WhatsApp or call us with your dates and group size.",
  ],
};

export const treksData = [
  {
    slug: "hanuman-garh-trek",
    name: "Hanuman Garh Trek",
    difficulty: "Easy to Moderate",
    difficultyGroup: "Easy to Moderate",
    altitude: "approx. 3,200 m",
    duration: "1 day",
    season: "Snow possible in winter",
    seasonWindow: { allYear: true },
    summary:
      "Forest and ridge climb with a steep final stretch to a hilltop shrine/fort site, with wide views of the Dhauladhar and Rajgundha Valley.",
    overview:
      "Starting directly from camp, the Hanuman Garh trail climbs through quiet oak and pine forest before opening onto an exposed ridge. The final stretch is steep and rewarding, leading to the hilltop shrine and fort site at around 3,200 m with sweeping views across the Dhauladhar range and Rajgundha Valley below.",
    image: {
      src: "/images/hanuman-garh.webp",
      alt: "Ridge view from the Hanuman Garh hilltop shrine and fort site overlooking Rajgundha Valley",
      placeholderId: "TREK_HANUMAN_GARH",
      placeholderLabel: "Missing: public/images/hanuman-garh.webp",
    },
    dayWisePlan: [
      {
        day: "Day 1",
        title: "Rajgundha Camp to Hanuman Garh & Return",
        description:
          "Start early from base camp, climb steadily through forest and along the ridge, tackle the steep final ascent to the hilltop shrine/fort site, have lunch at the top, and return to camp by afternoon.",
      },
    ],
    thingsToCarry: [
      "Daypack (20–30 L)",
      "Sturdy trekking shoes with good grip",
      "Warm fleece or down layer (windy at the ridge; snow layers in winter)",
      "Rain shell / windcheater",
      "2 litres of water and trail snacks",
      "Sunscreen, sunglasses, and cap",
      "Trekking pole (helpful on the steep descent)",
    ],
    safetyNote:
      "The final section to the top is steep and can be slippery after rain or winter snowfall. Start early to allow plenty of daylight for the descent, and follow your guide's pace on snow or wet rock.",
  },
  {
    slug: "palachak-valley-trek",
    name: "Palachak Valley Trek",
    difficulty: "Easy to Moderate",
    difficultyGroup: "Easy to Moderate",
    altitude: "approx. 2,900 m",
    duration: "6–8 km one way, 1–2 days",
    season: "March–June, September–December",
    seasonWindow: {
      allYear: false,
      ranges: [
        { startMonth: 3, startDay: 1, endMonth: 6, endDay: 30 },
        { startMonth: 9, startDay: 1, endMonth: 12, endDay: 31 },
      ],
    },
    summary:
      "Walk along the Uhl River through pine and deodar forest to a green riverside meadow.",
    overview:
      "A scenic valley trail following the Uhl River upstream through tall pine and deodar forests. The path opens out into Palachak, a wide green riverside meadow surrounded by steep valley walls—ideal as a relaxed overnight camp or a long day walk.",
    image: {
      src: "/images/palachak.webp",
      alt: "Green riverside meadow at Palachak along the Uhl River and deodar forest",
      placeholderId: "TREK_PALACHAK",
      placeholderLabel: "Missing: public/images/palachak.webp",
    },
    dayWisePlan: [
      {
        day: "Day 1",
        title: "Rajgundha to Palachak",
        description:
          "Follow the trail alongside the Uhl River through pine and deodar forest (6–8 km) to reach the Palachak meadow. Settle into camp by the river.",
      },
      {
        day: "Day 2",
        title: "Palachak to Rajgundha",
        description:
          "Unwind in the morning meadow light, pack camp after breakfast, and retrace the forest trail back to Thamsar Base Camp.",
      },
    ],
    thingsToCarry: [
      "Backpack (35–45 L for overnight)",
      "Broken-in trekking shoes and extra woollen socks",
      "Warm jacket for cold riverside evenings",
      "Rain protection / poncho",
      "Headlamp or torch",
      "Water bottles (2 L) and personal medication",
      "Sun protection and lip balm",
    ],
    safetyNote:
      "Temperatures drop noticeably near the river after sunset. Keep electronics and spare layers in dry bags, stay on the marked forest trail, and avoid crossing fast-flowing side streams without your guide.",
  },
  {
    slug: "thamsar-pass-trek",
    name: "Thamsar Pass Trek",
    difficulty: "Moderate to Difficult",
    difficultyGroup: "Moderate to Difficult",
    altitude: "approx. 4,700 m",
    duration: "5–6 days",
    season: "mid-June to mid-October",
    seasonWindow: {
      allYear: false,
      ranges: [{ startMonth: 6, startDay: 15, endMonth: 10, endDay: 15 }],
    },
    summary:
      "High pass with alpine meadows, glacial lakes and snowfields. Needs good fitness and acclimatisation.",
    overview:
      "The signature high-altitude trek out of Rajgundha Valley. Ascending from riverside forests into vast alpine meadows, glacial lakes, and summer snowfields, this route reaches Thamsar Pass at approx. 4,700 m before descending back to base camp.",
    image: {
      src: "/images/thamsar-pass.webp",
      alt: "Snowfields, alpine meadows, and glacial terrain on the Thamsar Pass trek",
      placeholderId: "TREK_THAMSAR_PASS",
      placeholderLabel: "Missing: public/images/thamsar-pass.webp",
    },
    dayWisePlan: [
      {
        day: "Day 1",
        title: "Rajgundha to Palachak",
        description:
          "Gradual forest walk along the Uhl River to Palachak meadow for your first night in tents.",
      },
      {
        day: "Day 2",
        title: "Palachak to Panihartu",
        description:
          "Climb above the treeline into open alpine pastures and glacial moraine to camp at Panihartu.",
      },
      {
        day: "Day 3",
        title: "Acclimatisation / Panihartu to Thamsar Pass & Return to Panihartu",
        description:
          "Early alpine start across boulder fields and snowfields to Thamsar Pass (approx. 4,700 m). Take in the pass views and glacial lakes before descending back to Panihartu.",
      },
      {
        day: "Day 4",
        title: "Panihartu to Palachak",
        description:
          "Descend through the alpine meadows back down to the riverside camp at Palachak.",
      },
      {
        day: "Day 5–6",
        title: "Palachak to Rajgundha",
        description:
          "Return along the Uhl River trail to Thamsar Base Camp. An extra buffer day is kept in the 5–6 day window for weather or acclimatisation.",
      },
    ],
    thingsToCarry: [
      "Trekking backpack (50–60 L) with rain cover",
      "Ankle-support waterproof trekking boots",
      "Thermal base layers, fleece, and insulated down jacket",
      "Waterproof outer shell jacket and trek pants",
      "Warm gloves, woollen cap, and neck gaiter",
      "UV-protected sunglasses, sunscreen, and trekking poles",
      "Headlamp with spare batteries and personal first-aid kit",
    ],
    safetyNote:
      "Thamsar Pass reaches approx. 4,700 m and demands solid cardiovascular fitness and proper acclimatisation. Hydrate well, ascend steadily, and inform your trek leader immediately if you feel headache, dizziness, or nausea. Weather at the pass can change rapidly.",
  },
  {
    slug: "bada-bhangal-trek",
    name: "Bada Bhangal Trek",
    difficulty: "Difficult",
    difficultyGroup: "Difficult",
    altitude: "crosses Thamsar Pass, approx. 4,700 m",
    duration: "7–8 days",
    season: "mid-June to September",
    seasonWindow: {
      allYear: false,
      ranges: [{ startMonth: 6, startDay: 15, endMonth: 9, endDay: 30 }],
    },
    summary:
      "Expedition over the pass to one of Himachal's most remote villages.",
    overview:
      "A full-scale Himalayan expedition crossing Thamsar Pass (approx. 4,700 m) into the isolated Ravi river valley to reach Bada Bhangal—one of Himachal Pradesh's most remote, roadless villages—before making the return crossing.",
    image: {
      src: "/images/bada-bhangal.webp",
      alt: "Remote mountain valley beyond Thamsar Pass leading to Bada Bhangal village",
      placeholderId: "TREK_BADA_BHANGAL",
      placeholderLabel: "Missing: public/images/bada-bhangal.webp",
    },
    dayWisePlan: [
      {
        day: "Day 1",
        title: "Rajgundha to Palachak",
        description:
          "Begin along the Uhl River through pine and deodar forest to camp at Palachak meadow.",
      },
      {
        day: "Day 2",
        title: "Palachak to Panihartu",
        description:
          "Ascend into the high alpine zone to set up camp at Panihartu.",
      },
      {
        day: "Day 3",
        title: "Panihartu to Pass Base Camp",
        description:
          "Short, steady gain over moraine and high pastures to position at the base camp below Thamsar Pass for an early summit push.",
      },
      {
        day: "Day 4",
        title: "Cross Thamsar Pass to Bada Bhangal",
        description:
          "Pre-dawn start to cross Thamsar Pass (approx. 4,700 m) over snowfields and glacial terrain, followed by a long descent into Bada Bhangal village.",
      },
      {
        day: "Day 5",
        title: "Rest Day in Bada Bhangal",
        description:
          "Recovery day in one of Himachal's most remote mountain villages—explore the settlement and rest your legs before the return leg.",
      },
      {
        day: "Day 6–8",
        title: "Return to Rajgundha",
        description:
          "Retrace the route back over the high camps and down through Palachak to Thamsar Base Camp (7–8 days total depending on group pace and weather).",
      },
    ],
    thingsToCarry: [
      "Expedition backpack (55–65 L) with waterproof cover",
      "High-ankle waterproof trekking boots (well broken-in)",
      "Full cold-weather layering: thermals, fleece, down jacket, waterproof shell",
      "Waterproof gloves, warm socks (4–5 pairs), balaclava/beanie",
      "Trekking poles, UV sunglasses, high-SPF sunscreen",
      "Headlamp, power bank, water purification tablets, and personal medical kit",
    ],
    safetyNote:
      "This is a demanding 7–8 day expedition over a 4,700 m pass into a remote valley with limited outside connectivity. Prior high-altitude trekking experience and strong physical conditioning are essential. Itinerary days may adjust for snow conditions or weather.",
  },
];

/**
 * Checks whether a trek is currently in season for a given date.
 * @param {object} seasonWindow
 * @param {Date} [date]
 * @returns {boolean}
 */
export function isTrekInSeason(seasonWindow, date = new Date()) {
  if (!seasonWindow || seasonWindow.allYear) {
    return true;
  }
  const mmdd = (date.getMonth() + 1) * 100 + date.getDate();
  return seasonWindow.ranges.some(
    ({ startMonth, startDay, endMonth, endDay }) => {
      const start = startMonth * 100 + startDay;
      const end = endMonth * 100 + endDay;
      return mmdd >= start && mmdd <= end;
    }
  );
}
