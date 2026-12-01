// Rich page data for dedicated /discount-codes/[brand] pages.
// Each entry is keyed by the brand slug.
// To add a new brand page:
//   1. Add an entry here.
//   2. Create a folder at src/app/discount-codes/[slug]/ with a page.tsx.
//   3. Set slug on the matching entry in src/app/data/discount-codes.ts.

export type BrandPageData = {
  name: string
  slug: string
  affiliateUrl: string
  offer: string
  code: string | null
  buttonLabel: string
  logoImage: string | null
  badgeText: string
  // Optional secondary call to action, e.g. an Amazon link shown alongside the
  // main affiliate button. Both fields must be set for it to render.
  secondaryUrl?: string
  secondaryLabel?: string
  // When true, occurrences of `code` within the visible body copy are bolded so
  // the discount code is easy to spot. Off by default so other pages are
  // unchanged.
  boldCodeInCopy?: boolean
  // When true, everything inside the hero discount code card is centred.
  // Off by default so other pages are unchanged.
  centerCodeCard?: boolean
  // When true, the offer text in the "Our [Brand] offer" card and the Offer row
  // in "Offer at a glance" link to affiliateUrl as sponsored links. Off by
  // default so other pages are unchanged.
  linkOfferText?: boolean
  seoTitle: string
  seoDescription: string
  heroTagline: string
  // Optional hero eyebrow text. Defaults to "Discount Code".
  heroEyebrow?: string
  // Optional line on the link-only hero offer card (when code is null).
  // Defaults to "Click here".
  heroOfferCardLabel?: string
  intro: string
  whatItIs: string[]
  // Optional extra sections shown after What is [Brand], each with a heading,
  // paragraphs and an optional small note such as a disclaimer.
  infoSections?: BrandInfoSection[]
  whyUseful: string[]
  // Optional heading for the whyUseful card. Defaults to "Why we find it useful".
  whyUsefulHeading?: string
  bestFor: string[]
  howToUseSteps: string[]
  importantNotes: string
  // Optional SEO-rich sections. Currently only the Klook page uses these, so
  // they render only when present and other brand pages stay unchanged.
  seoIntro?: string[]
  whatYouCanBook?: string[]
  destinationsIntro?: string
  destinations?: string[]
  faqs?: { question: string; answer: string }[]
  // A real travel example, with a YouTube video and an optional photo.
  realExample?: {
    title: string
    paragraphs: string[]
    videoId: string
    videoUrl: string
    image?: { src: string; alt: string; objectPosition?: string }
  }
  // Optional landing-style hero. When heroImage is set, the page renders a
  // two-column hero (text and code on the left, image on the right).
  heroHeading?: string
  heroImage?: { src: string; alt: string; badge?: string; objectPosition?: string }
  // Optional photo of us shown beside the What is [Brand] section, below the
  // hero so it never pushes the offer down. Use the web-sized copies in
  // /images/gallery. Keep alt text neutral: do not imply the photo shows the
  // product unless it clearly does.
  lifestyleImage?: { src: string; alt: string; caption?: string; objectPosition?: string }
  // Optional YouTube video id shown on the right of the two-column hero. Takes
  // precedence over heroImage. Use for a playable feature video in the hero.
  heroVideoId?: string
  // Accessible title for the hero video. Defaults to "{name} feature video".
  heroVideoTitle?: string
  // Optional caption centred under the hero video.
  heroVideoCaption?: string
  // Optional second line of the two-column hero H1, shown in the accent colour.
  heroHeadingAccent?: string
  // When true, the two-column hero uses tighter vertical spacing, a larger logo
  // and higher contrast code card text. Off by default so other pages are
  // unchanged.
  heroCompact?: boolean
  // When true, the two-column hero shows the "Discount Code" eyebrow above the
  // logo rather than below it. Off by default so other pages are unchanged.
  heroEyebrowFirst?: boolean
  // Optional feature videos interleaved between body sections. Each video names
  // the section it should sit after via `placement`, so the page stays spread
  // out rather than stacking every clip together. videosHeading and videosIntro
  // appear once, above the first video group. Rendered only when present.
  videosHeading?: string
  videosIntro?: string
  videos?: BrandVideo[]
  // Optional "other products and ranges" section, shown as grouped cards.
  // Rendered only when present.
  productRangesHeading?: string
  productRangesIntro?: string
  productRanges?: ProductRangeGroup[]
}

export type BrandInfoSection = {
  heading: string
  paragraphs: string[]
  note?: string
}

export type ProductRangeItem = {
  name: string
  description: string
  // When true, the product name links to the brand's main affiliate URL.
  linked?: boolean
}

export type ProductRangeGroup = {
  title: string
  items: ProductRangeItem[]
}

export type BrandVideoPlacement =
  | 'afterWhatItIs'
  | 'afterWhyBestFor'
  | 'afterHowToUse'
  | 'afterFaqs'

export type BrandVideo = {
  // The YouTube video id, e.g. 'baxHhOHe2Xw'.
  id: string
  caption?: string
  placement: BrandVideoPlacement
}

export const klook: BrandPageData = {
  name: 'Klook',
  slug: 'klook',
  affiliateUrl:
    'https://affiliate.klook.com/redirect?aid=123026&aff_adid=1290323&k_site=https%3A%2F%2Fwww.klook.com%2F',
  offer: 'Up to 10% off',
  code: '2P1DKLOOKOFF',
  buttonLabel: 'Visit Klook',
  logoImage: '/logos/klook.webp',
  badgeText: 'Klook',
  seoTitle: 'Klook Discount Code | Save on Travel Activities, Hotels and Tickets',
  seoDescription:
    'Use our Klook discount code to book travel activities, attraction tickets, tours, hotels, airport transfers and travel essentials around the world with 2Passports1Dream.',
  heroHeading: 'Klook Discount Code',
  heroImage: {
    src: '/images/AdrianaUniversal.jpg',
    alt: 'Adriana at Universal Orlando during our Orlando trip',
    badge: 'Real travel example: Orlando',
    objectPosition: 'center 25%',
  },
  heroTagline:
    'Looking for a Klook discount code for your next trip? Use our 2Passports1Dream Klook code when booking travel activities, attraction tickets, Universal Orlando tickets, hotels, airport transfers, tours and travel essentials around the world.',
  intro:
    'Klook is one of the travel tools we use when we want to browse tours, activities, tickets and transfers before arriving in a destination. It can be especially useful when you want to plan a few experiences in advance instead of figuring everything out on the day.',
  seoIntro: [
    'If you are looking for the best Klook discount code for your next trip, you can use our 2Passports1Dream Klook code to book travel activities, attraction tickets, tours, hotels, airport transfers and other useful travel experiences through Klook.',
    'Whether you want a Klook promo code or voucher code for day tours, theme park tickets, transport passes or an eSIM, Klook is a handy way to sort the fun parts of a trip in advance, so you can spend less time queuing and more time exploring.',
  ],
  whatYouCanBook: [
    'Attraction tickets',
    'Day tours and activities',
    'Hotels and stays',
    'Airport transfers',
    'Transport passes',
    'eSIMs and travel essentials',
    'Food experiences',
    'Theme parks and shows',
  ],
  destinationsIntro:
    'Klook is especially useful for finding things to do around the world, and it is particularly strong across Asia. We have found it handy when planning activities for popular destinations such as:',
  destinations: [
    'Singapore',
    'Hong Kong',
    'Japan',
    'South Korea',
    'Thailand',
    'Bali',
    'Vietnam',
    'Malaysia',
    'Taiwan',
    'Dubai',
    'Australia',
    'Europe',
    'the United States',
  ],
  realExample: {
    title: 'How we used Klook in Orlando',
    paragraphs: [
      'We used Klook during our Orlando trip to book Universal and other travel activities, which is exactly the kind of thing Klook can be useful for when planning a busy trip. If you are looking for theme park tickets, attractions, tours, airport transfers or travel experiences, Klook can be a handy place to compare and book before you go.',
      'We booked Universal and other activities through Klook rather than everything on the trip, and for a city like Orlando it was a handy way to look at Universal Orlando tickets and other Orlando activities in one place. You can use our Klook discount code when booking theme park tickets and travel experiences before you travel.',
    ],
    videoId: 'rhjpGldaU78',
    videoUrl: 'https://www.youtube.com/watch?v=rhjpGldaU78',
    image: {
      src: '/images/gallery/DylanAdriana4756.jpg',
      alt: 'At the entrance to Universal Orlando Resort on our Orlando trip',
      objectPosition: 'center 22%',
    },
  },
  faqs: [
    {
      question: 'What is Klook?',
      answer:
        'Klook is an online platform for booking travel experiences, including attraction tickets, day tours, activities, hotels, airport transfers and transport passes around the world.',
    },
    {
      question: 'What can I book with Klook?',
      answer:
        'You can book attraction tickets, tours and activities, hotels and stays, airport transfers, transport passes, eSIMs, food experiences and theme park or show tickets.',
    },
    {
      question: 'Where can I use Klook?',
      answer:
        'Klook covers destinations worldwide and is especially strong across Asia, including Singapore, Hong Kong, Japan, South Korea, Thailand, Bali, Vietnam, Malaysia and Taiwan, as well as Dubai, Australia, Europe and the United States.',
    },
    {
      question: 'How do I use a Klook discount code?',
      answer:
        'Visit Klook through our link, choose your activity, ticket, hotel or transfer, then enter our Klook discount code at checkout if a promo field is shown. Always check the final price before booking.',
    },
    {
      question: 'Is Klook useful for booking travel activities?',
      answer:
        'Yes. Klook can be a useful way to compare and book activities, tickets and tours in advance, which can save time and queuing once you arrive.',
    },
  ],
  whatItIs: [
    'Klook is an online platform for booking travel experiences, tours, attraction tickets, airport transfers, transport passes and activities around the world. It covers a wide range of destinations globally and is particularly well-known for Asia.',
    'Many bookings can be made in advance, and a lot of them offer flexible cancellation, which can be useful when travel plans are not fully confirmed.',
  ],
  whyUseful: [
    'We like using Klook as a starting point when planning what to actually do in a destination. It gives us a quick way to compare activities, see what is available and sometimes book things before we arrive.',
    'It is particularly handy for airport transfers and attraction tickets, where booking in advance can save both time and stress on the day.',
  ],
  bestFor: [
    'Travellers planning a city break',
    'People who want tickets or tours booked in advance',
    'Families or couples planning activities',
    'Anyone who wants to compare experiences in one place',
  ],
  howToUseSteps: [
    'Click through to Klook using our link.',
    'Choose your activity, hotel, ticket or travel experience.',
    'Enter the Klook discount code 2P1DKLOOKOFF at checkout if a promo field is shown.',
    'Check the final price before booking.',
  ],
  importantNotes:
    'Discount availability and the final amount may vary. Always check the price at checkout before booking.',
}

export const djiMicMini: BrandPageData = {
  name: 'DJI Mic Mini',
  slug: 'dji-mic-mini',
  affiliateUrl:
    'https://click.dji.com/AM1oi0gFfS5Qk8F6oBpZYw?ch=DM300-26Q1-2passports1dream&pm=custom',
  offer: '25% off',
  code: null,
  buttonLabel: 'Shop DJI',
  logoImage: '/logos/djimicmini.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana1947.jpg',
    alt: 'Adriana and Dylan filming together during a city trip',
    objectPosition: 'center 50%',
  },
  badgeText: 'DJI',
  seoTitle: 'DJI Mic Mini Discount Code 2026 | 25% Off Through Our Link',
  seoDescription:
    'Looking for a DJI Mic Mini discount code in 2026? Our 25% off offer is applied through our link, so there is no manual code to enter at checkout. Compact wireless audio for travel creators and vloggers.',
  heroHeading: 'DJI Mic Mini Discount',
  heroTagline: 'Compact wireless audio for creators, vloggers and travel filmmakers.',
  intro:
    'Good audio makes travel videos much easier to watch, especially when filming outdoors, in busy places or on the move. The DJI Mic Mini is a compact wireless microphone setup that can be a useful tool for creators who want to travel light.',
  seoIntro: [
    'Looking for a DJI Mic Mini discount code in 2026? Our DJI Mic Mini offer is applied through our link, so there is no manual code to enter at checkout. Just click through using our link and check the final price before buying.',
    'Whether you are after a DJI promo code, voucher code or the latest DJI Mic Mini deal, there is nothing to type in by hand. The current 25% off offer is applied through our link where available.',
  ],
  whatItIs: [
    'The DJI Mic Mini is a compact wireless microphone system designed for creators, vloggers and anyone who wants clean audio without carrying bulky gear.',
    'It is designed to connect easily to cameras, phones and other recording devices, making it a popular choice for travel content creators who need reliable audio in a small package.',
  ],
  whyUseful: [
    'For travel creators, small gear that actually fits in a bag is always a win. The DJI Mic Mini is compact enough to carry on any trip without adding significant weight or bulk.',
    'We find that audio quality is one of the first things viewers notice in travel videos, especially when filming on streets, in cafes or in outdoor locations where background noise is a factor.',
  ],
  bestFor: [
    'Travel vloggers and content creators',
    'Anyone filming talking-to-camera content outdoors',
    'Lightweight creator setups for trips',
    'People who want compact, reliable wireless audio',
  ],
  howToUseSteps: [
    'Click our DJI link to visit the product page.',
    'Check the current offer and pricing through the link.',
    'Add the product to your basket.',
    'Check the final price at checkout before paying.',
  ],
  faqs: [
    {
      question: 'Do I need a DJI Mic Mini discount code?',
      answer:
        'In this case, no manual code is needed. Our DJI Mic Mini discount is applied through our link, so just click through and check the final price before buying.',
    },
    {
      question: 'How do I get the DJI Mic Mini offer?',
      answer:
        'Click through using our DJI link to the product page. The current offer should be applied through the link where available, so check the final price at checkout before paying.',
    },
  ],
  importantNotes:
    'Offers can change, so always check the current price and availability before buying.',
}

