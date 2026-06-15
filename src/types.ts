export interface UserProfile {
  name: string;
  avatar: string;
  role: string;
  trustScore: number; // starts at e.g. 65, goes to 100 based on modules completed and gigs verified
  badges: SkillBadge[];
  wallet: DigitalWallet;
}

export interface SkillBadge {
  id: string;
  name: string;
  category: "Technical" | "Agriculture" | "Digital" | "Business";
  icon: string;
  description: string;
  dateEarned?: string;
  verifiedBy: string;
}

export interface DigitalWallet {
  balance: number; // MTN/M-Pesa money simulated
  escrowHold: number; // money currently locked holding transaction security
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: "Deposit" | "Withdrawal" | "Earned" | "Paid" | "Escrow Hold" | "Escrow Release" | "Bulk Buy";
  amount: number;
  description: string;
  timestamp: string;
  status: "Completed" | "Pending" | "On-Hold";
}

// Learn Module
export interface Course {
  id: string;
  title: string;
  description: string;
  category: "Technical" | "Agriculture" | "Digital" | "Business";
  badgeToEarn: SkillBadge;
  lessons: Lesson[];
  quiz: Quiz;
  isUnlocked: boolean;
  isDownloaded: boolean;
  progress: number; // percentage
  duration: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: string;
  videoUrl?: string; // standard youtube stream mock
}

export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number; // e.g. 2
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

// Earn Module (Gig & Job Marketplace)
export type GigType = "Local" | "Digital";

export interface Gig {
  id: string;
  title: string;
  employer: string;
  description: string;
  type: GigType;
  budget: number;
  location?: string;
  distanceKm?: number; // for Hyper-Local jobs
  skillsNeeded: string[];
  status: "Available" | "Applied" | "In_Progress" | "To_Review" | "Completed";
  escrowStatus: "Inactive" | "Funded" | "Released";
  contactPhone?: string;
}

// Sell Module (Microbusiness & Agriculture Trade Post)
export interface Product {
  id: string;
  title: string;
  category: "Agriculture" | "Fisheries" | "Handmade" | "Services";
  sellerName: string;
  sellerAvatar: string;
  price: number;
  unit: string; // e.g., "kg", "crate", "piece", "catch"
  availableQty: number;
  location: string;
  description: string;
  image?: string;
  bodaBodaDelivery: {
    driverName: string;
    driverPhone: string;
    status: "Offline" | "Available" | "Dispatched" | "Delivered";
    deliveryFee: number;
  };
}

export interface BulkGroupBuy {
  id: string;
  title: string;
  pricePerMember: number;
  originalPrice: number;
  membersJoined: number;
  maxMembers: number;
  itemDescription: string;
  groupMemberAvatars: string[];
  status: "Collecting" | "Succeeded" | "Delivered";
}

// Grow Module (Mentor/Grants)
export interface Mentor {
  id: string;
  name: string;
  expertise: string;
  location: string;
  avatar: string;
  rating: number;
  completedCalls: number;
  nextAvailable: string;
}

export interface MicroGrant {
  id: string;
  title: string;
  amount: number;
  provider: string;
  requirements: string[];
  description: string;
  minTrustScore: number;
  status: "Available" | "Applied" | "Approved" | "Active";
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
