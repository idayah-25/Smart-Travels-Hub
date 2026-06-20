import { ItineraryDay, Lodge } from "./types";

export const INITIAL_ITINERARY: ItineraryDay[] = [
  {
    dayNumber: "DAY 01",
    title: "Arrival & The Golden Hour Canopy Walk",
    description: "Upon landing at the private airstrip, you’ll be whisked away to a secluded lodge nestled within a lush forest canopy. Settle into your suite before a late-afternoon walk across suspension bridges that place you eye-to-eye with rare birdlife and colobus monkeys.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrb2X4w9PMnbqFpi0PF3uhPirqWU2XHEQBZI-jSakG9vuG7Tz_7rFy44X89hgvDozR2TpW6Y8ro1lTg79d3gQLAvFJnJicfntfzm7C64cH28cVQL8yE-4LIkk72ZZR-JFtrhULTK46MHjV5UAKshZ_r-KGYc2TT-fYFFkV-QYqvJrK8kDsHL-FGBVCPt6oosnrCxoHAsMYQoE7h1g4uDlqBWHJrRH2vfwUKhu652noceMkd2DzlcxP5SOGO1EYebItmM7_MqLRXWM",
    standoutMoment: "Sipping a chilled Chenin Blanc as the sun dips behind the volcanic peaks of the horizon.",
    originalTitle: "Arrival & The Golden Hour Canopy Walk",
    originalDescription: "Upon landing at the private airstrip, you’ll be whisked away to a secluded lodge nestled within a lush forest canopy. Settle into your suite before a late-afternoon walk across suspension bridges that place you eye-to-eye with rare birdlife and colobus monkeys.",
    originalStandoutMoment: "Sipping a chilled Chenin Blanc as the sun dips behind the volcanic peaks of the horizon.",
    swappableActivities: [
      {
        id: "d1-classic",
        title: "Golden Hour Canopy Walk",
        description: "A serene walk across suspension bridges matching birdlife eye-to-eye, followed by white-linen refreshments on a forest terrace.",
        standoutMoment: "Sipping a chilled Chenin Blanc as the sun dips behind the volcanic peaks of the horizon.",
        additionalCost: 0
      },
      {
        id: "d1-helicopter",
        title: "Sunset Ridge Private Helicopter Flight",
        description: "An awe-inspiring custom private helicopter flight hugging the jagged Great Rift Valley escarpment rim as the sun goes down.",
        standoutMoment: "Landing on an isolated, wind-swept volcanic peak for single-malt whiskey with infinite plains beneath.",
        additionalCost: 1250
      }
    ]
  },
  {
    dayNumber: "DAY 02",
    title: "The Dawn Chase & Riverine Breakfast",
    description: "Set out before sunrise to track a pride of lions as they navigate the cooling shadows of the acacia groves. After the hunt, a full gourmet breakfast awaits you on the banks of the Mara River, served on white linen amidst the sounds of snorting hippos.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOAkBh-FqQEtWaoZFhnvOLZgDPiGFNtNb6Aily6S84mtnoSlYpVJ772etGBF14poCL2OOw9yREivjUM-LAlV1pNGit7kXR3rXLBy_amo1HWN7mEfJ56yp2-3rGeNzOBNh_xFFnTOBTrDoLFbBpvKka_zCtBaSaTkZdqO4cy_LRHYvOXy3hcYikjcrWOCZSBM7Q2B5U8G2zZBlLs4B--VhSsci5odgWor3VEIi08_VcGVDzrInHvE3L-B5abB9PFwATqPzmjOcXegY",
    standoutMoment: "Witnessing the silent, powerful movement of a cheetah through the tall grass just meters from your vehicle.",
    originalTitle: "The Dawn Chase & Riverine Breakfast",
    originalDescription: "Set out before sunrise to track a pride of lions as they navigate the cooling shadows of the acacia groves. After the hunt, a full gourmet breakfast awaits you on the banks of the Mara River, served on white linen amidst the sounds of snorting hippos.",
    originalStandoutMoment: "Witnessing the silent, powerful movement of a cheetah through the tall grass just meters from your vehicle.",
    swappableActivities: [
      {
        id: "d2-classic",
        title: "The Dawn Chase & Riverine Breakfast",
        description: "Early-morning tracking of a lion pride navigating acacia shadows, followed by luxury breakfast on the Mara River banks.",
        standoutMoment: "Witnessing the silent, powerful movement of a cheetah through the tall grass just meters from your vehicle.",
        additionalCost: 0
      },
      {
        id: "d2-hotair",
        title: "Champagne Balloon & Sizzling Bush Feast",
        description: "Swap the 4x4 game drive with private dawn balloon flight, landing directly next to an open-fire white-glove dining table.",
        standoutMoment: "The dramatic contrast of warm soufflé and fine crystal surrounded by grazing zebras and colobus monkeys.",
        additionalCost: 890
      }
    ]
  },
  {
    dayNumber: "DAY 03",
    title: "Aerial Perspectives & Cultural Immersion",
    description: "Take to the skies in a hot air balloon for a silent, panoramic view of the migration patterns etched into the earth below. Return to solid ground for a private, respectful encounter with a local community to learn about traditional conservation and medicine.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCq2XZYW4W4XnsM4JbOKi_2szetQXAoaP5YD0spOSY_ORpwXXZjRRx_yoTCHeTwnEYfbAO6MfW0q10SInGFBLqVGJiBDl-keDUXVSHs3aMhNwCVSQEgulU4XkhdCJRajqfXNsOWlgpjvuTdjv3_0FTHBkzobzUA1qhGkM19T9taXX30xzwSbjZG2xFm6SMl_OcwOGp9aRJarD5J1Xx3C2I04i68GxM6wHjkfIFqdEgflcC639xg3mw7uW0hfVR5nFPPznaT2uDtAD4",
    standoutMoment: "The champagne toast in the middle of the savannah immediately after your balloon descent.",
    originalTitle: "Aerial Perspectives & Cultural Immersion",
    originalDescription: "Take to the skies in a hot air balloon for a silent, panoramic view of the migration patterns etched into the earth below. Return to solid ground for a private, respectful encounter with a local community to learn about traditional conservation and medicine.",
    originalStandoutMoment: "The champagne toast in the middle of the savannah immediately after your balloon descent.",
    swappableActivities: [
      {
        id: "d3-classic",
        title: "Aerial Perspectives & Cultural Immersion",
        description: "A signature hot air balloon flight tracking animal trails, combined with an intimate traditional medicine walk with Maasai elders.",
        standoutMoment: "The champagne toast in the middle of the savannah immediately after your balloon descent.",
        additionalCost: 0
      },
      {
        id: "d3-beadwork",
        title: "Private Photographic Masterclass with Local Warriors",
        description: "Go off-the-beaten-path with a National Geographic finalist photographer capturing Maasai portraits and wildlife motion.",
        standoutMoment: "Watching light catch the intricate glass beadwork of a traditional headpiece in tack-sharp focus.",
        additionalCost: 550
      }
    ]
  },
  {
    dayNumber: "DAY 04",
    title: "Tracking the Rare & The Midnight Star-Bed",
    description: "Spend the day with expert trackers searching for the elusive black rhino in a protected sanctuary. As night falls, retreat to a custom-built \"star-bed\" on a raised platform, allowing you to sleep under the vast, unpolluted canopy of the Milky Way.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrCdTKs9Uh8i8fOYzGcKQ1H5_R3_-TafmSzdvupwnDX4xnFwdGTm8P01Sn-1TkJBKkNg9rAvvKPJP7JOB0QyP8k4EfSK0AuP516RamkrioDFnWnBVpF6RDLTYpZv5oxelMAyJ2r0Wt8F-67uXXGw-8mhW7OWcJT72orWCFBbi52rMsXyb8OvXq6BDDxmEuzn1Q9ADYzDh5CDfK296AwN1knr94O0WxZg1DxdBngdDdpbE4EJnFSWPm5x0A9NPc_hO6vyfvwXm4drE",
    standoutMoment: "Falling asleep to the rhythmic, distant hooting of an eagle owl under a ceiling of a billion stars.",
    originalTitle: "Tracking the Rare & The Midnight Star-Bed",
    originalDescription: "Spend the day with expert trackers searching for the elusive black rhino in a protected sanctuary. As night falls, retreat to a custom-built \"star-bed\" on a raised platform, allowing you to sleep under the vast, unpolluted canopy of the Milky Way.",
    originalStandoutMoment: "Falling asleep to the rhythmic, distant hooting of an eagle owl under a ceiling of a billion stars.",
    swappableActivities: [
      {
        id: "d4-classic",
        title: "Tracking the Rare & The Midnight Star-Bed",
        description: "Intimate black rhino tracking with senior anti-poaching rangers, finishing with an open-sky sleep-out on standard platforms.",
        standoutMoment: "Falling asleep to the rhythmic, distant hooting of an eagle owl under a ceiling of a billion stars.",
        additionalCost: 0
      },
      {
        id: "d4-luxury",
        title: "Cliffside Glass Infinity Bedroom Upgrade",
        description: "Upgrade your stargazing to a luxurious glass-walled suite hanging over a dramatic canyon edge with internal climate-controls.",
        standoutMoment: "Watching a rare serval cat drink from a softly illuminated plunge pool just twelve feet below your bed.",
        additionalCost: 1600
      }
    ]
  },
  {
    dayNumber: "DAY 05",
    title: "Final Game Drive & Departure",
    description: "Enjoy one last early-morning drive to capture the savannah in the soft blue light of dawn. After a final brunch featuring local organic honey and estate-grown coffee, your private transfer will return you to the airstrip for your onward journey.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARFMUgM73JSzp6fLVV-AIBFK-jUDgBbormPULlaAS-3iOuHJc12-miOjyIDCGsNqieH78D6ke9t7AcENXpEIMKqe6-zu__sRhRO-CVB_zngAXY1JXDOhGzec_ZFBZN2OpFStdXfmO8b3_6lnKmD4IzNApRpsg0SdIG-GxBlt47RHPHOCbhJLkyDE5eKtcnk5TpltuA63jn15_frkkZVxxrQnERl1kNj_gPaAqmN5W8hNAy5MpnB4sbDlqujWXfJP2d4PQWlZmaGSc",
    standoutMoment: "A final, lingering look at a lone elephant bull crossing the road, a silent sentinel of the wild.",
    originalTitle: "Final Game Drive & Departure",
    originalDescription: "Enjoy one last early-morning drive to capture the savannah in the soft blue light of dawn. After a final brunch featuring local organic honey and estate-grown coffee, your private transfer will return you to the airstrip for your onward journey.",
    originalStandoutMoment: "A final, lingering look at a lone elephant bull crossing the road, a silent sentinel of the wild.",
    swappableActivities: [
      {
        id: "d5-classic",
        title: "Final Game Drive & Luxury Transfer",
        description: "Dawn game drive followed by a private safari-vehicle transfer to the local private strip.",
        standoutMoment: "A final, lingering look at a lone elephant bull crossing the road, a silent sentinel of the wild.",
        additionalCost: 0
      },
      {
        id: "d5-vintage",
        title: "Vintage Radial-Engine Aeroplane Flight to Hub",
        description: "Bypass standard transfers. Soar high into the sky on a private flight with a beautifully restored classic radial biplane.",
        standoutMoment: "The crisp retro goggles-view and raw sound of wind soaring over the majestic Rift Valley walls.",
        additionalCost: 1100
      }
    ]
  }
];

