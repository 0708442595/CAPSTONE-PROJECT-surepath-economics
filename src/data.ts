import { Course, Gig, Product, BulkGroupBuy, Mentor, MicroGrant, SkillBadge } from "./types";

// Standard Badge definitions
export const INITIAL_BADGES: SkillBadge[] = [
  {
    id: "badge-crop",
    name: "Crop Production Expert",
    category: "Agriculture",
    icon: "Sprout",
    description: "Verified master of soil health, plant spacing, crop rotation, and high-yield organic cultivation.",
    verifiedBy: "Union of Certified Agronomists"
  },
  {
    id: "badge-animal",
    name: "Animal Production Specialist",
    category: "Agriculture",
    icon: "Award",
    description: "Verified credentials in sustainable livestock zero-grazing, animal husbandry, and vaccine schedules.",
    verifiedBy: "East African Pastoralist Federation"
  },
  {
    id: "badge-value",
    name: "Agri Value Addition Pro",
    category: "Agriculture",
    icon: "Coins",
    description: "Competent in dry-preservation, solar dehydration, packing standards, and wholesale marketing.",
    verifiedBy: "Food Science Association Sector"
  },
  {
    id: "badge-tool",
    name: "Farm Tool Maintenance Craft",
    category: "Agriculture",
    icon: "Wrench",
    description: "Verified understanding of engine lubrication, tool sharpening, and preventative farm equipment upkeep.",
    verifiedBy: "SurePath Tech-Mechanic Guild"
  },
  {
    id: "badge-climate",
    name: "Climate Conservation Pioneer",
    category: "Agriculture",
    icon: "Sun",
    description: "Skilled in water harvesting, soil mulching, agroforestry, and resilient low-moisture farming structures.",
    verifiedBy: "Alliance for Resilient Farming"
  },
  {
    id: "badge-budget",
    name: "Agri-Budgeting Specialist",
    category: "Agriculture",
    icon: "BarChart3",
    description: "Certified master of seed-to-harvest pricing, micro-credit lines, and farm cashflow management.",
    verifiedBy: "National Micro-SME Finance Board"
  },
  {
    id: "badge-mobile",
    name: "Hardware Repair Specialist",
    category: "Technical",
    icon: "Cpu",
    description: "Completed full modules on smart phone screen replacement, battery replacement, and diagnostics.",
    verifiedBy: "Safaricom Micro-Guild Guild"
  },
  {
    id: "badge-finance",
    name: "Micro-Business Specialist",
    category: "Business",
    icon: "TrendingUp",
    description: "Mastered high-margin retail stocking, customer service channels, and mobile escrow procedures.",
    verifiedBy: "National Youth Micro-SME Board"
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: "course-crop",
    title: "Crop Production & High-Yield Cultivation",
    description: "Master advanced soil fertility management, seeds selection, proper crop spacing, and holistic crop protection for maximum harvests.",
    category: "Agriculture",
    badgeToEarn: INITIAL_BADGES[0],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "40 mins",
    lessons: [
      {
        id: "crop-l1",
        title: "Soil Preparation & Nutrient Enrichment",
        content: "Healthy soil is the foundation of high-yield farming. Apply composted manure or organic nitrogen boosters to aerated topsoil. Avoid heavy tillage which disrupts important earthworm ecosystems.",
        duration: "15 mins"
      },
      {
        id: "crop-l2",
        title: "Precision Sowing and Optimal Spacing",
        content: "Every crop species thrives at specific spacing models. Yam tubers require 1-meter mounds to prevent waterlogged roots. High density sweet potatoes need clear ridges to maximize solar absorption.",
        duration: "15 mins"
      },
      {
        id: "crop-l3",
        title: "Micro-Drip Irrigation & Moisture Retention",
        content: "Minimize moisture dissipation using dry straw mulching. Direct low-volume water strictly to plant bases early in the morning to prevent fungal growth on leaves.",
        duration: "10 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q-crop1",
          question: "What is the primary benefit of organic mulching around young crops?",
          options: [
            "It speeds up strong wind speeds.",
            "It traps soil moisture, lowers evaporation, and controls wild weed blocks.",
            "It completely replaces the need for any sun rays."
          ],
          correctAnswerIndex: 1,
          explanation: "Mulching guards soil moisture from immediate evaporation under intense sub-tropical sun beams."
        },
        {
          id: "q-crop2",
          question: "When is the optimal time to deliver water using drip lines?",
          options: [
            "In the heat of mid-afternoon.",
            "Early morning to prevent excessive fungal growth and allow slow root absorption.",
            "Only late at night in frozen weather."
          ],
          correctAnswerIndex: 1,
          explanation: "Morning watering maximizes hydration prior to transpiration while preventing damp overnight mold."
        }
      ]
    }
  },
  {
    id: "course-animal",
    title: "Animal Production & Sustainable Husbandry",
    description: "Learn zero-grazing techniques, optimal nutritional feeds formulas, disease prevention timelines, and housing ventilation.",
    category: "Agriculture",
    badgeToEarn: INITIAL_BADGES[1],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "50 mins",
    lessons: [
      {
        id: "anim-l1",
        title: "Siting & Building Clean Animal Housing",
        content: "Proper layout is crucial for hygiene. Ensure livestock structures face away from heavy prevailing winds while securing constant dry airflow. Elevated slatted floors allow ease of manure collection.",
        duration: "20 mins"
      },
      {
        id: "anim-l2",
        title: "Feed Balancing & Nutritional Formulas",
        content: "Poultry and livestock require a high-protein diet mixed with essential micronutrients. Blend dried silver cyprinids or local legumes with wheat bran. Secure consistent fresh water supply.",
        duration: "15 mins"
      },
      {
        id: "anim-l3",
        title: "Vaccination Timelines & Disease Biosecurity",
        content: "Uncontrolled outbreaks can crash an enterprise in days. Disinfect tool entry points, isolate new arrivals for 14 days, and stick to strict regional Newcastle/Poultry vaccination charts.",
        duration: "15 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q-anim1",
          question: "Why should newly purchased livestock animals be isolated?",
          options: [
            "To make them grow larger in isolated dark cages.",
            "To prevent potential asymptomatic diseases from spreading to the active farm herd.",
            "To reduce total feeding costs for 2 weeks."
          ],
          correctAnswerIndex: 1,
          explanation: "Isolation blocks disease vectors before they contact your stable, healthy animals."
        },
        {
          id: "q-anim2",
          question: "What benefit does an elevated slatted floor offer inside husbandry sheds?",
          options: [
            "Provides warm high-elevation nests.",
            "Ensures effortless manure clearance, high ventilation, and zero waste stagnation.",
            "It makes feeding unnecessary."
          ],
          correctAnswerIndex: 1,
          explanation: "Allowing waste to fall through prevents damp bacterial infections on animal hooves."
        }
      ]
    }
  },
  {
    id: "course-value",
    title: "Value Addition & Agri-Processing",
    description: "Boost your profits up to 300%. Master solar solar-dehydration, hygienic dry-milling, safe vacuum packaging, and smart brand styling.",
    category: "Agriculture",
    badgeToEarn: INITIAL_BADGES[2],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "45 mins",
    lessons: [
      {
        id: "val-l1",
        title: "The Power of Dry Solar Preserving",
        content: "Raw tomatoes and mangoes spoil within 3 days. By slicing and drying them inside a basic insect-proof solar food solar-dehydrator, you extend storage life to 12 months while unlocking premium off-season pricing.",
        duration: "15 mins"
      },
      {
        id: "val-l2",
        title: "Hygienic Milling & Flour Formulations",
        content: "Milling dried cassava or sweet potato tubers into fine composite baking flour creates a highly marketable product. Always sieve thoroughly and store in sealed air-tight polythene sacs to preserve freshness.",
        duration: "15 mins"
      },
      {
        id: "val-l3",
        title: "Visual Package Design and Weight Compliance",
        content: "A beautiful, transparent package with a clear weight notation, expiration date, and local phone number immediately builds premium pricing authority in local SurePath marketplaces.",
        duration: "15 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q-val1",
          question: "How does solar dehydration affect the market longevity of fresh crops?",
          options: [
            "It causes instant toxic decay.",
            "It drops moisture down, preventing bacterial/fungal growth and stabilizing shelf-life for months.",
            "It changes crops into synthetic minerals."
          ],
          correctAnswerIndex: 1,
          explanation: "Fungi and bacteria require moisture to multiply. Dehydration safely locks food properties in a stable state."
        },
        {
          id: "q-val2",
          question: "Which packaging detail creates the highest local buyers trust?",
          options: [
            "Leaving items in unsealed dark waste bags.",
            "A neat transparent container displaying weight metrics, expiry targets, and direct contact numbers.",
            "Hiding all content specifications."
          ],
          correctAnswerIndex: 1,
          explanation: "Transparency, clear measures, and direct lines build reliable escrow confidence on SurePath."
        }
      ]
    }
  },
  {
    id: "course-tool",
    title: "Tool Maintenance & Farm Equipment Upkeep",
    description: "Prevent sudden breakdowns. Learn to sharpen weeding blades, maintain water pumps, oil engine pistons, and preserve solar panels.",
    category: "Agriculture",
    badgeToEarn: INITIAL_BADGES[3],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "30 mins",
    lessons: [
      {
        id: "tool-l1",
        title: "Anti-Rust Hand Tool Upkeep",
        content: "Clean weeding hoes and machetes immediately after soil contact using coarse sand. Wipe blades lightly with old motor oil to construct a reliable waterproof barrier against atmospheric oxidation.",
        duration: "10 mins"
      },
      {
        id: "tool-l2",
        title: "Solar Water Pump Filter Maintenance",
        content: "Debris clogging in micro-pump impellers is the top cause of motor burnouts. Back-flush internal intake mesh weekly and scrub solar panel surfaces with soft water to enable maximum amperage generation.",
        duration: "10 mins"
      },
      {
        id: "tool-l3",
        title: "Pneumatic & Spray-Can Seal Lifespans",
        content: "Manual compression sprayers fail when internal rubber gaskets dry up, stripping compression. Apply standard petroleum jelly or grease seals to internal washers after rinsing chemical list tanks.",
        duration: "10 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q-tool1",
          question: "What is the recommended habit to safeguard sharp blades from humid rust?",
          options: [
            "Scrub off residual mud with sand, wipe clean, and apply a light protective barrier coat of oil.",
            "Bury the tools under moist topsoil overnight.",
            "Soak tools in chemical saltwater lines continually."
          ],
          correctAnswerIndex: 0,
          explanation: "Mud holds water which feeds rust. Sand scrubs soil off, and oil blocks air contact, preventing rust."
        },
        {
          id: "q-tool2",
          question: "What simple action ensures solar irrigation pumps get full battery charge?",
          options: [
            "Covering panels under dark tarps.",
            "Scrubbing dust, leaves, and bird residue off panel faces periodically with fresh water to maximize light capture.",
            "Replacing pump motors on every sunset."
          ],
          correctAnswerIndex: 1,
          explanation: "Even a fine layer of dust can drop panel generation capacity by up to 30%."
        }
      ]
    }
  },
  {
    id: "course-climate",
    title: "Climate Conservation & Sustainable Practices",
    description: "Adapt to changing regions. Learn water pan construction, organic crop mulching, carbon soil composting, and agroforestry.",
    category: "Agriculture",
    badgeToEarn: INITIAL_BADGES[4],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "45 mins",
    lessons: [
      {
        id: "clim-l1",
        title: "Agroforestry & Living Windbreaks",
        content: "Planting fast-growing nitrogen-fixing legumes like Calliandra along farm borders shades secondary crops, traps nitrogen, stabilizes topsoil against rainwash, and supplies premium fodder.",
        duration: "15 mins"
      },
      {
        id: "clim-l2",
        title: "Digging Low-Cost Water Pans",
        content: "Rains have become highly unpredictable. Digging a basic 5x5m earth water storage pan lined with standard poly-sheets captures flash surface runoffs, supplying supplemental irrigation during heatwaves.",
        duration: "15 mins"
      },
      {
        id: "clim-l3",
        title: "Creating High-Nitrogen Compost Pits",
        content: "Stop burning crop dry leaves! Burn pits release carbon. Layer green waste (poultry manure, fresh leaves) with dry brown waste (dry maize stalks) in a compost heap to generate premium organic nitrogen humus.",
        duration: "15 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q-clim1",
          question: "Why is burning dried crop residues discouraged in smart soil care?",
          options: [
            "It makes fields receive too much water.",
            "It wastes valuable carbon sources and organic feedstocks that compost into natural fertilizer.",
            "It turns fields into metal deserts instantly."
          ],
          correctAnswerIndex: 1,
          explanation: "Burning sends carbon into the atmosphere. Composting cycles carbon back into dry soil to feed micro-organisms."
        },
        {
          id: "q-clim2",
          question: "Which tree species provides high-nitrogen leaves and high-value fodder?",
          options: [
            "Eucalyptus which can dry out surrounding soil quickly.",
            "Nitrogen-fixing agroforestry species (e.g. Calliandra/Sesbania).",
            "Sisal strands only."
          ],
          correctAnswerIndex: 1,
          explanation: "Sesbania and Calliandra capture dry-nitrogen directly from the atmosphere, nourishing soil buffers naturally."
        }
      ]
    }
  },
  {
    id: "course-budget",
    title: "Agribusiness Budgeting & Financial Planning",
    description: "Never lose cash. Design precise crop budgets, isolate operating capital, track dynamic expenses, and calculate return on investments.",
    category: "Agriculture",
    badgeToEarn: INITIAL_BADGES[5],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "40 mins",
    lessons: [
      {
        id: "fin-l1",
        title: "Designing a Pre-Season Cost Sheet",
        content: "Before clearing land, calculate seed pricing, soil amendments, transport fees, and tools costs. Always add a 10% cash holding safety buffer to absorb unexpected market price spikes.",
        duration: "15 mins"
      },
      {
        id: "fin-l2",
        title: "Unit Price & Breakeven Calculations",
        content: "Calculate exactly how much an individual kilogram of harvest costs to produce. If 1,000kg of tomatoes costs $200 overall output, your unit break-even margin is $0.20 per kg. Pricing higher protects earnings.",
        duration: "15 mins"
      },
      {
        id: "fin-l3",
        title: "Pre-Selling & Escrow Group Pools",
        content: "Secure pre-orders in D2C marketplace pools before harvesting. Utilize mobile escrow on SurePath platforms to guarantee sales, dropping post-harvest rot losses down to zero percentage points.",
        duration: "10 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q-fin1",
          question: "What is the unit cost break-even if harvesting 500kg of potatoes costs $150?",
          options: [
            "$0.30 per kg.",
            "$1.50 per kg.",
            "$5.00 per kg."
          ],
          correctAnswerIndex: 0,
          explanation: "Divide total costs ($150) by total weight (500) to find unit break-even ($0.30/kg). Any sale above protects profit."
        },
        {
          id: "q-fin2",
          question: "Why is a 10% contingency buffer added to pre-season budgets?",
          options: [
            "To offset taxes automatically.",
            "To cushion the business against dry spells, sudden logistics fee changes, or seed supply cost spikes.",
            "To buy personal lottery lines."
          ],
          correctAnswerIndex: 1,
          explanation: "Buffer pools ensure a farmer does not abandon unfinished fields due to sudden minor price adjustments."
        }
      ]
    }
  },
  {
    id: "course-2",
    title: "Smartphone Screen & Hardware Diagnostics",
    description: "Unlock high-paying technical services. Repair screens, change smartphone lithium batteries, and resolve charging port blocks.",
    category: "Technical",
    badgeToEarn: INITIAL_BADGES[6],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "60 mins",
    lessons: [
      {
        id: "c2-l1",
        title: "Working with Micro-Screws & Safe Separation",
        content: "Always employ ESD wrist bands or constant grounding. Touch a metallic table before opening casing. Apply mild heat from an electric warm pad (or manual warm pack) to loosen original screen display adhesive bonds.",
        duration: "20 mins"
      },
      {
        id: "c2-l2",
        title: "Lithium Safe Charging & Battery Care",
        content: "Bent, punctured, or swollen lithium batteries represent extreme fire hazards. Never use razor blades to lift batteries; employ rounded plastic flat tools. Test terminal voltage using a simple low-cost diagnostic multimeter.",
        duration: "20 mins"
      },
      {
        id: "c2-l3",
        title: "Troubleshooting Core USB-C & Audio Blocks",
        content: "Over 40% of standard charging bugs are caused by simple dust and lint deposits inside ports. Clean ports safely with wooden micro-picks or dense compressed dry cotton before advising premium screen transformations.",
        duration: "20 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q2-1",
          question: "What should you use to dissolve original glass screen glue?",
          options: [
            "Heavy commercial acid baths.",
            "Moderate heat packs and plastic flat-tipped pry tools.",
            "Screwdrivers inserted direct to the battery base."
          ],
          correctAnswerIndex: 1,
          explanation: "Gentle heat loosens adhesives, permitting safe glass separation without shattering circuit layers."
        },
        {
          id: "q2-2",
          question: "Which tool is best for removing dust-lint blocks inside a charger port?",
          options: [
            "A standard steel needle or pin.",
            "A non-conductive wooden toothpick or fine dry cotton tip.",
            "A high-pressure water spray."
          ],
          correctAnswerIndex: 1,
          explanation: "Metal items scratch sensitive interior charging pins, which can block electrical lines. Use dry wood or specialized cotton."
        }
      ]
    }
  },
  {
    id: "course-3",
    title: "Financial Literacy & Retail Marketplace Growth",
    description: "Learn to build stable pricing tables, track dynamic cashflows, set up escrow holds, and access Micro-Grants.",
    category: "Business",
    badgeToEarn: INITIAL_BADGES[7],
    isUnlocked: true,
    isDownloaded: false,
    progress: 0,
    duration: "30 mins",
    lessons: [
      {
        id: "c3-l1",
        title: "Separating Business Capital from Personal Spending",
        content: "A major reason microbusinesses fail within 6 months is mixing business revenues with household cash. Establish a dedicated digital wallet ledger. Pay yourself a fixed monthly 'wage' and store surplus cash as operational capital.",
        duration: "15 mins"
      },
      {
        id: "c3-l2",
        title: "Using Digital Escrow to Establish Trust",
        content: "Digital escrow protects both parties: money is funded upfront by the customer, secured by SurePath, and released directly to you upon photo verification of delivery. Learn to communicate this security to remote customers.",
        duration: "15 mins"
      }
    ],
    quiz: {
      passingScore: 2,
      questions: [
        {
          id: "q3-1",
          question: "What is a gold standard rule for maintaining financial micro-business health?",
          options: [
            "Use all early business revenue immediately for personal celebrations.",
            "Separate business capital visually in your wallet and pay yourself a fixed survival wage.",
            "Decline bookkeeping records entirely to save speed."
          ],
          correctAnswerIndex: 1,
          explanation: "A clean split prevents business bankruptcy from day-to-day household emergencies."
        },
        {
          id: "q3-2",
          question: "How does the Escrow mechanism benefit a small freelancer?",
          options: [
            "It keeps them locked to low Government payments.",
            "It guarantees that payment is held by the platform before work starts, so they are paid immediately on completion.",
            "It charges 50% commission fees automatically."
          ],
          correctAnswerIndex: 1,
          explanation: "Escrow eliminates bad-faith non-payment, ensuring honest labor is rewarded."
        }
      ]
    }
  }
];