export const gomatic: BrandPageData = {
  name: 'Gomatic',
  slug: 'gomatic',
  affiliateUrl:
    'https://nomatic.co.uk/collections/best-sellers/products/nomatic-travel-pack?ref=2Passports1Dream',
  offer: '10% off',
  code: 'PASSPORTSDREAM',
  buttonLabel: 'Shop Gomatic',
  logoImage: '/logos/gomatic.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana4332.jpg',
    alt: 'Adriana and Dylan exploring a city on foot',
    objectPosition: 'center 45%',
  },
  badgeText: 'Gomatic',
  seoTitle: 'Gomatic Discount Code | 2Passports1Dream',
  seoDescription:
    'Use our Gomatic discount code PASSPORTSDREAM for 10% off Gomatic travel bags and backpacks. Practical packing gear for short trips, tech gear and everyday travel.',
  heroHeading: 'Gomatic Discount Code',
  heroTagline:
    'Practical travel bags and backpacks for organised packing and shorter trips.',
  intro:
    'A good backpack makes travel days feel calmer, especially when you need camera gear, a laptop and travel essentials all in one place. Gomatic makes travel bags designed around organised packing for people who move around a lot.',
  whatItIs: [
    'Gomatic makes travel bags, backpacks and packing accessories designed for organised, practical travel. Their bags are built for people who want a structured approach to packing without unnecessary bulk.',
    'The brand is particularly known among travellers and creators who want bags that work well for short trips, weekend travel and everyday use.',
  ],
  whyUseful: [
    'We like travel gear that keeps things tidy without feeling overly complicated. A well-organised bag saves time at airports, keeps equipment accessible and makes packing and unpacking quicker on busy travel days.',
    'For trips where you are carrying camera gear, clothes and travel essentials, having a bag with sensible pockets and structure makes a real difference.',
  ],
  bestFor: [
    'Short trips and weekend travel',
    'Hand luggage and carry-on travel',
    'Creators who carry camera gear and tech',
    'Travellers who want organised, structured packing',
  ],
  howToUseSteps: [
    'Click our Gomatic link to visit the product page.',
    'Choose your bag or travel product.',
    'Enter code PASSPORTSDREAM at checkout.',
    'Check the final price before completing your order.',
  ],
  importantNotes:
    'Discount availability may vary. Always check the final price at checkout before paying.',
}

export const holafly: BrandPageData = {
  name: 'Holafly eSIM',
  slug: 'holafly',
  affiliateUrl: 'http://holafly.sjv.io/APoe7a',
  offer: '5% off',
  code: '2passports1dream',
  buttonLabel: 'Get eSIM',
  logoImage: '/logos/holafly.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana1395.jpg',
    alt: 'Adriana and Dylan exploring a city waterfront abroad',
    objectPosition: 'center 40%',
  },
  badgeText: 'Holafly',
  seoTitle: 'Holafly eSIM Discount Code | 2Passports1Dream',
  seoDescription:
    'Use our Holafly discount code 2passports1dream for 5% off a Holafly eSIM. Stay connected while travelling without buying a physical SIM card.',
  heroHeading: 'Holafly Discount Code',
  heroTagline:
    'eSIMs for staying connected while travelling without buying a physical SIM card.',
  intro:
    'Having data when you land makes everything easier, from maps and taxis to messages, bookings and finding food. Holafly offers eSIMs for a wide range of destinations, which can be a straightforward way to sort connectivity before a trip.',
  whatItIs: [
    'Holafly is an eSIM provider that offers data plans for travellers visiting destinations around the world. An eSIM is a digital SIM card that you install on your phone before you travel, removing the need to buy a physical SIM card when you arrive.',
    'eSIMs are supported on most modern smartphones, including recent iPhone and Android models. You activate the eSIM before your trip and your phone connects to local networks when you land.',
  ],
  whyUseful: [
    'For us, having data abroad is one of those things that makes travel feel instantly smoother. Getting from an airport to your accommodation is much easier when you have maps, a way to contact your hotel and the ability to check bookings.',
    'Holafly covers a wide range of destinations, which is useful when a trip involves multiple countries or a destination where local SIM cards can be hard to find quickly.',
  ],
  bestFor: [
    'International travel and city breaks',
    'Travellers visiting multiple countries on one trip',
    'People who want to sort connectivity before they leave home',
    'Anyone who wants to avoid the airport SIM card queue',
  ],
  howToUseSteps: [
    'Click our Holafly link and choose your destination.',
    'Select the data plan that works for your trip length.',
    'Enter code 2passports1dream at checkout.',
    'Install the eSIM on your phone before your departure date.',
    'Check the final price before paying.',
  ],
  importantNotes:
    'eSIM compatibility depends on your phone model and the destination. Check that your device supports eSIM before purchasing. Offers can change, so always check the final price before buying.',
}

export const foreo: BrandPageData = {
  name: 'FOREO',
  slug: 'foreo',
  affiliateUrl: 'https://foreo.se/YlEkm',
  offer: '35% off',
  code: 'PASSPORT35',
  buttonLabel: 'Shop FOREO',
  logoImage: '/logos/Foreo.webp',
  badgeText: 'FOREO',
  seoTitle: 'FOREO Discount Code | 2Passports1Dream',
  seoDescription:
    'Use our FOREO discount code PASSPORT35 for 35% off FOREO skincare and beauty devices. Travel-friendly skincare tools for keeping your routine manageable on the road.',
  heroHeading: 'FOREO Discount Code',
  heroTagline:
    'Skincare and beauty devices that can fit into a simple travel routine.',
  intro:
    'Travel can be rough on skin, especially with flights, changing climates and long days outside. FOREO makes compact skincare devices that can be useful for keeping a simple routine going while you are away.',
  whatItIs: [
    'FOREO is a Swedish brand known for skincare and beauty devices, including facial cleansing and massage tools. Their devices are compact, rechargeable and designed to be used as part of a regular skincare routine.',
    'Several of their products are small enough to fit in hand luggage, which can make them a practical option for travellers who want to maintain a skincare routine while away.',
  ],
  whyUseful: [
    'We like beauty tools that are easy to pack and do not make a skincare routine feel complicated. When travelling, simplicity matters, and having a few compact, reliable tools can make a routine feel manageable even in a hotel room.',
    'Travel often disrupts skin because of dry cabin air, sun exposure, irregular sleep and unfamiliar water, so having a consistent routine can be useful.',
  ],
  bestFor: [
    'Travellers who want to maintain a skincare routine while away',
    'People who prefer compact, easy-to-pack beauty tools',
    'Anyone looking to simplify their travel beauty routine',
    'Those who spend long periods away from home',
  ],
  howToUseSteps: [
    'Click our FOREO link to visit the website.',
    'Browse the product range and choose what suits your needs.',
    'Enter code PASSPORT35 at checkout.',
    'Check the final price before completing your order.',
  ],
  importantNotes:
    'Discount availability may vary by product. Always check the final price at checkout before paying.',
}

export const level8: BrandPageData = {
  name: 'Level8 Luggage',
  slug: 'level8',
  affiliateUrl:
    'https://www.dpbolvw.net/click-101187259-15195329?url=https%3A%2F%2Fuk.level8cases.com%2Fproducts%2Flarge-luggage-with-wide-handle-level8-voyageur%3Fvariant%3D44798341611743',
  offer: '10% off',
  code: '2P1D10',
  buttonLabel: 'Shop Level8',
  logoImage: '/logos/Level8.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana2270.jpg',
    alt: 'Adriana and Dylan on the deck of a ship at the start of a trip',
    objectPosition: 'center 40%',
  },
  badgeText: 'Level8',
  seoTitle: 'Level8 Luggage Discount Code | 2Passports1Dream',
  seoDescription:
    'Use our Level8 discount code 2P1D10 for 10% off Level8 suitcases and luggage. Practical, sturdy luggage for frequent travellers.',
  heroHeading: 'Level8 Discount Code',
  heroTagline: 'Suitcases and luggage designed for frequent travellers.',
  intro:
    'When you are moving between airports, hotels, road trips and filming locations, sturdy, practical luggage matters more than it might seem at first. Level8 makes travel cases designed for people who are on the move regularly.',
  whatItIs: [
    'Level8 is a luggage brand that makes suitcases and travel cases focused on durability, practical design and value for frequent travellers.',
    'Their cases are designed with features such as smooth-rolling wheels, organised interiors and sturdy construction, aimed at people who travel regularly rather than occasionally.',
  ],
  whyUseful: [
    'When you travel a lot, sturdy luggage becomes less of a luxury and more of a necessity. Bags that break, wheels that get stuck or cases that are too small or too large all add unnecessary stress to travel days.',
    'We find practical luggage particularly important on trips that involve multiple stops, road trips or long-haul flights where the bag gets handled more than usual.',
  ],
  bestFor: [
    'Frequent travellers who need reliable luggage',
    'Long-haul trips and multi-stop itineraries',
    'Anyone looking for practical, durable checked luggage',
    'Travel days that involve multiple flights or transfers',
  ],
  howToUseSteps: [
    'Click our Level8 link to visit the product page.',
    'Choose your luggage size and style.',
    'Enter code 2P1D10 at checkout.',
    'Check the final price before completing your order.',
  ],
  importantNotes:
    'Discount availability may vary. Always check the final price at checkout before paying.',
}

export const ultrahuman: BrandPageData = {
  name: 'Ultrahuman Smart Ring',
  slug: 'ultrahuman',
  affiliateUrl: 'http://ultrahuman.com/2passports1dream',
  offer: '10% off',
  code: null,
  buttonLabel: 'Shop Ultrahuman',
  logoImage: '/logos/Ultrahuman.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana5491.jpg',
    alt: 'Adriana skiing on a sunny day',
    objectPosition: 'center 55%',
  },
  badgeText: 'Ultrahuman',
  seoTitle: 'Ultrahuman Smart Ring Discount Code 2026 | Our Latest Offer',
  seoDescription:
    'Looking for an Ultrahuman discount code in 2026? Our Ultrahuman Smart Ring offer is applied through our link, so there is no manual code to enter at checkout. A smart ring for tracking sleep, movement and recovery.',
  heroHeading: 'Ultrahuman Discount',
  heroTagline:
    'A smart ring for tracking sleep, movement and recovery.',
  intro:
    'Travel can affect sleep, routine and recovery in ways that are easy to overlook. The Ultrahuman Ring is a wearable for tracking health metrics like sleep quality, movement and recovery, which can be useful when your daily routine is regularly disrupted by travel.',
  seoIntro: [
    'Looking for an Ultrahuman discount code in 2026? Our Ultrahuman Smart Ring offer is applied through our link, so there is no manual code to enter at checkout. Just click through using our link and check the final price before buying.',
    'Whether you are after an Ultrahuman promo code, voucher code or the latest Ultrahuman Ring deal, there is nothing to type in by hand. The current offer is applied through our link where available.',
  ],
  whatItIs: [
    'Ultrahuman makes the Ultrahuman Ring, a smart ring designed to track health metrics including sleep, movement, heart rate variability and recovery without needing to wear a screen-based wearable.',
    'The ring connects to an app that provides insights based on the data it collects, aimed at helping users understand patterns in sleep and recovery over time.',
  ],
  whyUseful: [
    'We find health tracking especially useful when travel days are long and routines are all over the place. Knowing how your sleep is being affected by time zones, early starts or uncomfortable beds can help you adjust.',
    'Unlike screen-based wearables, a ring-form factor means it is easy to forget you are wearing it, which can make it more practical for travel and everyday use.',
  ],
  bestFor: [
    'Travellers who want to track sleep and recovery',
    'People whose routines are regularly disrupted by travel or work',
    'Anyone interested in health data without a screen-based wearable',
    'Those who want to understand how travel affects their body',
  ],
  howToUseSteps: [
    'Click our Ultrahuman link to visit the website.',
    'Check the current offer and sizing information.',
    'The offer should be applied through the link where available.',
    'Check the final price at checkout before paying.',
  ],
  faqs: [
    {
      question: 'Do I need an Ultrahuman discount code?',
      answer:
        'In this case, no manual code is needed. Our Ultrahuman discount is applied through our link, so just click through and check the final price before buying.',
    },
    {
      question: 'How do I get the Ultrahuman offer?',
      answer:
        'Click through using our Ultrahuman link, check the sizing information and the current offer should be applied through the link where available. Always check the final price at checkout before paying.',
    },
  ],
  importantNotes:
    'Offers can change, so always check the current price and availability before buying.',
}

export const nordvpn: BrandPageData = {
  name: 'NordVPN',
  slug: 'nordvpn',
  affiliateUrl: 'https://www.nordvpn.com/2passports',
  offer: '4 months free',
  code: null,
  buttonLabel: 'Get NordVPN',
  logoImage: '/logos/NordVPN.webp',
  badgeText: 'NordVPN',
  seoTitle: 'NordVPN Discount Code 2026 | Get Our Latest NordVPN Offer',
  seoDescription:
    'Looking for a NordVPN discount code in 2026? Our NordVPN offer is applied through our link, so there is no manual code to enter at checkout. Get extra months free and more privacy on public WiFi while travelling.',
  heroHeading: 'NordVPN Discount',
  heroTagline:
    'Extra months free when you sign up through our link. Useful for privacy on public WiFi while travelling.',
  intro:
    'We often use public WiFi in airports, hotels and cafes while travelling, so having extra privacy and security while online can be useful. NordVPN is a VPN service that can help with that.',
  seoIntro: [
    'Looking for a NordVPN discount code in 2026? Our NordVPN offer is applied through our link, so there is no manual code to enter at checkout. Just click through using our link and check the final price before signing up.',
    'Whether you are after a NordVPN promo code, voucher code or the latest NordVPN deal, there is nothing to type in by hand here. The current offer, including extra months free where available, is applied when you sign up through our link.',
  ],
  whatItIs: [
    'NordVPN is a virtual private network (VPN) service that encrypts your internet connection and routes it through servers in various locations. This can make your connection more private and secure, particularly on public WiFi networks.',
    'VPNs can also be useful for accessing your usual online accounts and services while abroad, though availability may depend on the destination and service.',
  ],
  whyUseful: [
    'When travelling, we regularly connect to public WiFi in hotels, airports, cafes and co-working spaces. Using a VPN adds a layer of privacy to those connections, which can be reassuring when accessing email, banking or work accounts.',
    'It can also be useful when you want to access streaming services or other accounts from abroad that may behave differently depending on your location.',
  ],
  bestFor: [
    'Travellers who regularly use public WiFi',
    'Anyone who wants extra privacy when online abroad',
    'Remote workers travelling and working from different locations',
    'People who want to access their usual accounts and services while travelling',
  ],
  howToUseSteps: [
    'Click our NordVPN link to visit their website.',
    'Choose a subscription plan.',
    'The offer should be applied through our link where available.',
    'Check the final price before completing your subscription.',
  ],
  faqs: [
    {
      question: 'Do I need a NordVPN discount code?',
      answer:
        'In this case, no manual code is needed. Our NordVPN discount is applied through our link, so just click through and check the final price before signing up.',
    },
    {
      question: 'How do I get the NordVPN offer?',
      answer:
        'Click through using our NordVPN link and choose a plan. The current offer, including extra months free where available, should be applied through the link. Always check the final price and terms before subscribing.',
    },
    {
      question: 'Is NordVPN useful for travel?',
      answer:
        'Yes. We often connect to public WiFi in hotels, airports and cafes while travelling, and a VPN can add a layer of privacy when checking emails, banking or signing into accounts on shared networks.',
    },
  ],
  importantNotes:
    'VPN availability and functionality may vary by destination. Always check the current price, terms and features before subscribing.',
}