export const LUXURY_LODGES: Lodge[] = [
  {
    id: "lodge-canopy",
    name: "Satao Forest Canopy Lodge",
    tagline: "High above the ferns, embedded in nature",
    description: "An ultra-luxurious eco-sanctuary suspended 15 meters above the forest floor. Built with sustainably sourced mahogany and local stone.",
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800",
    location: "Kirimiri Forest Edge",
    amenities: ["Suspension Walkway Access", "Outdoor Copper Bathing Tubs", "Private Naturalist Concierge", "Sauternes Private Wine Cellar"]
  },
  {
    id: "lodge-riverine",
    name: "Siri Riverine Pavilion Camp",
    tagline: "The heartbeat of the river, within view",
    description: "Elegant linen palaces placed perfectly on elevated teak decks. Listen to the gentle murmurs of hippos while enjoying absolute privacy.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800",
    location: "Banks of the Mara River",
    amenities: ["Hippo-Sighting Sun Decks", "Privately Served Plunge Pool", "Outdoor Rainfall Showers", "Plated Bush Culinary Service"]
  },
  {
    id: "lodge-celestial",
    name: "The Celestial Star Observatory",
    tagline: "Sleeping under twenty billion stars",
    description: "Raised mahogany star-decks equipped with luxury down comforters and custom protective netting, safe from the beautiful wild below.",
    image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=800",
    location: "Mara Protected Sanctuary Rim",
    amenities: ["Handcrafted Starbed Platforms", "Anti-Poaching Escort Protection", "Infrared Night-Vision Binoculars", "Starlit Champagne Trolley"]
  }
];

export const INCLUSIONS = [
  "All luxury boutique lodge accommodations.",
  "Full board (Gourmet breakfast, lunch, and multi-course dinners).",
  "All beverages including premium spirits and cellar wines.",
  "Professional silver-level guides and private 4x4 safari vehicles.",
  "National Park entrance fees and conservation levies.",
  "Internal flights/transfers between airstrips and lodges."
];

export const EXCLUSIONS = [
  "International airfare to/from the regional hub.",
  "Entry visas and mandatory travel insurance.",
  "Staff gratuities (discretionary).",
  "Optional spa treatments or laundry services."
];