export const INITIAL_GIGS: Gig[] = [
  {
    id: "gig-1",
    title: "Yam Farm Harvesting Helper",
    employer: "Agri-Coop Farms Limited",
    description: "Help with digging, harvesting, and sorting yams for wholesale export. High-demand physical gig inside an agriculture co-op.",
    type: "Local",
    budget: 45, // $45 MTN / wallet credit equivalent
    location: "Chonyi Farm Ridge",
    distanceKm: 2.4,
    skillsNeeded: ["Manual Labor", "Crop Handling"],
    status: "Available",
    escrowStatus: "Funded",
    contactPhone: "+254 712 345 678"
  },
  {
    id: "gig-2",
    title: "Fresh Sardine Scale & Clean Assistant",
    employer: "Sharki Artisanal Fishers",
    description: "Urgent need for 4 helpers to wash, scale, salt, and stack sardines from the 5:00 AM catch at the secondary dock. Flexible morning shift.",
    type: "Local",
    budget: 30,
    location: "Kilifi North Fish Landing Jetty",
    distanceKm: 1.1,
    skillsNeeded: ["Fish Handling", "Precision Washing"],
    status: "Available",
    escrowStatus: "Funded",
    contactPhone: "+254 789 221 100"
  },
  {
    id: "gig-3",
    title: "Translate Swahili Audio Snippets",
    employer: "Global AI Datasets Corp",
    description: "Listen to 50 short Swahili voice recordings (5 seconds each) and transcribe them into exact written Swahili text. Fully online digital gig.",
    type: "Digital",
    budget: 25,
    skillsNeeded: ["Basic Literacy", "Swahili Fluency"],
    status: "Available",
    escrowStatus: "Funded",
    contactPhone: "+1 800 555 0199"
  },
  {
    id: "gig-4",
    title: "Storefront Smartphone Diagnostic Check",
    employer: "QuickFix Cellular Station",
    description: "Check 15 returned android devices for basic port connectivity and note down diagnosis. Requires phone hardware certification badge.",
    type: "Local",
    budget: 60,
    location: "Post Office Road, Plot 5",
    distanceKm: 3.8,
    skillsNeeded: ["Hardware Repair Specialist"],
    status: "Available",
    escrowStatus: "Funded",
    contactPhone: "+254 755 443 322"
  },
  {
    id: "gig-5",
    title: "E-Commerce Mock Product Tagging",
    employer: "MerchMatrix AI Solutions",
    description: "Categorize 100 clothing and accessory images into target style folders (e.g. Traditional, Western, Sports). Complete at home.",
    type: "Digital",
    budget: 15,
    skillsNeeded: ["Attention to Detail", "Basic English"],
    status: "Available",
    escrowStatus: "Funded"
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "Morning Caught Red Snapper (Medium Size)",
    category: "Fisheries",
    sellerName: "Emmanuel Mwas",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Emmanuel",
    price: 6,
    unit: "kg",
    availableQty: 18,
    location: "Wesa Landing Beach",
    description: "Pristine Red Snapper caught at 4:30 AM off the coast. Cleaned and kept on damp premium green seaweed buffers. Perfect D2C buy.",
    bodaBodaDelivery: {
      driverName: "Moses Boda",
      driverPhone: "+254 701 999 888",
      status: "Available",
      deliveryFee: 1.5
    }
  },
  {
    id: "prod-2",
    title: "Premium Organic Sweet Cassava Tubers",
    category: "Agriculture",
    sellerName: "Mama Zena",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Zena",
    price: 3,
    unit: "bundle (5kg)",
    availableQty: 10,
    location: "Sisal Field Roadside",
    description: "Grown entirely organically with compost. Sweet, highly starchy variety ideal for baking or frying chips. Harvested yesterday evening.",
    bodaBodaDelivery: {
      driverName: "David Okada",
      driverPhone: "+254 733 444 555",
      status: "Available",
      deliveryFee: 2.0
    }
  },
  {
    id: "prod-3",
    title: "Hand-Crafted Sisal Utility Basket",
    category: "Handmade",
    sellerName: "Chiranje Weaver Circle",
    sellerAvatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Chiranje",
    price: 12,
    unit: "piece",
    availableQty: 5,
    location: "Town Center Market Hub",
    description: "Woven using natural plant dyes and sun-dried organic sisal. Highly durable multi-use carrying basket.",
    bodaBodaDelivery: {
      driverName: "Moses Boda",
      driverPhone: "+254 701 999 888",
      status: "Available",
      deliveryFee: 1.2
    }
  }
];