export const currensea: BrandPageData = {
  name: 'Currensea',
  slug: 'currensea',
  affiliateUrl:
    'https://www.currensea.com/refer-a-friend?utm_source=refer-a-friend&friend-referral-code=DETJY2',
  offer: '£10 free',
  code: null,
  buttonLabel: 'Get Currensea',
  logoImage: '/logos/Currensea.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana8719.jpg',
    alt: 'Adriana and Dylan enjoying a drink abroad',
    objectPosition: 'center 40%',
  },
  badgeText: 'Currensea',
  seoTitle: 'Currensea Discount Code 2026 | £10 Free Travel Card Offer',
  seoDescription:
    'Looking for a Currensea discount code or referral offer in 2026? Our Currensea offer is applied through our link, so there is no manual code to enter. Get £10 free on a UK travel debit card that connects to your existing bank account. Terms apply.',
  heroHeading: 'Currensea Referral Offer',
  heroTagline:
    'UK travel debit card connected to your existing bank account. £10 free through our referral link.',
  intro:
    'Managing money abroad can feel more complicated than it needs to be. Currensea is a UK travel card that connects directly to your existing bank account, which can make foreign spending feel simpler without needing to move money onto a separate prepaid card.',
  seoIntro: [
    'Looking for a Currensea discount code or referral offer in 2026? Our Currensea offer is applied through our link, so there is no manual code to enter. Just click through using our link and check the current terms before signing up.',
    'Whether you are after a Currensea promo code, voucher code or referral link, there is nothing to type in by hand. The £10 free referral credit is applied through our link where the offer is available. Terms apply.',
  ],
  whatItIs: [
    'Currensea is a travel debit card for UK bank account holders. It works by connecting to your existing current account and applying a competitive exchange rate when you spend abroad, rather than the rate your bank normally charges.',
    'Unlike some travel money cards, you do not need to top it up separately. It draws directly from your bank account, which some people find easier to manage.',
  ],
  whyUseful: [
    'We like travel tools that make money and payments feel simpler while away. Foreign transaction fees and unfavourable exchange rates can add up on a longer trip, so a card that addresses that without much setup effort is useful.',
    'Not having to think about topping up a separate travel card or carrying large amounts of foreign cash can make the financial side of travel feel less stressful.',
  ],
  bestFor: [
    'UK bank account holders who travel frequently',
    'People who want to reduce foreign transaction fees',
    'Travellers who find separate prepaid cards inconvenient',
    'Anyone who wants a simpler approach to spending money abroad',
  ],
  howToUseSteps: [
    'Click our Currensea link to visit their website.',
    'Sign up for an account and link it to your existing UK bank account.',
    'Your referral credit should be applied where the offer is available.',
    'Check the current terms and conditions before signing up.',
  ],
  faqs: [
    {
      question: 'Do I need a Currensea discount code?',
      answer:
        'In this case, no manual code is needed. Our Currensea offer is applied through our link, so just click through and check the current terms before signing up. Terms apply.',
    },
    {
      question: 'How do I get the £10 free offer?',
      answer:
        'Click through using our Currensea link, sign up and link your existing UK bank account. The referral credit should be applied where the offer is available. Always check the current terms before signing up.',
    },
  ],
  importantNotes:
    'Currensea is currently for UK bank account holders. Offers, fees and features can change. Always check the current terms, eligibility and exchange rates before applying.',
}

export const mantaSleep: BrandPageData = {
  name: 'Manta Sleep',
  slug: 'manta-sleep',
  affiliateUrl: 'https://mantasleep.uk',
  offer: '10% off',
  code: '2passports10',
  buttonLabel: 'Shop Manta Sleep',
  logoImage: '/logos/mantasleep.png',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana3664.jpg',
    alt: 'Adriana and Dylan settling in on a flight',
    objectPosition: 'center 50%',
  },
  badgeText: 'Manta Sleep',
  seoTitle: 'Manta Sleep Discount Code | 2Passports1Dream',
  seoDescription:
    'Use our 2Passports1Dream Manta Sleep discount code 2passports10 to save on sleep masks and sleep accessories that can be useful for travel, flights, hotels and light-sensitive sleepers.',
  heroHeading: 'Manta Sleep Discount Code',
  heroTagline:
    'Sleep masks and accessories that can help you rest better on flights, in hotels and on long travel days.',
  intro:
    'Sleep can be difficult when travelling, especially on long flights or in bright hotel rooms where blackout curtains are not quite doing the job. Manta Sleep makes sleep masks and accessories designed specifically to help with that.',
  whatItIs: [
    'Manta Sleep is a brand that makes sleep masks and sleep accessories focused on blocking out light completely while remaining comfortable for extended wear.',
    'Their products are designed for people who find standard sleep masks uncomfortable, too tight or not dark enough. Several of their items are compact enough to pack easily for travel.',
  ],
  whyUseful: [
    'For travel, anything that genuinely helps with sleep is useful. A proper sleep mask can make a real difference on overnight flights, in bright hotel rooms and on long travel days where you need to rest but the environment is not ideal.',
    'We find that sleep quality on trips affects everything else, from energy levels to how much you actually enjoy the places you visit.',
  ],
  bestFor: [
    'Long-haul and overnight flights',
    'Hotel rooms with thin curtains or bright light',
    'Naps on travel days',
    'Light-sensitive sleepers who struggle to rest in unfamiliar places',
  ],
  howToUseSteps: [
    'Click our Manta Sleep link to visit their website.',
    'Choose the sleep mask or accessory that suits you.',
    'Enter code 2passports10 at checkout.',
    'Check the final price before completing your order.',
  ],
  importantNotes:
    'Offers can change, so always check the final price and availability before buying.',
}

export const vessi: BrandPageData = {
  name: 'Vessi Waterproof Shoes',
  slug: 'vessi',
  affiliateUrl: 'https://vessi.com/2p1d',
  offer: '15% off first purchase',
  code: null,
  buttonLabel: 'Shop Vessi',
  logoImage: '/logos/vessi.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana6148 2.jpg',
    alt: 'Adriana walking at a mountain viewpoint',
    objectPosition: 'center 55%',
  },
  badgeText: 'Vessi',
  seoTitle: 'Vessi Discount Code 2026 | 15% Off Your First Order',
  seoDescription:
    'Looking for a Vessi discount code in 2026? Our 15% off first purchase offer is applied through our link, so there is no manual code to enter at checkout. Waterproof shoes for rainy cities and walking days.',
  heroHeading: 'Vessi Discount',
  heroTagline:
    'Waterproof shoes for rainy cities, walking days and travel days.',
  intro:
    'Wet shoes can ruin a travel day quickly, especially when you still have hours of walking ahead. Vessi makes waterproof shoes that are designed to look like ordinary trainers, which can be a useful option for destinations with unpredictable weather.',
  seoIntro: [
    'Looking for a Vessi discount code in 2026? Our Vessi offer is applied through our link, so there is no manual code to enter at checkout. Just click through using our link and check the final price before buying.',
    'Whether you are after a Vessi promo code, voucher code or the latest Vessi deal, there is nothing to type in by hand. The 15% off first purchase offer is applied through our link where available.',
  ],
  whatItIs: [
    'Vessi makes waterproof knit shoes and trainers designed to keep your feet dry in wet conditions. They use a proprietary waterproof knit material that allows the shoe to breathe while keeping water out.',
    'Their shoes are designed to look like regular trainers rather than outdoor or technical footwear, which makes them a popular option for city travel and everyday use in wet climates.',
  ],
  whyUseful: [
    'Shoes that look normal but handle bad weather are very useful for travel. Being able to walk around a rainy city without planning around the weather or carrying a change of shoes can make a trip more comfortable.',
    'For travel days that involve a lot of walking, the last thing you want is to spend hours in wet shoes. Waterproof shoes can remove that as a concern.',
  ],
  bestFor: [
    'Rainy cities and destinations with unpredictable weather',
    'Travel days with a lot of walking',
    'City breaks where casual footwear is needed',
    'Travellers who want one pair of shoes that handles most conditions',
  ],
  howToUseSteps: [
    'Click our Vessi link to visit the website.',
    'Browse the range and choose your style and size.',
    'The offer should be applied through the link where available for first purchases.',
    'Check the final price at checkout before paying.',
  ],
  faqs: [
    {
      question: 'Do I need a Vessi discount code?',
      answer:
        'In this case, no manual code is needed. Our Vessi discount is applied through our link, so just click through and check the final price before buying.',
    },
    {
      question: 'How do I get the Vessi offer?',
      answer:
        'Click through using our Vessi link, choose your style and size, and the 15% off first purchase offer should be applied through the link where available. Always check the final price at checkout before paying.',
    },
  ],
  importantNotes:
    'Offers can change, so always check the current price and availability before buying.',
}

export const founderscard: BrandPageData = {
  name: 'FoundersCard',
  slug: 'founderscard',
  affiliateUrl: 'https://founderscard.com/VIP2PASSPORTS',
  offer: 'Free 1-year preview',
  code: 'VIP2PASSPORTS',
  buttonLabel: 'Visit FoundersCard',
  logoImage: '/logos/Founderscard.avif',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana1348.jpg',
    alt: 'Adriana and Dylan settling into their seats on a long-haul flight',
    objectPosition: 'center 50%',
  },
  badgeText: 'FoundersCard',
  seoTitle: 'FoundersCard Discount Code | Free Preview and 70% Off Elite Upgrade',
  seoDescription:
    'Use our FoundersCard code VIP2PASSPORTS to get a free one-year preview with access to over 200 perks, plus the option to upgrade to Elite in your first week for 70% off.',
  heroHeading: 'FoundersCard Discount Code',
  heroTagline:
    'FoundersCard is a membership, not a credit card, giving you access to VIP perks and preferred pricing across travel, lifestyle and business brands. Use our code VIP2PASSPORTS to get your free one-year preview.',
  intro:
    'FoundersCard is a membership that gives you access to VIP perks and preferred pricing across travel, lifestyle and business brands. Whether you are booking hotels, flights, car rentals or experiences, it is designed to give you access to benefits you would not normally get when booking everything yourself.',
  seoIntro: [
    'If you are looking for a FoundersCard discount code or FoundersCard promo code, you can use our code VIP2PASSPORTS to start a free one-year preview of the FoundersCard membership, with access to over 200 perks.',
    'FoundersCard membership is built around FoundersCard travel perks and preferred pricing, including hotel perks, flight perks and car rental perks, so it can be worth a look if you want VIP travel benefits before booking your next trip.',
  ],
  whatItIs: [
    'FoundersCard is a membership, not a credit card. It gives you access to VIP perks and preferred pricing across a range of travel, lifestyle and business brands, with over 200 perks available through the membership.',
    'Through our link you can sign up for a free one-year preview of FoundersCard. During your first week you also have the option to upgrade to Elite membership for 70% off, though that upgrade is completely optional.',
  ],
  whyUseful: [
    'We find it useful because it is not about changing your whole trip. It is more about improving the trip you are already taking, with things like upgrades, added perks, preferred pricing or a slightly better overall experience.',
    'It is something worth checking before booking travel, hotels, car hire, food experiences or other trip extras, just to see what benefits are available.',
  ],
  bestFor: [
    'Travellers who like extra perks',
    'People booking hotels, flights or car rentals',
    'People who travel often enough to check for benefits',
    'Anyone who wants to preview FoundersCard before fully committing',
  ],
  howToUseSteps: [
    'Click through to FoundersCard using our link.',
    'Sign up for the free one-year preview.',
    'Use code VIP2PASSPORTS if required.',
    'Check the Elite upgrade option in your first week if you want to upgrade for 70% off.',
  ],
  faqs: [
    {
      question: 'What is FoundersCard?',
      answer:
        'FoundersCard is a membership that gives you access to VIP perks and preferred pricing across travel, lifestyle and business brands. It is a membership, not a credit card.',
    },
    {
      question: 'Is FoundersCard a credit card?',
      answer:
        'No. FoundersCard is a membership, not a credit card. It is designed to give members access to perks and preferred pricing across a range of travel, lifestyle and business brands.',
    },
    {
      question: 'What does the free preview include?',
      answer:
        'The free one-year preview gives you access to the FoundersCard membership and its perks, with over 200 perks available. Perks and partners can change, so it is worth checking what is currently available.',
    },
    {
      question: 'What is the FoundersCard Elite upgrade offer?',
      answer:
        'During your first week as a member, you have the option to upgrade to Elite membership for 70% off. This upgrade is optional, so you can stay on the free preview if you prefer.',
    },
    {
      question: 'How do I use the code VIP2PASSPORTS?',
      answer:
        'Click through using our link, sign up for the free one-year preview and enter the code VIP2PASSPORTS if a code field is shown. Then check the Elite upgrade option in your first week if you want it.',
    },
  ],
  importantNotes:
    'FoundersCard is a membership, not a credit card. Perks, partners and offers can change, and benefits are not guaranteed. The free one-year preview gives you access to the membership, and the option to upgrade to Elite membership for 70% off is optional and available during your first week. Always check the current terms before signing up.',
}

