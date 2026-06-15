import fs from "fs";
import path from "path";

// Define the database JSON path
const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

// Define schema matching the current App.tsx arrays
export interface DBState {
  registeredUsers: any[];
  gigs: any[];
  products: any[];
  bulkGroups: any[];
  mentors: any[];
  grants: any[];
  activeDeliveries: any[];
  bookedMentors: any[];
}

// Prepare initial data based on src/data.ts structure
const INITIAL_COURSES = [
  { id: "course-crop", title: "Crop Production & High-Yield Cultivation", category: "Agriculture", progress: 0, isDownloaded: false },
  { id: "course-animal", title: "Animal Production & Sustainable Husbandry", category: "Agriculture", progress: 0, isDownloaded: false },
  { id: "course-value", title: "Value Addition & Agri-Processing", category: "Agriculture", progress: 0, isDownloaded: false },
  { id: "course-tool", title: "Tool Maintenance & Farm Equipment Upkeep", category: "Agriculture", progress: 0, isDownloaded: false },
  { id: "course-climate", title: "Climate Conservation & Sustainable Practices", category: "Agriculture", progress: 0, isDownloaded: false },
  { id: "course-budget", title: "Agribusiness Budgeting & Financial Planning", category: "Agriculture", progress: 0, isDownloaded: false },
  { id: "course-2", title: "Smartphone Screen & Hardware Diagnostics", category: "Technical", progress: 0, isDownloaded: false },
  { id: "course-3", title: "Financial Literacy & Retail Marketplace Growth", category: "Business", progress: 0, isDownloaded: false }
];

const DEFAULT_INITIAL_STATE: DBState = {
  registeredUsers: [
    {
      name: "James Mwangi",
      email: "james@surepath.org",
      idNumber: "32456789",
      password: "secure123",
      phone: "+254 712 345678",
      avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=James",
      trustScore: 72,
      role: "SurePath Trailblazer",
      badges: [
        {
          id: "badge-verified-id",
          name: "National ID Cleared",
          category: "Technical",
          icon: "ShieldAlert",
          description: "Official biometric ID verified by SurePath partner agencies.",
          verifiedBy: "SurePath Identity Oracle"
        }
      ],
      wallet: {
        balance: 145.0,
        escrowHold: 0.0,
        transactions: [
          {
            id: "t-init-1",
            type: "Deposit",
            amount: 100.0,
            description: "Initial mobile money deposit via M-Pesa",
            timestamp: "2026-06-10 08:30 AM",
            status: "Completed"
          },
          {
            id: "t-init-2",
            type: "Earned",
            amount: 45.0,
            description: "Completed peer-coached micro-survey",
            timestamp: "2026-06-10 09:45 AM",
            status: "Completed"
          }
        ]
      },
      courses: INITIAL_COURSES
    }
  ],
  gigs: [
    {
      id: "gig-1",
      title: "Yam Farm Harvesting Helper",
      employer: "Agri-Coop Farms Limited",
      description: "Help with digging, harvesting, and sorting yams for wholesale export. High-demand physical gig inside an agriculture co-op.",
      type: "Local",
      budget: 45,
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
  ],
  products: [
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
  ],
  bulkGroups: [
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
  ],
  mentors: [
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
  ],
  grants: [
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
  ],
  activeDeliveries: [],
  bookedMentors: []
};

// Guarantee the data dir exists
export function initializeDB(): DBState {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    console.log("Database file. Writing initial seed records.");
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_INITIAL_STATE, null, 2), "utf-8");
    return DEFAULT_INITIAL_STATE;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    
    // Support potential structural extension merges
    const merged = { ...DEFAULT_INITIAL_STATE, ...parsed };
    return merged;
  } catch (err) {
    console.error("Failed to parse existing db file. Resetting.", err);
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_INITIAL_STATE, null, 2), "utf-8");
    return DEFAULT_INITIAL_STATE;
  }
}

export function saveDB(state: Partial<DBState>): DBState {
  const current = initializeDB();
  const updated = {
    ...current,
    ...state,
    // Safely verify nested merges if needed
    registeredUsers: state.registeredUsers !== undefined ? state.registeredUsers : current.registeredUsers,
    gigs: state.gigs !== undefined ? state.gigs : current.gigs,
    products: state.products !== undefined ? state.products : current.products,
    bulkGroups: state.bulkGroups !== undefined ? state.bulkGroups : current.bulkGroups,
    mentors: state.mentors !== undefined ? state.mentors : current.mentors,
    grants: state.grants !== undefined ? state.grants : current.grants,
    activeDeliveries: state.activeDeliveries !== undefined ? state.activeDeliveries : current.activeDeliveries,
    bookedMentors: state.bookedMentors !== undefined ? state.bookedMentors : current.bookedMentors,
  };

  fs.writeFileSync(DB_FILE, JSON.stringify(updated, null, 2), "utf-8");
  return updated;
}