export const INITIAL_BULK_GROUPS: BulkGroupBuy[] = [
  {
    id: "bulk-1",
    title: "Cooperative Fertilizer & Nitrate Seed Dressing Pool",
    pricePerMember: 8,
    originalPrice: 15,
    membersJoined: 3,
    maxMembers: 5,
    itemDescription: "Pool with coastal farmers to buy bulk premium Nitrate Crop Dressing (50kg Bag) directly from regional warehouses at a massive 45% discount.",
    groupMemberAvatars: [
      "https://api.dicebear.com/7.x/pixel-art/svg?seed=Alice",
      "https://api.dicebear.com/7.x/pixel-art/svg?seed=Bob",
      "https://api.dicebear.com/7.x/pixel-art/svg?seed=Charlie"
    ],
    status: "Collecting"
  },
  {
    id: "bulk-2",
    title: "Heavy-Duty Coastal Monofilament Fishing Gillnet Pool",
    pricePerMember: 14,
    originalPrice: 28,
    membersJoined: 2,
    maxMembers: 4,
    itemDescription: "Buying wholesale Grade-A fishing gillnets from city depots. Low cost per person, perfect for small canoe teams.",
    groupMemberAvatars: [
      "https://api.dicebear.com/7.x/pixel-art/svg?seed=Dan",
      "https://api.dicebear.com/7.x/pixel-art/svg?seed=Elsa"
    ],
    status: "Collecting"
  }
];

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: "m-1",
    name: "James Juma",
    expertise: "Coastal Logistics & Boat Outboard Maintenance",
    location: "Kilifi Port District",
    avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=James",
    rating: 4.9,
    completedCalls: 48,
    nextAvailable: "Tomorrow at 4:00 PM"
  },
  {
    id: "m-2",
    name: "Amina K.",
    expertise: "E-Commerce Sourcing & Mobile Money Escrow Setup",
    location: "Mombasa Retail Hub",
    avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Amina",
    rating: 4.8,
    completedCalls: 32,
    nextAvailable: "Friday at 11:30 AM"
  },
  {
    id: "m-3",
    name: "Joseph Kip",
    expertise: "Precision Fertilizers & Year-Round Irrigation",
    location: "Chonyi Highlands Agriculture",
    avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Joseph",
    rating: 5.0,
    completedCalls: 21,
    nextAvailable: "Monday at 9:00 AM"
  }
];

export const INITIAL_GRANTS: MicroGrant[] = [
  {
    id: "g-1",
    title: "Youth Farming Pioneer Micro-Grant",
    amount: 150,
    provider: "Green Horizons Initiative Africa",
    requirements: [
      "Trust Score of 75 or higher",
      "Must have completed course: Smartphone Hardware OR Sustainable Fishing",
      "Simple business goal outline drafted"
    ],
    description: "Interest-free starter cash to purchase commercial-grade yam starter seeds or solar lighting cells.",
    minTrustScore: 75,
    status: "Available"
  },
  {
    id: "g-2",
    title: "Aquaculture Boat Upkeep Equipment Grant",
    amount: 250,
    provider: "Coastal Waters Preservation Fund",
    requirements: [
      "Trust Score of 85 or higher",
      "Certified Coastal Harvester Badge active on your profile",
      "Simple pitch describing safety practices"
    ],
    description: "Financing for durable circular gillnets, custom safety vests, and composite repair epoxy kits.",
    minTrustScore: 85,
    status: "Available"
  }
];