export const protonvpn: BrandPageData = {
  name: 'Proton VPN',
  slug: 'protonvpn',
  affiliateUrl: 'http://protonvpn.com/2passports1dream',
  offer: '70% off',
  code: null,
  buttonLabel: 'Visit Proton VPN',
  logoImage: '/logos/protonvpn.png',
  badgeText: 'Proton VPN',
  seoTitle: 'Proton VPN Discount Code 2026 | 70% Off Proton VPN',
  seoDescription:
    'Looking for a Proton VPN discount code in 2026? Our 70% off Proton VPN offer is applied through our link, so there is no manual code to enter at checkout. A useful travel VPN for public, hotel, airport and cruise WiFi, with a 30-day money-back guarantee.',
  heroHeading: 'Proton VPN Discount',
  heroTagline:
    'Proton VPN helps protect your privacy when travelling, especially on public WiFi in hotels, airports, cafes and cruise ships. Use our link to get 70% off, with a 30-day money-back guarantee.',
  intro:
    'When we travel, we are constantly connecting to public WiFi, from hotels and airports to cafes, trains and cruise ships. That is useful when you need to check emails, upload content, do online banking or just scroll, but public WiFi is not always the most secure place to be.',
  seoIntro: [
    'Looking for a Proton VPN discount code in 2026? Our 70% off Proton VPN offer is applied through our link, so there is no manual code to enter at checkout. Just click through using our link and check the final price before signing up.',
    'Whether you are after a Proton VPN promo code, voucher code or the latest deal, there is nothing to type in by hand. A VPN for travel can be handy for public WiFi protection, whether that is a VPN for hotel WiFi, a VPN for airport WiFi or a VPN for cruise WiFi, and our link includes a 30-day money-back guarantee.',
  ],
  whatItIs: [
    'Proton VPN creates a secure, encrypted connection between your device and the internet, helping protect what you are doing online from people on the same network. It can also help hide your IP address and reduce tracking, which makes it a useful tool to have on your phone, laptop or tablet while travelling.',
    'We like Proton VPN because it is built around privacy, with a strict no-logs policy and a privacy-focused setup based in Switzerland. It is one of those travel tools you might not think about until you are on hotel, airport or cruise WiFi, but it is worth having ready before you need it.',
  ],
  whyUseful: [
    'When travelling, we regularly connect to public WiFi in hotels, airports, cafes, trains and on cruise ships. Public WiFi can be less secure than your connection at home, so having a VPN ready can add a layer of privacy when you are checking emails, banking or signing into accounts.',
    'Proton VPN can also help hide your IP address and reduce tracking, which is useful when you want a bit more online privacy while travelling. It is the kind of tool that is worth setting up before a trip rather than once you are already connected to an unfamiliar network.',
  ],
  bestFor: [
    'Travellers using public WiFi',
    'Hotel, airport and cruise WiFi',
    'People who want more online privacy while travelling',
    'Anyone checking emails, banking or accounts on the road',
    'Creators and remote workers who work online while travelling',
  ],
  howToUseSteps: [
    'Click through to Proton VPN using our link.',
    'Choose the Proton VPN plan that suits you.',
    'The 70% discount should be available through our link.',
    'Check the final price and terms before signing up.',
    'Remember there is a 30-day money-back guarantee.',
  ],
  faqs: [
    {
      question: 'Do I need a Proton VPN discount code?',
      answer:
        'In this case, no manual code is needed. Our 70% off Proton VPN discount is applied through our link, so just click through and check the final price before signing up.',
    },
    {
      question: 'What is Proton VPN?',
      answer:
        'Proton VPN is a VPN service that creates a secure, encrypted connection between your device and the internet. It can help protect what you are doing online from others on the same network, help hide your IP address and reduce tracking.',
    },
    {
      question: 'Why use a VPN when travelling?',
      answer:
        'When travelling, you often connect to public WiFi, which can be less secure than your home network. A VPN can add a layer of privacy when you are checking emails, banking or signing into accounts while away.',
    },
    {
      question: 'Is Proton VPN useful on hotel, airport or cruise WiFi?',
      answer:
        'Yes. Hotel, airport and cruise WiFi are all shared, public networks, so a VPN can be a useful tool to have ready when you connect to them while travelling.',
    },
    {
      question: 'Does Proton VPN hide my IP address?',
      answer:
        'Proton VPN can help hide your IP address and reduce tracking. No VPN makes you completely anonymous, but it can add privacy when you are online while travelling.',
    },
    {
      question: 'How do I get the 70% Proton VPN discount?',
      answer:
        'Click through using our Proton VPN link, choose the plan that suits you and the 70% discount should be available through the link. Always check the final price and terms before signing up.',
    },
    {
      question: 'Does Proton VPN have a money-back guarantee?',
      answer:
        'Our Proton VPN link includes a 30-day money-back guarantee. Check the current terms when you sign up, as offers and terms can change.',
    },
  ],
  importantNotes:
    'Public WiFi can be less secure than your home network, and a VPN adds privacy rather than guaranteeing total protection or complete anonymity. The 70% discount is available through our link, along with a 30-day money-back guarantee. Offers and terms can change, so always check the final price and current terms before signing up.',
}

export const simify: BrandPageData = {
  name: 'Simify',
  slug: 'simify',
  affiliateUrl: 'https://simify.com/PASSPORT?c=1',
  offer: '15% off',
  code: 'PASSPORT',
  buttonLabel: 'Visit Simify',
  logoImage: '/logos/simify.png',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana2162.jpg',
    alt: 'Adriana and Dylan exploring a busy city street',
    objectPosition: 'center 45%',
  },
  badgeText: 'Simify',
  seoTitle: 'Simify Discount Code | 15% Off Travel eSIMs',
  seoDescription:
    'Use our Simify discount code PASSPORT for 15% off travel eSIMs. Get mobile data before you fly for holidays, road trips, city breaks and multi-country travel.',
  heroHeading: 'Simify Discount Code',
  heroTagline:
    'Simify offers travel eSIMs that help you get mobile data before you land, so you can stay connected without airport SIM queues or roaming surprises. Use code PASSPORT for 15% off.',
  intro:
    'Simify is a travel eSIM provider that lets you sort your mobile data before you fly. Instead of buying a physical SIM card when you arrive, you can download an eSIM directly to your phone, choose a plan for your destination and get connected shortly after landing.',
  seoIntro: [
    'If you are looking for a Simify discount code or Simify promo code, you can use code PASSPORT to get 15% off a Simify eSIM. It is a travel eSIM that lets you sort mobile data abroad before you fly.',
    'A travel eSIM can be a handy way to get prepaid travel data for holidays, road trips and city breaks. Simify offers an international eSIM that works in many destinations, including options that suit an eSIM for USA, an eSIM for Europe, an eSIM for Asia, an eSIM for Australia and an eSIM for multi-country travel.',
  ],
  whatItIs: [
    'Simify is a travel eSIM provider that lets you sort your mobile data before you fly. Instead of buying a physical SIM card when you arrive, you can download an eSIM directly to your phone, choose a plan for your destination and get connected shortly after landing.',
    'With Simify, you can manage your eSIM through their app, purchase a plan for your destination and install the eSIM before you travel. When you land, you switch to the Simify eSIM in your phone settings, turn on data roaming and get connected. Simify works in over 150 destinations worldwide, with plans starting from under two dollars a day, plus unlimited data options and global plans for travelling between countries. Everything is prepaid, so you can avoid surprise roaming charges when you get home.',
  ],
  whyUseful: [
    'We find Simify useful because it removes a lot of travel friction. There is no need to queue for an airport SIM card, swap tiny plastic SIMs or hunt for a local phone shop after a long flight. It is especially useful when you want maps, messages, transport apps, hotel details or emails as soon as you arrive.',
    'Because everything is prepaid, it can help you avoid surprise roaming charges when you get home. The global and multi-country plans can also be handy when a trip involves more than one country, so you are not sorting out a new SIM at every border.',
  ],
  bestFor: [
    'Travellers who want data ready before they land',
    'Trips where you need maps, messages and transport apps straight away',
    'People who want to avoid airport SIM queues',
    'Multi-country trips',
    'Travellers who want prepaid data instead of surprise roaming charges',
  ],
  howToUseSteps: [
    'Click through to Simify using our link.',
    'Choose the eSIM plan for your destination.',
    'Use code PASSPORT at checkout.',
    'Check the final price, coverage and plan details.',
    'Install the eSIM before you travel and follow Simify’s setup instructions.',
  ],
  faqs: [
    {
      question: 'What is Simify?',
      answer:
        'Simify is a travel eSIM provider that lets you buy mobile data for your destination before you fly. You download the eSIM to your phone, choose a plan and get connected shortly after landing.',
    },
    {
      question: 'What is an eSIM?',
      answer:
        'An eSIM is a digital SIM card built into your phone. Instead of inserting a physical SIM, you install a data plan directly on your device, which you can do before you travel.',
    },
    {
      question: 'How do I use the Simify discount code?',
      answer:
        'Click through using our link, choose your eSIM plan and enter code PASSPORT at checkout for 15% off. Always check the final price, coverage and plan details before buying.',
    },
    {
      question: 'Does Simify work worldwide?',
      answer:
        'Simify works in over 150 destinations worldwide and offers global plans. Coverage varies by destination, so check that your destination is covered before purchasing.',
    },
    {
      question: 'Can I use Simify for multi-country trips?',
      answer:
        'Yes. Simify offers global and multi-country plans, which can be useful if you are travelling between countries on one trip. Check the plan details to make sure it covers everywhere you are going.',
    },
    {
      question: 'Do I need an unlocked phone for Simify?',
      answer:
        'You generally need an eSIM-compatible and unlocked phone to use a travel eSIM. Check your device compatibility before buying an eSIM.',
    },
    {
      question: 'Should I install my eSIM before I fly?',
      answer:
        'It is usually easiest to install the eSIM before you travel while you still have your home connection, then switch to it and turn on data roaming once you land. Follow Simify’s setup instructions.',
    },
  ],
  importantNotes:
    'Check your device compatibility before buying an eSIM, as you generally need an eSIM-compatible, unlocked phone. Coverage, speeds and plans vary, and not every plan is unlimited, so check destination coverage, plan details and the final price before purchasing. Offers and terms can change.',
}

export const wild: BrandPageData = {
  name: 'Wild',
  slug: 'wild',
  affiliateUrl: 'https://shopwildrefill.com/PASSPORTS',
  offer: '20% off Wild',
  code: 'PASSPORTS',
  buttonLabel: 'Visit Wild',
  logoImage: '/logos/wild.png',
  badgeText: 'Wild',
  seoTitle: 'Wild Discount Code | 20% Off Refillable Deodorant',
  seoDescription:
    'Use our Wild discount code PASSPORTS for 20% off refillable deodorant and personal care products through 2Passports1Dream.',
  heroHeading: 'Wild Discount Code',
  heroTagline:
    'Refillable personal care, including natural deodorant. Use our code PASSPORTS for 20% off Wild through our link.',
  intro:
    'Wild is a refillable personal care brand best known for its reusable deodorant cases and plastic-free refills. It is a useful option if you want to make a simple everyday swap without having to completely change your routine.',
  seoIntro: [
    'Looking for a Wild discount code or Wild promo code? Use our code PASSPORTS through our link for 20% off Wild, including refillable deodorant and other personal care products.',
    'Whether you want a Wild deodorant discount code, a Wild refill discount or just to try refillable deodorant for the first time, our code PASSPORTS applies the offer at checkout. Always check the final price before ordering.',
  ],
  whatItIs: [
    'Wild makes refillable personal care products, including natural deodorant. The idea is simple: you buy a reusable case once, then top it up with plastic-free refills rather than buying a brand new plastic deodorant each time.',
    'Alongside natural deodorant, Wild offers a range of scents and other personal care items, so you can choose the options that suit you and swap refills as you go.',
  ],
  whyUseful: [
    'We like that Wild is easy to travel with, simple to use and feels like a more sustainable alternative to buying a new plastic deodorant every time. You keep the case, replace the refill and choose the scents that suit you.',
    'For travel, a tidy and refillable toiletry can be handy. It is a small everyday swap rather than a big change to your routine, which makes it easy to stick with.',
  ],
  bestFor: [
    'People who want a refillable deodorant option',
    'Travellers who want a tidy everyday toiletry',
    'Anyone trying to reduce single-use plastic',
    'People who like choosing different scents',
    'Simple everyday swaps',
  ],
  howToUseSteps: [
    'Click through to Wild using our link.',
    'Choose your products or starter pack.',
    'Use code PASSPORTS at checkout.',
    'Check the final price and terms before ordering.',
  ],
  faqs: [
    {
      question: 'What is the Wild discount code?',
      answer:
        'Our Wild discount code is PASSPORTS. Use it at checkout through our link for 20% off Wild. Offers can change, so check the final price before ordering.',
    },
    {
      question: 'How much can I save with the Wild code?',
      answer:
        'The code PASSPORTS gives you 20% off Wild through our link. The exact saving depends on what you buy, so always check the final price at checkout before ordering.',
    },
    {
      question: 'What does Wild sell?',
      answer:
        'Wild makes refillable personal care products, including natural deodorant. You buy a reusable case and top it up with plastic-free refills, and there is a range of scents to choose from.',
    },
    {
      question: 'Is Wild good for travel?',
      answer:
        'Wild is easy to travel with and simple to use, which can make it a tidy everyday toiletry to pack. As with any personal care product, it may not suit everyone, so it is worth seeing whether it works for you.',
    },
    {
      question: 'How do I use the code PASSPORTS?',
      answer:
        'Click through to Wild using our link, choose your products or starter pack, then enter PASSPORTS at checkout. Check the final price and terms before ordering.',
    },
  ],
  importantNotes:
    'Offers can change, so always check the final price, terms and availability before ordering. Personal care products do not suit everyone, so it is worth checking whether Wild works for you.',
}

export const jackery: BrandPageData = {
  name: 'Jackery',
  slug: 'jackery',
  affiliateUrl: 'https://bit.ly/3LLODgf',
  offer: '5% off all products with code 1Dream05',
  code: '1Dream05',
  buttonLabel: 'Visit Jackery',
  secondaryUrl: 'https://amzn.to/4tRIkZL',
  secondaryLabel: 'Buy on Amazon',
  boldCodeInCopy: true,
  logoImage: '/logos/jackery.png',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana6598 2.jpg',
    alt: 'Adriana with a convertible on a road trip',
    objectPosition: 'center 60%',
  },
  badgeText: 'Jackery',
  seoTitle: 'Jackery Discount Code | 5% Off Portable Power Stations',
  seoDescription:
    'Use our Jackery discount code 1Dream05 for 5% off portable power stations, solar generators and Jackery products. Check the final price and terms before ordering.',
  heroHeading: 'Jackery Discount Code',
  heroVideoId: 'baxHhOHe2Xw',
  heroTagline:
    'Portable power stations and solar generators for travel, camping and filming days. Use our code 1Dream05 for 5% off Jackery products through our link.',
  videosHeading: 'Watch our Jackery features',
  videosIntro:
    'Our ads featured Jackery, including the Jackery Explorer 1000 v2. Here are a few of those features.',
  videos: [
    { id: 'e2Qb6GzUju0', placement: 'afterWhatItIs', caption: 'A look at how we featured Jackery.' },
    { id: '6CIy2QnzNBM', placement: 'afterHowToUse', caption: 'Jackery while filming and travelling.' },
    { id: 'HhdsWx4anuw', placement: 'afterFaqs' },
  ],
  productRangesHeading: 'Other popular Jackery products to look at',
  productRangesIntro:
    'Jackery has a wider range than just the Explorer 1000 v2. If you are comparing portable power stations, it is worth looking at the smaller Explorer models for lighter trips, the mid-size Explorer range for camping, road trips and filming days, and the larger Jackery options for more serious backup power. Our code 1Dream05 can be used sitewide, so it is not limited to the Jackery Explorer 1000 v2.',
  productRanges: [
    {
      title: 'Compact and lighter options',
      items: [
        { name: 'Explorer 100 Plus', description: 'A very compact option for topping up phones and small devices on the go.' },
        { name: 'Explorer 300D', description: 'A small, portable choice for short trips and lighter charging needs.' },
        { name: 'Explorer 300 v2', description: 'A compact power station for day trips and keeping essentials charged.' },
        { name: 'Explorer 600 v2', description: 'A step up in size while staying easy to carry for travel.' },
      ],
    },
    {
      title: 'Road trip, camping and creator-friendly options',
      items: [
        { name: 'Explorer 1000 v2', description: 'Our featured model, a popular mid-size pick for camping, road trips and filming days.', linked: true },
        { name: 'Explorer 1500 v2', description: 'A larger mid-size option for longer trips and more devices.' },
        { name: 'Explorer 1500 Ultra', description: 'A higher-capacity choice for creators and longer time off-grid.' },
      ],
    },
    {
      title: 'Bigger backup power options',
      items: [
        { name: 'Explorer 2000 v2', description: 'A larger option for van life and more demanding power needs.', linked: true },
        { name: 'Explorer 3000 v2 and HomePower 3000', description: 'Bigger options aimed at more serious backup power and home use.' },
      ],
    },
    {
      title: 'Solar and bundles',
      items: [
        { name: 'SolarSaga 200W', description: 'A foldable solar panel for recharging from the sun while away from sockets.' },
        { name: 'SolarSaga 100 range', description: 'Smaller, lighter solar panels in the SolarSaga 100 line-up.' },
        { name: 'Jackery solar generator bundles', description: 'Power station and solar panel bundles for off-grid charging.', linked: true },
      ],
    },
  ],
  intro:
    'Jackery makes portable power stations, solar generators and power solutions for travel, camping, road trips, van life and everyday backup power. Our ad was for the [[Jackery Explorer 1000 v2]], but our code can be used sitewide across Jackery products.',
  seoIntro: [
    'Looking for a Jackery discount code or Jackery promo code? Use our code 1Dream05 through our link for 5% off Jackery products, including the Jackery Explorer 1000 v2 and the wider range of Jackery portable power stations and solar generators.',
    'Whether you want a portable power station discount, a solar generator discount or a power station for travel, our code 1Dream05 applies sitewide where eligible. Offers can change, so check the final price and terms before ordering.',
  ],
  whatItIs: [
    'Jackery makes portable power stations, solar generators and related power solutions. They are designed to give you power away from mains sockets, which can be useful for road trips, camping, van life and filming days.',
    'Our ad featured the [[Jackery Explorer 1000 v2 portable power station]], but the code 1Dream05 is not limited to that model. It can be used sitewide across Jackery products, so you can choose whichever option suits you.',
  ],
  whyUseful: [
    'We find Jackery useful because portable power can make a big difference when you are travelling, filming, camping or spending time away from easy plug sockets. It can help keep cameras, phones, laptops, drones and other essentials charged when you are on the move.',
    'For creators travelling with camera gear, having backup power on hand can take some of the worry out of a long filming day. It is one of those tools that quietly makes travel days run a little more smoothly.',
  ],
  bestFor: [
    'Road trips',
    'Camping',
    'Van life',
    'Filming days',
    'Creators travelling with camera gear',
    'Keeping phones, laptops, drones and essentials charged',
    'Backup power while travelling',
  ],
  howToUseSteps: [
    'Click through to Jackery using our link.',
    'Choose the Jackery product that suits you.',
    'Use code 1Dream05 at checkout.',
    'Check the final price and terms before ordering.',
  ],
  faqs: [
    {
      question: 'What is the Jackery discount code?',
      answer:
        'Our Jackery discount code is 1Dream05. Use it at checkout through our link for 5% off Jackery products. Offers can change, so check the final price and terms before ordering.',
    },
    {
      question: 'How much can I save with the Jackery code?',
      answer:
        'The code 1Dream05 gives you 5% off Jackery products through our link. The exact saving depends on what you buy, so always check the final price at checkout before ordering.',
    },
    {
      question: 'Does the code work only on the Jackery Explorer 1000 v2?',
      answer:
        'No. Our ad featured the Jackery Explorer 1000 v2, but the code 1Dream05 can be used sitewide across Jackery products where eligible, so you are not limited to that one model.',
    },
    {
      question: 'Can I buy Jackery on Amazon?',
      answer:
        'Yes, Jackery products are also available on Amazon, and we include an Amazon link on this page as a secondary option. Discounts and pricing can differ between Jackery and Amazon, so check the final price before ordering.',
    },
    {
      question: 'What is Jackery useful for when travelling?',
      answer:
        'Jackery portable power can be useful for road trips, camping, van life and filming days, helping keep cameras, phones, laptops, drones and other essentials charged when you are away from easy plug sockets.',
    },
  ],
  importantNotes:
    'Our ad featured the Jackery Explorer 1000 v2, but the code 1Dream05 can be used sitewide across Jackery products. Offers can change, so always check the final price, terms and availability before ordering.',
}

export const betterhelp: BrandPageData = {
  name: 'BetterHelp',
  slug: 'betterhelp',
  affiliateUrl: 'https://betterhelp.com/2passports1dream',
  offer: '10% off first month',
  code: null,
  buttonLabel: 'Visit BetterHelp',
  logoImage: '/logos/betterhelp.png',
  badgeText: 'BetterHelp',
  seoTitle: 'BetterHelp Discount Code 2026: 10% Off | 2Passports1Dream',
  seoDescription:
    'Get 10% off your first month with our BetterHelp offer for 2026. BetterHelp is an online therapy platform, and the discount is applied through our 2Passports1Dream link. BetterHelp is a paid partner.',
  heroHeading: 'BetterHelp Discount',
  heroTagline:
    'BetterHelp is an online therapy platform. Through our link you can get 10% off your first month. BetterHelp is a paid partner of ours.',
  intro:
    'If you have been thinking about giving therapy a try, an online option can make it easier to fit around a busy or travelling lifestyle. BetterHelp is an online therapy platform, and through our link you can get 10% off your first month.',
  seoIntro: [
    'Looking for a BetterHelp discount for 2026? Our BetterHelp offer gives 10% off your first month and is applied through our 2Passports1Dream link, so there is no separate code to type in by hand.',
    'BetterHelp is a paid partner of ours. We only share the offer because an online, remote approach to therapy can suit people who travel often or prefer appointments from home.',
  ],
  whatItIs: [
    'BetterHelp is an online therapy platform that connects you with licensed therapists. Sessions happen remotely, so you can access support from wherever you are rather than travelling to an in-person appointment.',
    'Because everything is arranged online, it can be a convenient option for people who move around a lot, work from different places or simply prefer remote appointments.',
  ],
  whyUseful: [
    'For anyone who travels frequently, keeping up with regular appointments in one fixed location can be difficult. An online platform means you can arrange sessions around your schedule and location.',
    'Some people also feel more comfortable talking from their own space. Being able to connect remotely removes some of the practical barriers that can get in the way of starting.',
  ],
  bestFor: [
    'People who travel often and want appointments they can access remotely',
    'Anyone who prefers remote sessions over in-person visits',
    'People curious about trying therapy for the first time',
    'Those who want to fit sessions around a changing schedule',
  ],
  howToUseSteps: [
    'Click our BetterHelp link to visit their website.',
    'Answer the questions to get started and choose a plan.',
    'The 10% off your first month should be applied through our link.',
    'Check the current price and terms before signing up.',
  ],
  faqs: [
    {
      question: 'Do I need a BetterHelp discount code?',
      answer:
        'No manual code is needed. The 10% off your first month is applied through our link, so just click through and check the current price before signing up.',
    },
    {
      question: 'Is BetterHelp a paid partner?',
      answer:
        'Yes. BetterHelp is a paid partner of ours, which means we may be compensated when people sign up through our link. We only share offers we are comfortable putting our name to.',
    },
    {
      question: 'Why might online therapy suit travellers?',
      answer:
        'Because sessions are remote, you can access them from different places rather than committing to one fixed location, which can be helpful if you travel often or prefer appointments from home.',
    },
  ],
  importantNotes:
    'BetterHelp is a paid partner of ours. BetterHelp is an online therapy platform, and this is not a substitute for emergency or crisis care. Offers and eligibility can change, so always check the current price and terms before signing up.',
}

export const coveron: BrandPageData = {
  name: 'Coveron',
  slug: 'coveron',
  affiliateUrl: 'https://coveron.com/dream',
  offer: '68% off',
  code: 'DREAM',
  buttonLabel: 'Get 68% Off Coveron',
  logoImage: '/logos/coveron.png',
  badgeText: 'Coveron',
  seoTitle: 'Coveron Discount Code 2026 | 68% Off in December',
  seoDescription:
    'Get 68% off Coveron this December with code DREAM. Use our Coveron discount link and code to save on scam protection.',
  heroEyebrow: 'Exclusive December Offer',
  heroHeading: 'Coveron Discount Code',
  heroHeadingAccent: 'Get 68% Off',
  heroCompact: true,
  heroVideoId: 'a4U0kiD6TCk',
  heroVideoTitle: 'Watch our Coveron video',
  heroVideoCaption: 'Watch us explain how Coveron works',
  videosHeading: 'More about Coveron',
  videos: [{ id: 'rzbouDEZyC4', placement: 'afterHowToUse' }],
  heroEyebrowFirst: true,
  centerCodeCard: true,
  heroTagline:
    'Protect yourself from online scams and save 68% on Coveron this December with our code DREAM.',
  intro:
    'Staying safe online matters more than ever when you are travelling and relying on lots of accounts and services. Coveron is a digital protection service focused on helping you stay safer from online scams, and this December you can get 68% off with our code DREAM.',
  seoIntro: [
    'Looking for a Coveron discount code or promo code for December 2026? Use our code DREAM through our Coveron link to get 68% off.',
    'Coveron is aimed at online safety and scam protection, which can be reassuring when so much of travel now runs through online accounts, bookings and payments.',
  ],
  whatItIs: [
    'Coveron is a digital protection service focused on helping people stay safer from online scams. It is aimed at the kind of online safety concerns that come with using lots of accounts and services.',
    'We are keeping this description general on purpose, so we do not overstate specific features. It is best to check Coveron directly for exactly what is included before signing up.',
  ],
  whyUseful: [
    'When you travel you tend to use more online services than usual, from bookings and payments to logging into accounts on unfamiliar networks. That can make digital protection feel more relevant.',
    'Having a service focused on scam protection can be reassuring, particularly if you are managing money, travel plans and personal accounts while away from home.',
  ],
  bestFor: [
    'People who use lots of online accounts and services',
    'Travellers who book and pay for things online while away',
    'Anyone who wants extra reassurance around online scams',
    'People who want to take online safety more seriously',
  ],
  howToUseSteps: [
    'Click our Coveron link to visit their website.',
    'Enter code DREAM where prompted.',
    'Check that the 68% discount has been applied.',
    'Check the current price and terms before signing up.',
  ],
  faqs: [
    {
      question: 'What is the Coveron discount code?',
      answer:
        'The code is DREAM. Use it through our Coveron link to get 68% off in December 2026.',
    },
    {
      question: 'Is the Coveron offer limited?',
      answer:
        'Yes. The 68% off is a December 2026 promotion and may be time-limited. The offer can change or end at any time, so check the latest terms on Coveron before purchasing.',
    },
    {
      question: 'How is Coveron relevant to travel?',
      answer:
        'While travelling you often rely on more online accounts, bookings and payments than usual, so a service focused on online safety and scam protection can be useful.',
    },
  ],
  importantNotes:
    'The 68% off is a December 2026 promotion and may be time-limited. The offer can change or end at any time, so check the latest terms on Coveron before purchasing.',
}

export const fitnexaSomnipods3: BrandPageData = {
  name: 'Fitnexa SomniPods 3',
  slug: 'fitnexa-somnipods-3',
  affiliateUrl: 'https://go.fitnexa.com/BsH8X7',
  offer: '$10 off',
  code: null,
  buttonLabel: 'Shop SomniPods 3',
  logoImage: '/logos/fitnexa.jpeg',
  badgeText: 'Fitnexa',
  seoTitle: 'Fitnexa SomniPods 3 Discount 2026: $10 Off | 2Passports1Dream',
  seoDescription:
    'Get $10 off the Fitnexa SomniPods 3 in 2026 through our 2Passports1Dream link. The SomniPods 3 are a compact, sleep-focused audio product. No code needed, the discount is applied through the link.',
  heroHeading: 'Fitnexa SomniPods 3 Discount',
  heroTagline:
    'The Fitnexa SomniPods 3 are a compact, sleep-focused audio product. Get $10 off through our link. No code needed.',
  intro:
    'A compact sleep and audio product can be a handy thing to pack when you travel. The Fitnexa SomniPods 3 are a sleep-focused audio product, and you can get $10 off through our link, with no code needed.',
  seoIntro: [
    'Looking for a Fitnexa SomniPods 3 discount for 2026? Our link applies $10 off, so there is no separate code to enter at checkout.',
    'We are keeping the description factual on purpose. The SomniPods 3 are positioned as a sleep-focused audio product, and it is best to check Fitnexa directly for the full details before buying.',
  ],
  whatItIs: [
    'The SomniPods 3 are a Fitnexa product positioned as a compact, sleep-focused audio product. We are describing them cautiously rather than listing specifications, so it is worth checking Fitnexa directly for the full details.',
    'As a small, sleep-focused item, they fall into the same broad category as other travel sleep aids we share, where the appeal is being compact and easy to pack.',
  ],
  whyUseful: [
    'Sleep on the road can be tricky, whether that is on a flight, in a bright hotel room or when your routine is out of step. A compact sleep and audio product can be a useful thing to have to hand.',
    'Anything that packs small and helps you wind down can be handy on travel days, when space in your bag and good rest both matter.',
  ],
  bestFor: [
    'Travel days and long flights',
    'People who like a compact sleep or audio aid',
    'Anyone trying to keep a wind-down routine while away',
    'Packing light without leaving comfort behind',
  ],
  howToUseSteps: [
    'Click our SomniPods 3 link to visit the product.',
    'The $10 discount is applied through the link, so no code is needed.',
    'Add the SomniPods 3 to your basket.',
    'Check the final price before completing your order.',
  ],
  faqs: [
    {
      question: 'Do I need a code for the SomniPods 3 discount?',
      answer:
        'No code is needed. The $10 discount is applied through our link, so just click through and check the final price at checkout.',
    },
    {
      question: 'What are the SomniPods 3?',
      answer:
        'They are a Fitnexa product positioned as a compact, sleep-focused audio product. We keep the description cautious, so it is best to check Fitnexa directly for the full details.',
    },
    {
      question: 'Why might they suit travellers?',
      answer:
        'A compact sleep and audio product can be handy on travel days, such as when you are trying to rest on a flight or in an unfamiliar room.',
    },
  ],
  importantNotes:
    'No code is needed. The $10 discount is applied through our link. Offers can change, so always check the final price and product details before ordering.',
}

export const brevo: BrandPageData = {
  name: 'Brevo',
  slug: 'brevo',
  affiliateUrl:
    'https://www.brevo.com/partners/adriana/?utm_medium=partnership&utm_source=adriana&utm_campaign=youtube',
  offer: '50% off for 3 months',
  code: 'ADRIANA50',
  buttonLabel: 'Visit Brevo',
  logoImage: '/logos/brevo.png',
  badgeText: 'Brevo',
  seoTitle: 'Brevo Discount Code 2026: 50% Off | 2Passports1Dream',
  seoDescription:
    'Use our Brevo discount code ADRIANA50 for 50% off Starter and Standard Plans for the first 3 months in 2026. Brevo is an email marketing and customer communications platform. New paying customers only.',
  heroHeading: 'Brevo Discount Code',
  heroTagline:
    'Brevo is an email marketing and customer communications platform. Use code ADRIANA50 for 50% off Starter and Standard Plans for the first 3 months. New paying customers only.',
  intro:
    'If you run a channel, shop or small business, staying in touch with your audience by email can be genuinely useful. Brevo is a platform for email marketing and customer communications, and code ADRIANA50 gives 50% off Starter and Standard Plans for the first 3 months, for new paying customers only.',
  seoIntro: [
    'Looking for a Brevo discount code or promo code for 2026? Use code ADRIANA50 to save 50% on Brevo Starter and Standard Plans for the first 3 months. New paying customers only.',
    'Brevo is aimed at email marketing and customer communications, which can be useful for creators, small businesses and online businesses that want to keep in touch with their audience.',
  ],
  whatItIs: [
    'Brevo is a platform for email marketing and customer communications. It is used to send emails to your audience or customers and to manage the communications side of a small business or online business.',
    'We are keeping the description to what is well established rather than listing every feature, so it is worth checking Brevo directly to see exactly what the Starter and Standard Plans include.',
  ],
  whyUseful: [
    'For creators and small businesses, email is one of the more direct ways to reach the people who already follow you, without relying entirely on social platforms.',
    'Having your email marketing and customer communications in one place can make a growing channel or shop easier to manage, especially when you are busy travelling or filming.',
  ],
  bestFor: [
    'Creators building an email list',
    'Small businesses managing customer communications',
    'Online businesses sending regular emails',
    'Anyone wanting email marketing in one place',
  ],
  howToUseSteps: [
    'Click our Brevo link to visit their website.',
    'Sign up as a new paying customer and choose a Starter or Standard Plan.',
    'Enter code ADRIANA50 to get 50% off for the first 3 months.',
    'Check the current price and terms before signing up.',
  ],
  faqs: [
    {
      question: 'What is the Brevo discount code?',
      answer:
        'The code is ADRIANA50. It gives 50% off Brevo Starter and Standard Plans for the first 3 months, for new paying customers only.',
    },
    {
      question: 'Who is eligible for the Brevo offer?',
      answer:
        'The offer applies to new paying customers only, on the Starter and Standard Plans. Always check the current terms before signing up.',
    },
    {
      question: 'Who might Brevo suit?',
      answer:
        'Brevo can be useful for creators, small businesses and online businesses that want to handle email marketing and customer communications in one place.',
    },
  ],
  importantNotes:
    'Code ADRIANA50 gives 50% off Starter and Standard Plans for the first 3 months, for new paying customers only. Offers and eligibility can change, so always check the current terms before signing up.',
}

export const ag1: BrandPageData = {
  name: 'AG1',
  slug: 'ag1',
  affiliateUrl: 'https://drinkag1.com/2passports1dream',
  offer: 'Extra 20% off',
  code: null,
  buttonLabel: 'Visit AG1',
  logoImage: '/logos/ag1.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana0234.jpg',
    alt: 'Adriana and Dylan starting the day with a coffee',
    objectPosition: 'center 45%',
  },
  badgeText: 'AG1',
  seoTitle: 'AG1 Discount 2026: Extra 20% Off | 2Passports1Dream',
  seoDescription:
    'Get an extra 20% off your first AG1 subscription order in 2026 through our 2Passports1Dream link. AG1 is a daily greens and nutritional supplement. Limited-time offer, no code needed.',
  heroHeading: 'AG1 Discount',
  heroTagline:
    'AG1 is a daily greens and nutritional supplement drink. Through our link you can save an extra 20% on your first subscription order, for a limited time. No code needed.',
  intro:
    'A simple daily routine can be easier to keep up when you are travelling. AG1 is a daily greens and nutritional supplement, and through our link you can save an extra 20% on your first subscription order, for a limited time, with no code needed.',
  seoIntro: [
    'Looking for an AG1 discount for 2026? Our link applies an extra 20% off your first subscription order, so there is no separate code to type in at checkout. This is a limited-time offer.',
    'AG1 is described neutrally here as a daily greens and nutritional supplement product. It is best to check AG1 directly for the full product details before subscribing.',
  ],
  whatItIs: [
    'AG1 is a daily greens and nutritional supplement drink, taken as part of a daily routine. We are describing it neutrally rather than making any claims about what it does.',
    'It is best to check AG1 directly for the full ingredient and product information so you can decide whether it suits you.',
  ],
  whyUseful: [
    'Some travellers like the convenience of a simple daily routine they can keep up while away from home, and a single daily step can be easy to stick to on the move.',
    'When routines are otherwise all over the place on a trip, some people find having one small consistent habit helpful. What matters most is whether it fits your own preferences.',
  ],
  bestFor: [
    'People who like a simple daily routine while travelling',
    'Anyone who values convenience on the move',
    'Those who prefer keeping habits simple on the road',
    'People curious to try AG1 on their first order',
  ],
  howToUseSteps: [
    'Click our AG1 link to visit their website.',
    'Choose a first subscription order.',
    'The extra 20% off is applied through our link, so no code is needed.',
    'Check the current price and terms before subscribing.',
  ],
  faqs: [
    {
      question: 'Do I need an AG1 discount code?',
      answer:
        'No code is needed. The extra 20% off your first subscription order is applied through our link, so just click through and check the price before subscribing.',
    },
    {
      question: 'Is the AG1 offer limited?',
      answer:
        'Yes, this is a limited-time offer for an extra 20% off your first subscription order. Always check the current price and terms before subscribing.',
    },
    {
      question: 'What is AG1?',
      answer:
        'AG1 is a daily greens and nutritional supplement drink. We describe it neutrally, so it is best to check AG1 directly for the full product details.',
    },
  ],
  importantNotes:
    'No code is needed. The extra 20% off applies to your first subscription order and is a limited-time offer. Offers and terms can change, so always check the current details before subscribing.',
}

export const incogni: BrandPageData = {
  name: 'Incogni',
  slug: 'incogni',
  affiliateUrl: 'https://incogni.com/2passports',
  offer: '60% off',
  code: '2PASSPORTS',
  buttonLabel: 'Get 60% off Incogni',
  logoImage: '/logos/incogni.png',
  badgeText: 'Incogni',
  boldCodeInCopy: true,
  seoTitle: 'Incogni Discount Code 2026: 60% Off | 2Passports1Dream',
  seoDescription:
    'Get 60% off Incogni in 2026 with code 2PASSPORTS. Learn how Incogni helps remove personal information from data brokers and reduce unwanted exposure online.',
  heroHeading: 'Incogni Discount Code',
  heroTagline:
    'Incogni is a personal data removal service built to remove your personal information from data brokers and people-search websites. Use coupon code 2PASSPORTS at checkout to get an exclusive 60% discount on Incogni.',
  intro:
    'Most of us have personal details sitting on websites we have never visited. Data brokers and people-search sites collect information such as names, addresses, phone numbers and email addresses, then package it up for anyone willing to pay or search. Incogni is designed to handle the removal requests for you rather than leaving you to contact each company yourself.',
  seoIntro: [
    'Looking for an Incogni discount code in 2026? Use our Incogni coupon code 2PASSPORTS at checkout for 60% off. The same code works whether you are searching for an Incogni promo code 2026, an Incogni voucher or simply the current Incogni 60% off deal.',
    'Incogni is a personal data removal service that sends removal requests to data brokers and people-search sites on your behalf. It aims to make your personal details harder to find online, which can help reduce the exposure that feeds spam calls, spam emails and scam targeting.',
  ],
  whatItIs: [
    'Incogni is a personal data removal service designed to help people remove their personal information from data brokers and people-search websites. Once you have created a profile and authorised it to act on your behalf, it contacts covered companies and asks them to delete the data they hold about you.',
    'It is built around automation. Rather than working through removal forms site by site, Incogni sends the requests, resends them where needed and reports progress back to you through a dashboard, so you can see what has been requested and what has been actioned.',
  ],
  whyUseful: [
    'As travel creators, we have a much bigger online footprint than most people, so services that help reduce how widely personal details are available online are particularly relevant to us. The more your name appears alongside a location, an email address or a phone number, the easier it is for anyone to piece things together.',
    'Removing data from brokers by hand is slow and repetitive work, and the same details often reappear later. Incogni helps automate data removal requests and can repeat them where needed, which is the part most people would never keep on top of manually. It cannot remove everything from the internet, but it aims to make personal details harder to find in the places that trade in them.',
  ],
  bestFor: [
    'Frequent travellers who are often sharing locations and contact details',
    'Creators and other public-facing people',
    'Online business owners',
    'Anyone receiving a lot of spam calls and spam emails',
    'People who would rather their personal information was not so easy to look up',
  ],
  productRangesHeading: 'What Incogni includes',
  productRangesIntro:
    'Incogni publishes the following as part of its service. Features vary by plan, so check what is included on the plan you choose before signing up.',
  productRanges: [
    {
      title: 'Removals',
      items: [
        {
          name: 'Automated removals from 420+ data brokers',
          description:
            'Incogni states that it covers more than 420 data brokers and people-search sites with automated removal requests.',
        },
        {
          name: 'Custom Removals on eligible plans',
          description:
            'An additional 3,000+ sites are covered by the Custom Removals feature, which is available on eligible plans rather than every plan.',
        },
        {
          name: 'Recurring removals',
          description:
            'Removal requests can be resent where data reappears, which matters because listings are often rebuilt over time.',
        },
      ],
    },
    {
      title: 'Tracking and account details',
      items: [
        {
          name: 'Progress dashboard',
          description:
            'A dashboard and progress reports show which requests have been sent and where they have reached.',
        },
        {
          name: 'Multiple personal details',
          description:
            'Support for adding several email addresses, physical addresses and phone numbers, depending on your plan.',
        },
        {
          name: '30-day money-back guarantee',
          description:
            'Incogni advertises a 30-day money-back guarantee. Check the current terms at checkout, as these can change.',
        },
      ],
    },
  ],
  howToUseSteps: [
    'Click through to [[Incogni]] using our link.',
    'Create your Incogni profile with the details you want removed.',
    'Authorise Incogni to send removal requests on your behalf.',
    'Enter code 2PASSPORTS at checkout to get 60% off.',
    'Incogni sends removal requests to covered data brokers and people-search sites, repeats them where needed and tracks progress in your dashboard.',
  ],
  faqs: [
    {
      question: 'What is the Incogni discount code for 2026?',
      answer:
        'Use coupon code 2PASSPORTS at checkout to get an exclusive 60% discount on Incogni. Offer terms and availability may change, so check the final price at checkout.',
    },
    {
      question: 'What is Incogni?',
      answer:
        'Incogni is a personal data removal service designed to help people remove their personal information from data brokers and people-search websites. It sends removal requests on your behalf and tracks the progress of those requests.',
    },
    {
      question: 'How does Incogni work?',
      answer:
        'You create a profile, authorise Incogni to act on your behalf, and it then sends removal requests to covered data brokers and people-search sites. It can resend requests where needed and reports progress through a dashboard.',
    },
    {
      question: 'Does Incogni remove all of my information from the internet?',
      answer:
        'No. Incogni works with the data brokers and people-search sites it covers, so it aims to make personal details harder to find rather than removing you from the internet entirely. Some information, such as content you or others have published, sits outside that process.',
    },
    {
      question: 'Can Incogni stop spam calls and scams?',
      answer:
        'It cannot promise that. Reducing how widely your contact details are listed may help reduce unwanted contact over time, but no service can guarantee an end to spam calls, spam emails or scam attempts.',
    },
    {
      question: 'How long does data removal take?',
      answer:
        'Timings depend on each broker and how they handle requests, so removals happen gradually rather than all at once. The dashboard is there so you can follow what has been requested and what has been completed.',
    },
    {
      question: 'Does Incogni have a money-back guarantee?',
      answer:
        'Incogni advertises a 30-day money-back guarantee. Always check the current terms when you sign up, as offers and terms can change.',
    },
  ],
  importantNotes:
    'Use code 2PASSPORTS at checkout. Offer terms and availability may change, so check the final price at checkout. Incogni helps automate data removal requests with the brokers and people-search sites it covers, which can help reduce exposure, but it does not guarantee complete removal from the internet, an end to spam or protection from scams or identity theft. Features differ between plans, so check what your chosen plan includes before signing up.',
}

export const babbel: BrandPageData = {
  name: 'Babbel',
  slug: 'babbel',
  affiliateUrl: 'https://babbel.yt.link/rl5PSpJ',
  offer: '20% off Lifetime',
  code: 'TWOPASSPORTS',
  buttonLabel: 'Get 20% off Babbel',
  logoImage: '/logos/babbel.webp',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana5135.jpg',
    alt: 'Adriana and Dylan together on a winter trip',
    objectPosition: 'center 40%',
  },
  badgeText: 'Babbel',
  boldCodeInCopy: true,
  seoTitle: 'Babbel Discount Code 2026: 20% Off Lifetime | 2Passports1Dream',
  seoDescription:
    'Get 20% off a Babbel Lifetime subscription in 2026 with code TWOPASSPORTS. See how we use Babbel to help Dylan learn Swedish.',
  heroHeading: 'Babbel Discount Code',
  heroTagline:
    'Babbel is a language-learning app built around short lessons and practical, real-world conversation. Get 20% off a Babbel Lifetime subscription with code TWOPASSPORTS.',
  intro:
    'Language learning is one of those things that sits on the to-do list for years until something makes it personal. For us, that something is family. Babbel is the app we use for that, and this page explains what it is, how it works and how to use our Babbel discount code.',
  seoIntro: [
    'Looking for a Babbel discount code in 2026? Use our Babbel coupon code TWOPASSPORTS at checkout for 20% off a Lifetime subscription. The same TWOPASSPORTS Babbel code applies whether you are searching for a Babbel promo code 2026, a Babbel voucher or the current Babbel 20% off deal.',
    'Babbel promotes its courses as a way to start speaking a new language in as little as three weeks, although progress will naturally vary from person to person depending on how often you practise and which language you are learning.',
  ],
  whatItIs: [
    'Babbel is a subscription-based language-learning platform and mobile app designed around practical, real-world conversations. Rather than teaching vocabulary in isolation, its lessons are built around situations you are likely to actually find yourself in, from ordering food and asking directions to everyday conversation, work and travel.',
    'Babbel offers courses in multiple languages, and lessons are generally short, so they are designed to fit into an everyday routine rather than requiring a long study session. Grammar is introduced in context as part of those conversations, which tends to feel less daunting than working through rules on their own.',
  ],
  whyUseful: [
    'This is one we genuinely use. Adriana is Swedish, so Dylan is learning Swedish, and Babbel is part of how he works on it. That makes it a Babbel Swedish course rather than a random language pick, and it is the reason this offer sits on the site at all. We are not going to pretend he is fluent, because learning a language properly takes time, but having short lessons he can do regularly has made it far easier to keep going than the occasional burst of enthusiasm.',
    'Learning a language is also useful for travelling more generally. You do not need to be anywhere near fluent for it to matter. Even basic phrases, a greeting, a thank you, asking for the bill or apologising for your pronunciation, tend to make everyday interactions warmer and the whole trip more enjoyable. People are usually generous when you make the effort, however rough it sounds.',
  ],
  bestFor: [
    'Travellers who want useful everyday phrases before a trip',
    'People learning a partner or family language',
    'Anyone preparing to live or spend longer periods abroad',
    'Beginners who want structured lessons rather than piecing it together alone',
    'People who prefer short lessons to very long study sessions',
  ],
  productRangesHeading: 'How Babbel works',
  productRangesIntro:
    'A quick look at how the lessons are put together. Features and languages can differ between plans, so check what your chosen subscription includes before buying.',
  productRanges: [
    {
      title: 'Lessons and conversation',
      items: [
        {
          name: 'Short lessons',
          description:
            'Lessons are generally short and designed to fit into everyday routines rather than requiring long study sessions.',
        },
        {
          name: 'Practical conversation scenarios',
          description:
            'Courses focus on practical language for real situations such as travel, work and everyday conversation.',
        },
        {
          name: 'Grammar in context',
          description:
            'Grammar is introduced as part of those conversations rather than taught as standalone rules to memorise.',
        },
      ],
    },
    {
      title: 'Practice and review',
      items: [
        {
          name: 'Pronunciation and speaking exercises',
          description:
            'Speaking and pronunciation exercises are available so you are saying the words rather than only reading them.',
        },
        {
          name: 'Review features',
          description:
            'Review exercises help you revisit vocabulary and concepts you have already covered, which is where most of the retention happens.',
        },
        {
          name: 'Multiple languages',
          description:
            'Babbel offers courses in a range of languages. Check which languages your plan covers before subscribing.',
        },
      ],
    },
  ],
  howToUseSteps: [
    'Visit [[Babbel]] through our link.',
    'Choose the eligible Lifetime subscription.',
    'Enter TWOPASSPORTS at checkout.',
    'Check that the 20% discount has been applied before paying.',
  ],
  faqs: [
    {
      question: 'What is the Babbel discount code for 2026?',
      answer:
        'Use code TWOPASSPORTS at checkout to get 20% off a Babbel Lifetime subscription. Offer eligibility and terms may change, so check the final price and subscription details before purchasing.',
    },
    {
      question: 'What does the Babbel Lifetime discount apply to?',
      answer:
        'This particular offer applies to an eligible Lifetime subscription rather than the monthly or annual plans. Check the plan details and what it includes on the Babbel site before paying, as plan contents and eligibility can change.',
    },
    {
      question: 'What is Babbel?',
      answer:
        'Babbel is a subscription-based language-learning platform and app designed around practical, real-world conversations. Lessons are generally short, grammar is taught in context, and there are pronunciation and review exercises alongside the main courses.',
    },
    {
      question: 'Can you really start speaking a new language in three weeks?',
      answer:
        'That is Babbel’s marketing positioning rather than a guaranteed outcome. Babbel promotes its courses as a way to start speaking a new language in as little as three weeks, but progress varies from person to person depending on the language, your starting point and how regularly you practise.',
    },
    {
      question: 'Do you actually use Babbel?',
      answer:
        'Yes. Adriana is Swedish and Dylan is learning Swedish, so Babbel is part of how he practises. It is a tool we use rather than a code we found.',
    },
    {
      question: 'Is Babbel useful for travel?',
      answer:
        'It can be. The courses focus on practical language for situations such as travel and everyday conversation, and even a small number of phrases can make everyday interactions abroad easier and more enjoyable.',
    },
    {
      question: 'Which languages does Babbel offer?',
      answer:
        'Babbel offers courses in a range of languages, including Swedish. Language availability can differ by plan, so check which languages your chosen subscription covers before buying.',
    },
  ],
  importantNotes:
    'Use code TWOPASSPORTS at checkout. Offer eligibility and terms may change, so check the final price and subscription details before purchasing. Babbel is a learning tool rather than a shortcut, so how quickly you progress will depend on the language and how often you practise. Features and languages can differ between plans, so check what is included on the plan you choose.',
}

export const gruns: BrandPageData = {
  name: 'Grüns',
  slug: 'gruns',
  affiliateUrl: 'https://www.gruns.co/pages/vip?snowball=PASSPORTSD66621',
  offer: '55% off',
  code: null,
  buttonLabel: 'Get 55% Off Grüns',
  logoImage: '/logos/gruns.png',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana1708.jpg',
    alt: 'Adriana and Dylan having breakfast while travelling',
    objectPosition: 'center 50%',
  },
  badgeText: 'Grüns',
  seoTitle: 'Grüns Discount Code 2026 | Get 55% Off',
  seoDescription:
    'Get 55% off Grüns through our referral link. See the latest Grüns discount, how the offer works and what is included in Grüns superfood gummies.',
  heroEyebrow: 'Discount',
  heroHeading: 'Grüns Discount: Get 55% Off',
  heroOfferCardLabel: 'Discount applied through our Grüns link',
  heroTagline:
    'Save 55% on Grüns through our referral link. Grüns makes daily superfood gummies containing vitamins, minerals, prebiotic fibre and a blend of fruit, vegetables and other ingredients in individually packed daily servings.',
  intro:
    'Grüns makes superfood gummies that come in individually packed daily servings, which makes them easy to keep in a bag or suitcase. Through our referral link you can currently get 55% off, with no separate code needed.',
  seoIntro: [
    'Looking for a Grüns discount code or promo code? Our current Grüns offer is accessed through our referral link rather than a code. Follow the link to see the 55% off and the purchasing options available.',
    'Grüns runs different promotions depending on how you buy, so the final discount and price are always shown on the Grüns website. Check the offer there before purchasing.',
  ],
  whatItIs: [
    'Grüns makes individually packed superfood gummies designed as a convenient way to add a broad range of nutrients to your daily routine.',
    'According to Grüns, the adult formula contains 60 ingredients, including 21 vitamins and minerals and 6g of prebiotic fibre.',
  ],
  infoSections: [
    {
      heading: 'What is the Grüns discount?',
      paragraphs: [
        'Our Grüns referral link currently gives access to a 55% discount. Follow the link above to see the current offer and purchasing options.',
        'No discount code is needed. The offer is shown on the Grüns landing page when you arrive through our link, and the final discount can change.',
      ],
    },
    {
      heading: 'What is inside Grüns?',
      paragraphs: [
        'Grüns says its formula includes vitamins and minerals, whole fruits and vegetables, prebiotics, adaptogens, herbs, antioxidants and mushrooms. Grüns says its formula is designed to support areas including digestion, energy and general wellness.',
        'Grüns also says its products are third-party tested, including testing for pesticides, heavy metals, contaminants and microbial contaminants. Check the Grüns website for the full ingredient list and nutrition information.',
      ],
      note:
        'Grüns is a dietary supplement. These statements have not been evaluated by the US Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.',
    },
    {
      heading: 'Grüns Low Sugar vs Sugar-Free',
      paragraphs: [
        'Grüns offers both a Low Sugar and a Sugar-Free version of its gummies, so you can choose the one that suits your own preferences.',
        'The Grüns website lists the ingredients and nutrition information for each version, so it is worth comparing them there before you buy.',
      ],
    },
    {
      heading: 'Subscription or one-time purchase',
      paragraphs: [
        'Grüns offers both subscription and one-time purchase options, and the pricing differs between them. The current prices for each are shown on the Grüns website.',
        'Grüns advertises a 30-day money-back guarantee, with return shipping excluded. Check the latest terms on the Grüns website before purchasing.',
      ],
    },
  ],
  whyUsefulHeading: 'Why people may like Grüns',
  whyUseful: [
    'Each daily serving comes individually packed, so there is no measuring and it is easy to take a few packs with you when travelling.',
    'Some people simply prefer a gummy format to powders or capsules. With a broad nutrient blend, Low Sugar and Sugar-Free versions, and subscription or one-time purchase options, there are a few ways to try it.',
  ],
  bestFor: [
    'People who prefer gummies to powders or capsules',
    'Travellers who want individually packed daily servings',
    'Anyone choosing between Low Sugar and Sugar-Free options',
    'People who want to choose a subscription or a one-time purchase',
  ],
  howToUseSteps: [
    'Click our Grüns link to visit their website.',
    'Check the 55% off offer shown on the Grüns landing page.',
    'Choose your version and a subscription or one-time purchase.',
    'Check the latest price and terms before purchasing.',
  ],
  faqs: [
    {
      question: 'What is the Grüns discount?',
      answer:
        'Our Grüns referral link currently gives access to 55% off. The final offer is shown on the Grüns landing page and can change.',
    },
    {
      question: 'Do I need a Grüns discount code?',
      answer:
        'No. Our current offer is accessed through our referral link, so no separate code is required unless the Grüns checkout says otherwise.',
    },
    {
      question: 'What are Grüns gummies?',
      answer:
        'Grüns gummies are individually packed superfood gummies. According to Grüns, the adult formula contains 60 ingredients, including 21 vitamins and minerals and 6g of prebiotic fibre.',
    },
    {
      question: 'Does Grüns offer a subscription?',
      answer:
        'Yes. Grüns offers subscription and one-time purchase options, and the pricing differs between them. Check the Grüns website for current prices.',
    },
    {
      question: 'Does Grüns have a sugar-free option?',
      answer:
        'Yes. Grüns offers a Sugar-Free version as well as a Low Sugar version.',
    },
    {
      question: 'Is Grüns suitable for travel?',
      answer:
        'The daily servings come in individual packs, which makes them easy to carry. If you are flying or crossing borders, check any rules on bringing supplements into your destination.',
    },
  ],
  importantNotes:
    'Offer and subscription pricing can change. Check the Grüns website for the latest price before purchasing. Grüns is a dietary supplement and is not intended to diagnose, treat, cure or prevent any disease.',
}

export const ekster: BrandPageData = {
  name: 'Ekster',
  slug: 'ekster',
  affiliateUrl:
    'https://shareitly.com/click?redirect=http%3A%2F%2Fekster.com%2F2passports&dID=1792747294405&hashId=b44e2d18638a9dfc0988a35095ddeb2277501289d7e18431f62665eb4c835d12ad356e&linkName=ekster.com/2passports',
  offer: 'Up to 60% off + extra 10%',
  code: '2P1D',
  buttonLabel: 'Shop Ekster Holiday Sale',
  logoImage: '/logos/ekster.png',
  badgeText: 'Ekster',
  boldCodeInCopy: true,
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana4315.jpg',
    alt: 'Adriana and Dylan out exploring on a travel day',
    objectPosition: 'center 35%',
  },
  seoTitle: 'Ekster Discount Code 2026 | Extra 10% Off Holiday Sale',
  seoDescription:
    'Get up to 60% off Ekster’s Travel Vacuum Kit Pro during the Holiday Sale, plus an extra 10% with code 2P1D until 24 December 2026.',
  heroHeading: 'Ekster Discount Code: Extra 10% Off',
  heroTagline:
    'Holiday Sale: up to 60% off the Travel Vacuum Kit Pro, plus an extra 10% off with code 2P1D at checkout. The sale runs until 24 December 2026.',
  intro:
    'Ekster makes travel and everyday carry accessories, and we have featured its Travel Vacuum Kit Pro, Wallet Pro and Tracker Card in our content. During the Holiday Sale the Travel Vacuum Kit Pro is up to 60% off, and our code 2P1D gives you an extra 10% off at checkout.',
  seoIntro: [
    'Looking for an Ekster discount code? Shop through our link at [[ekster.com/2passports]] and enter 2P1D at checkout for an extra 10% off, on top of the Holiday Sale pricing.',
    'The two savings are separate. The Holiday Sale itself offers up to 60% off the Travel Vacuum Kit Pro, and 2P1D then takes an extra 10% off at checkout. The final price depends on what is in your basket, so check it at checkout before paying.',
  ],
  whatItIs: [
    'Ekster is a brand that makes travel and everyday carry accessories, including the Travel Vacuum Kit Pro, slim wallets and tracker cards.',
    'The Travel Vacuum Kit Pro is designed to compress clothing so it takes up less room in your bag. Ekster says it can save up to 70% of packing space, and the kit includes a TSA-approved pump that is small enough to fit inside a backpack.',
  ],
  whyUseful: [
    'One thing we have noticed while travelling around America is that luggage space is often more limiting than luggage weight. Extra layers for changing weather, things picked up along the way and filming kit all add up, and a bag can feel full long before it gets heavy. That is why the Travel Vacuum Kit Pro appealed to us.',
    'With the sale running until Christmas Eve, it also works as a gift idea for someone who travels a lot, whether that is the vacuum kit for a regular packer or a slim wallet or tracker card for someone who likes to know where their cards are.',
  ],
  bestFor: [
    'Travellers who run out of bag space before they hit the weight limit',
    'Backpack and hand luggage trips',
    'Longer trips with bulky layers',
    'Anyone who wants a slimmer wallet or a way to track their cards',
    'Christmas gifts for people who travel often',
  ],
  productRangesHeading: 'The Ekster products we have featured',
  productRangesIntro:
    'These are the three Ekster products we have featured in our content. Product details are as described by Ekster, so check the current specifications on the Ekster website before buying.',
  productRanges: [
    {
      title: 'Packing',
      items: [
        {
          name: 'Travel Vacuum Kit Pro',
          description:
            'Compresses clothing to save packing space, with a TSA-approved pump that fits inside a backpack. Ekster says it can save up to 70% of packing space. Up to 60% off in the Holiday Sale.',
          linked: true,
        },
      ],
    },
    {
      title: 'Everyday carry',
      items: [
        {
          name: 'Wallet Pro',
          description: 'A slim wallet that holds up to 14 cards, with RFID protection.',
        },
        {
          name: 'Tracker Card',
          description:
            'A card-shaped tracker that works with Apple Find My or Google Find Hub, with no tracker subscription required.',
        },
      ],
    },
  ],
  howToUseSteps: [
    'Visit [[Ekster]] through our link.',
    'Add the Travel Vacuum Kit Pro or other products to your basket.',
    'Enter 2P1D at checkout for an extra 10% off.',
    'Check the discount has been applied before paying.',
  ],
  faqs: [
    {
      question: 'What is the Ekster discount code?',
      answer:
        'Our Ekster discount code is 2P1D. Enter it at checkout for an extra 10% off.',
    },
    {
      question: 'How much can I save at Ekster?',
      answer:
        'The Holiday Sale offers up to 60% off the Travel Vacuum Kit Pro, and code 2P1D gives an extra 10% off at checkout. These are two separate savings rather than one combined percentage, and the final price depends on your order, so check it at checkout.',
    },
    {
      question: 'When does the Ekster Holiday Sale end?',
      answer: 'The Ekster Holiday Sale runs until 24 December 2026.',
    },
    {
      question: 'Can I use 2P1D on top of the Holiday Sale?',
      answer:
        'Yes. Code 2P1D gives an extra 10% off at checkout in addition to the Holiday Sale pricing. Check the discount has been applied before paying.',
    },
    {
      question: 'How much space does the Travel Vacuum Kit Pro save?',
      answer:
        'Ekster says it can save up to 70% of packing space. How much you save in practice will depend on what you pack.',
    },
  ],
  importantNotes:
    'The Ekster Holiday Sale runs until 24 December 2026. Code 2P1D gives an extra 10% off at checkout, separate from the Holiday Sale pricing, so the two are not a single combined percentage. Products, prices and eligibility can change, so check the final price at checkout before paying.',
}

export const epidemicSound: BrandPageData = {
  name: 'Epidemic Sound',
  slug: 'epidemic-sound',
  affiliateUrl: 'https://www.epidemicsound.com/referral/9gs48y',
  offer: 'Free trial',
  code: null,
  buttonLabel: 'Start Your Epidemic Sound Free Trial',
  logoImage: '/logos/epidemicsound.png',
  badgeText: 'Epidemic Sound',
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana4385.jpg',
    alt: 'Adriana and Dylan watching the sunset at sea',
    objectPosition: 'center 45%',
  },
  seoTitle: 'Epidemic Sound Free Trial 2026 | 2Passports1Dream',
  seoDescription:
    'Try Epidemic Sound through our referral link. We use Epidemic Sound for all the music in our YouTube travel videos.',
  heroEyebrow: 'Free Trial',
  heroHeading: 'Epidemic Sound Free Trial',
  heroOfferCardLabel: 'Free trial through our referral link',
  heroTagline:
    'We use Epidemic Sound for all of the music in our YouTube videos and have done since we started using licensed music on the channel. If you’re creating videos and want to try it for yourself, our referral link gives you access to a free trial.',
  intro:
    'Epidemic Sound is the only music library we have used for the channel. Every track in our YouTube travel videos comes from it, and it is a service we genuinely like using. This page explains what it is, how we use it and how to start a free trial through our referral link.',
  seoIntro: [
    'Looking for an Epidemic Sound discount code? Our current offer is a free trial through our referral link rather than a code, so there is nothing to enter at checkout.',
    'The trial length and plan details are shown on the Epidemic Sound website when you sign up, so check them there before you start.',
  ],
  whatItIs: [
    'Epidemic Sound is a music and sound effects library for creators. You subscribe to a plan and can use tracks from its catalogue in your content, under the terms of that plan.',
    'The catalogue can be searched by genre, mood and more, which makes it easier to find something that fits a particular scene rather than scrolling through endless playlists.',
  ],
  infoSections: [
    {
      heading: 'How we use Epidemic Sound',
      paragraphs: [
        'Every travel video has different moods in it. A road trip montage, a quiet sunset, a busy city at night and a slightly chaotic food stop all need different music, and Epidemic Sound is where we find all of it. Being able to search by mood and genre means we can match the music to the scene rather than settling for whatever is closest.',
        'It also keeps the licensing side of editing simple. The music in our videos all comes from one licensed library, so when we are editing and uploading we are not trying to work out where each track came from.',
      ],
    },
    {
      heading: 'Licensing for creators',
      paragraphs: [
        'Epidemic Sound licenses its music for use in content under the terms of your subscription. Which platforms are covered and what happens to content published while you were subscribed depend on your plan, so read the licence terms for the plan you choose.',
        'A subscription covers music used from the Epidemic Sound catalogue in line with its terms. It is not blanket protection for everything in a video, so other audio and footage still need to be cleared separately.',
      ],
    },
  ],
  whyUseful: [
    'We have never used another music library for the channel, which probably says more than any feature list. It does what we need, and we have stuck with it.',
    'For creators, having a large licensed library in one place saves a lot of time. Whether you are making YouTube videos, short-form clips or travel edits, it is a simple way to find music that fits without piecing tracks together from different sources.',
  ],
  bestFor: [
    'YouTubers who want licensed music for their videos',
    'Travel creators matching music to different scenes and moods',
    'Short-form creators making regular clips',
    'Anyone who wants music and sound effects in one library',
  ],
  howToUseSteps: [
    'Visit [[Epidemic Sound]] through our referral link.',
    'Check the free trial details shown on the sign-up page.',
    'Choose the plan that suits the content you make.',
    'Check the licence terms and how to cancel before the trial ends.',
  ],
  faqs: [
    {
      question: 'Does 2Passports1Dream have an Epidemic Sound free trial?',
      answer:
        'Yes. Our referral link gives you access to an Epidemic Sound free trial. The trial details are shown on the sign-up page, so check them there before starting.',
    },
    {
      question: 'Do you use Epidemic Sound?',
      answer:
        'Yes. We use Epidemic Sound for all of the music in our YouTube videos, and we have never used another music library for the channel.',
    },
    {
      question: 'Is there an Epidemic Sound discount code?',
      answer:
        'Our current offer is a free trial through our referral link rather than a discount code, so there is no code to enter.',
    },
    {
      question: 'What do you use Epidemic Sound for?',
      answer:
        'We use it to find music for our YouTube travel videos, searching by mood and genre so the music fits each scene, from road trip montages to quieter moments.',
    },
    {
      question: 'Does Epidemic Sound stop all copyright claims?',
      answer:
        'Epidemic Sound licenses its own music under the terms of your plan. It does not cover other audio or footage in your videos, so check the licence terms for your plan and the platforms you publish on.',
    },
  ],
  importantNotes:
    'The free trial is offered through our referral link. Trial length, plan pricing and licence terms are set by Epidemic Sound and can change, so check the details on the sign-up page before starting. If you do not want to continue after the trial, check how and when to cancel.',
}

export const airalo: BrandPageData = {
  name: 'Airalo',
  slug: 'airalo',
  affiliateUrl: 'https://try.airalo.com/2passports1dream',
  offer: '$3 off your first eSIM',
  code: '2PASSPORTS',
  buttonLabel: 'Get $3 Off Airalo',
  logoImage: '/logos/airalo.png',
  badgeText: 'Airalo',
  boldCodeInCopy: true,
  linkOfferText: true,
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana5423.jpg',
    alt: 'Adriana and Dylan exploring a city on their travels',
    objectPosition: 'center 70%',
  },
  seoTitle: 'Airalo Discount Code 2026 | $3 Off First eSIM',
  seoDescription:
    'Use Airalo code 2PASSPORTS to get $3 off your first eSIM purchase. See how we use Airalo while travelling.',
  heroHeading: 'Airalo Discount Code: $3 Off Your First eSIM',
  heroTagline:
    'Use code 2PASSPORTS for $3 off your first Airalo eSIM purchase. Airalo is an eSIM app that lets you set up mobile data digitally, so there is no need to hunt for a physical SIM card when you land.',
  intro:
    'One of the first things we usually need when we land somewhere is data for maps, bookings and messages. Airalo lets us set up an eSIM digitally rather than hunting for a physical SIM card at the airport.',
  seoIntro: [
    'Looking for an Airalo discount code? Enter 2PASSPORTS at checkout through our link for [[$3 off your first eSIM]] purchase.',
    'The code is for first purchases only. Check your phone supports eSIMs and compare the plan details before buying.',
  ],
  whatItIs: [
    'Airalo is an eSIM app. An eSIM is a digital SIM that is installed onto a compatible phone, so there is no physical SIM card to swap in or out.',
    'Airalo covers 200+ destinations, with local eSIMs for a single country, regional eSIMs for travelling across several countries and global eSIMs for longer or more varied trips.',
  ],
  infoSections: [
    {
      heading: 'Can I keep my normal number?',
      paragraphs: [
        'Many travellers keep their usual SIM active for calls and texts while using an Airalo eSIM for mobile data. Whether this works for you depends on your phone, your settings and your home network, so check before you travel.',
        'Plans differ, so check the details of the specific eSIM you choose, including the data allowance, how long it is valid for and whether it includes calls or texts.',
      ],
      note:
        'Not every phone supports eSIMs, and some phones need to be unlocked. Check that your device is compatible before buying.',
    },
  ],
  whyUseful: [
    'Arriving somewhere new usually means needing data straight away. Maps to find the hotel, messages to let family know we have landed, booking confirmations and translation apps all rely on it.',
    'Setting up an eSIM digitally means you can usually install it before you travel, rather than queueing for a SIM card at the airport or relying on patchy airport WiFi.',
  ],
  bestFor: [
    'International trips where you want data as soon as you land',
    'Multi-country trips, using a regional eSIM',
    'Maps, messages, booking confirmations and translation apps',
    'Avoiding airport SIM card queues',
  ],
  howToUseSteps: [
    'Check your phone supports eSIMs and is unlocked if needed.',
    'Visit [[Airalo]] through our link and choose a local, regional or global eSIM.',
    'Enter 2PASSPORTS at checkout for [[$3 off your first eSIM]] purchase.',
    'Follow Airalo’s instructions to install the eSIM and turn it on for data when you arrive.',
  ],
  faqs: [
    {
      question: 'What is the Airalo discount code?',
      answer:
        'Our Airalo discount code is 2PASSPORTS. Enter it at checkout for [[$3 off your first eSIM]] purchase.',
    },
    {
      question: 'How much does code 2PASSPORTS save?',
      answer:
        'Code 2PASSPORTS gives $3 off your first Airalo eSIM purchase. Check the discount has been applied at checkout.',
    },
    {
      question: 'What is an eSIM?',
      answer:
        'An eSIM is a digital SIM that is installed onto a compatible phone, so there is no physical SIM card to swap in or out.',
    },
    {
      question: 'Does Airalo work everywhere?',
      answer:
        'Airalo covers 200+ destinations, with local, regional and global eSIMs. Coverage and plans vary by destination, and your phone needs to support eSIMs, so check both before buying.',
    },
    {
      question: 'Can I keep my number while using Airalo?',
      answer:
        'Many travellers keep their usual SIM for calls and texts while using an Airalo eSIM for data, but this depends on your phone, settings and home network, so check before you travel.',
    },
  ],
  importantNotes:
    'Code 2PASSPORTS gives [[$3 off your first eSIM]] purchase only. Not every phone supports eSIMs, and some phones need to be unlocked, so check device compatibility before buying. Plan details, coverage and prices vary by destination and can change, so check them before purchasing.',
}

export const antigravity: BrandPageData = {
  name: 'Antigravity',
  slug: 'antigravity',
  affiliateUrl:
    'https://www.antigravity.tech/campaign/black-friday-deals?utm_medium=KOL&utm_term=PASSPORTS',
  offer: 'Up to 35% off',
  code: 'PASSPORTS',
  buttonLabel: 'Shop Antigravity Black Friday Deals',
  secondaryUrl:
    'https://www.amazon.com/stores/ANTIGRAVITY/page/18758244-0FED-4515-AEA8-04BC5D8D386F?maas=maas_adg_02FA7883DD6D9FE4527B75C691D39B76_afap_abs&ref_=aa_maas&tag=maas',
  secondaryLabel: 'Shop Antigravity on Amazon',
  logoImage: '/logos/antigravity.png',
  badgeText: 'Antigravity',
  boldCodeInCopy: true,
  lifestyleImage: {
    src: '/images/gallery/DylanAdriana8825.jpg',
    alt: 'Dylan standing on a canyon viewpoint on a sunny day',
    objectPosition: 'center 50%',
  },
  seoTitle: 'Antigravity Discount Code 2026 | Up to 35% Off',
  seoDescription:
    'Use our Antigravity link and code PASSPORTS for Black Friday savings of up to 35%, plus limited-time battery offers.',
  heroEyebrow: 'Black Friday Deal',
  heroHeading: 'Antigravity Black Friday Deal: Up to 35% Off',
  heroTagline:
    'Antigravity’s Black Friday sale offers up to 35% off, with savings of up to $700 and a free battery for a limited time. Shop through our link and use code PASSPORTS.',
  intro:
    'Antigravity makes drones, and we have filmed with the Antigravity A1 while travelling and created content around using it. If you have been thinking about a drone for travel filming, the Black Friday sale is a good time to take a look.',
  seoIntro: [
    'Looking for an Antigravity discount code? Use code PASSPORTS through our Black Friday link for savings of up to 35%, or up to $700.',
    'For a limited time, selected bundles also come with a free battery using a separate bundle code, explained further down this page.',
  ],
  whatItIs: [
    'Antigravity is a drone brand, and the Antigravity A1 is the drone we have filmed with on our travels.',
    'Antigravity sells its drones in different bundles, including the Explorer, Standard and Infinity bundles, so it is worth comparing what each one includes before you buy.',
  ],
  infoSections: [
    {
      heading: 'Antigravity Black Friday discount',
      paragraphs: [
        'The Antigravity Black Friday sale offers up to 35% off, with savings of up to $700. Shop through our link and use code PASSPORTS.',
        'There is also a free battery offer on selected bundles for a limited time. Those battery codes are separate from PASSPORTS and only apply to the bundles listed below.',
      ],
      note:
        'No end date has been confirmed for the Black Friday promotion, and the free battery is only available for a limited time, so either could end without notice.',
    },
  ],
  whyUseful: [
    'Drone footage can show the scale of a place in a way that is hard to capture from the ground, whether that is a coastline, a mountain road or a whole city. Filming with the A1 gave us a different perspective on places we were already filming.',
    'For travel, gear has to be practical. Anything you carry all day needs to be easy to pack and quick to set up, otherwise it tends to stay in the bag.',
  ],
  bestFor: [
    'Travel creators who want aerial footage',
    'Scenic destinations, coastlines and road trips',
    'Anyone who has been waiting for a sale to buy a drone',
    'Buyers of the Explorer, Standard or Infinity bundles',
  ],
  productRangesHeading: 'Free battery bundle codes',
  productRangesIntro:
    'For a limited time, Antigravity is offering a free battery with selected bundles. These codes are separate from our main code PASSPORTS and only apply to the bundles listed.',
  productRanges: [
    {
      title: 'Explorer or Standard Bundle',
      items: [
        {
          name: 'Code: SALE26GIFT1',
          description: 'For a free Standard Flight Battery, for a limited time.',
        },
      ],
    },
    {
      title: 'Infinity Bundle',
      items: [
        {
          name: 'Code: SALE26GIFT2',
          description: 'For a free High-Capacity Flight Battery, for a limited time.',
        },
      ],
    },
  ],
  howToUseSteps: [
    'Visit [[Antigravity]] through our Black Friday link.',
    'Choose your drone and bundle.',
    'Enter PASSPORTS at checkout, and the matching battery code if your bundle qualifies.',
    'Check the discount and any free battery have been applied before paying.',
  ],
  faqs: [
    {
      question: 'What is the Antigravity discount code?',
      answer:
        'Our main Antigravity code is PASSPORTS. Use it through our Black Friday link for savings of up to 35%.',
    },
    {
      question: 'How much is the Antigravity Black Friday discount?',
      answer:
        'The Antigravity Black Friday sale offers up to 35% off, with savings of up to $700. The amount you save depends on the product and bundle you choose.',
    },
    {
      question: 'How do the free battery codes work?',
      answer:
        'For a limited time, selected bundles come with a free battery when you use the matching bundle code at checkout. The battery codes are separate from the main code PASSPORTS, so check at checkout how they apply to your order.',
    },
    {
      question: 'Which battery code do I use?',
      answer:
        'Use SALE26GIFT1 with the Explorer or Standard Bundle for a free Standard Flight Battery, or SALE26GIFT2 with the Infinity Bundle for a free High-Capacity Flight Battery.',
    },
    {
      question: 'Can I buy Antigravity on Amazon?',
      answer:
        'Yes, Antigravity has a store on Amazon. Prices and offers on Amazon can differ from the Antigravity website, so compare both before buying.',
    },
  ],
  importantNotes:
    'Code PASSPORTS is the main Black Friday discount code. The free battery codes only apply to the bundles listed and are available for a limited time. No end date has been confirmed for the promotion, so check the final price, what is included and whether the codes apply at checkout before paying. Always check local drone rules before flying.',
}
