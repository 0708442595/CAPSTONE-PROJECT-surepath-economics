import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Briefcase,
  ShoppingBag,
  TrendingUp,
  User,
  Award,
  Wallet,
  CheckCircle,
  HelpCircle,
  Clock,
  MapPin,
  ChevronRight,
  Phone,
  UploadCloud,
  Mail,
  Send,
  Loader2,
  Lock,
  Plus,
  Users,
  Calendar,
  AlertCircle,
  MessageSquare,
  Sparkles,
  Check,
  Download,
  DollarSign,
  Coins,
  Search,
  LogOut,
  Edit,
  Camera,
  Eye,
  EyeOff,
  Compass,
  Wrench,
  Navigation,
  Cpu,
  Store,
  Layers,
  Share2
} from "lucide-react";

import {
  UserProfile,
  Course,
  Gig,
  Product,
  BulkGroupBuy,
  Mentor,
  MicroGrant,
  ChatMessage,
  SkillBadge
} from "./types";

import {
  INITIAL_BADGES,
  INITIAL_COURSES,
  INITIAL_GIGS,
  INITIAL_PRODUCTS,
  INITIAL_BULK_GROUPS,
  INITIAL_MENTORS,
  INITIAL_GRANTS
} from "./data";

import { WalletCard } from "./components/WalletCard";
import { loadDatabase, saveDatabase } from "./api-client";

export function SurePathLogo({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <div className={`${className} bg-white rounded-2xl p-0.5 shadow-md border border-slate-200/50 flex items-center justify-center shrink-0 hover:scale-[1.03] transition-all duration-300 relative overflow-hidden select-none`}>
      <svg viewBox="0 0 120 120" className="w-[95%] h-[95%]" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Upper dotted/dashed arc layout */}
        <path d="M 21 72 A 39 39 0 0 1 99 72" fill="none" stroke="#103d69" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.35" />
        
        {/* Connecting dotted lines from center to arc circles */}
        <line x1="21" y1="72" x2="45" y2="60" stroke="#0fa1a8" strokeWidth="1" strokeDasharray="2 2" opacity="0.3" />
        <line x1="99" y1="72" x2="75" y2="60" stroke="#103d69" strokeWidth="1" strokeDasharray="2 2" opacity="0.3" />

        {/* Circle 1 - Left: Community/Mentorship */}
        <g>
          <circle cx="21" cy="72" r="8" fill="#0fa1a8" />
          {/* Two small white people figures inside */}
          <path d="M 18 75.5 C 18 73, 24 73, 24 75.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
          <circle cx="21" cy="71.2" r="1.6" fill="white" />
          <path d="M 16 75.5 C 16 74, 20 74, 20 75.5" stroke="white" strokeWidth="0.6" strokeLinecap="round" />
          <circle cx="18" cy="72" r="1.2" fill="white" />
        </g>

        {/* Circle 2 - Mid Left: Skills/Education */}
        <g>
          <circle cx="31" cy="43" r="8" fill="#103d69" />
          {/* Graduation cap */}
          <polygon points="31,38 36,40.5 31,43 26,40.5" fill="white" />
          <path d="M 27.5,41.5 L 27.5,44.5 C 27.5,45.5, 34.5,45.5, 34.5,44.5 L 34.5,41.5" stroke="white" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          <line x1="35" y1="41" x2="36" y2="44" stroke="white" strokeWidth="0.5" />
        </g>

        {/* Circle 3 - Top Center: Jobs/Business */}
        <g>
          <circle cx="60" cy="27" r="8" fill="#0fa1a8" />
          {/* Briefcase */}
          <rect x="56.5" y="27" width="7" height="5.5" rx="0.8" fill="white" />
          <path d="M 58.5 27 L 58.5 25.5 C 58.5 25, 61.5 25, 61.5 25.5 L 61.5 27" fill="none" stroke="white" strokeWidth="0.8" />
          <line x1="56.5" y1="29.5" x2="63.5" y2="29.5" stroke="#0fa1a8" strokeWidth="0.5" />
        </g>

        {/* Circle 4 - Mid Right: Grants/Gift */}
        <g>
          <circle cx="89" cy="43" r="8" fill="#103d69" />
          {/* Gift box with ribbon */}
          <rect x="85.5" y="39.5" width="7" height="6" rx="0.5" fill="white" />
          <line x1="89" y1="39.5" x2="89" y2="45.5" stroke="#103d69" strokeWidth="0.7" />
          <line x1="85.5" y1="42" x2="92.5" y2="42" stroke="#103d69" strokeWidth="0.7" />
          <path d="M 89 39.5 C 88 38, 86.5 38, 87.5 39.5 C 88.5 39.5, 90 38, 89 39.5" fill="none" stroke="white" strokeWidth="0.8" />
        </g>

        {/* Circle 5 - Far Right: Marketplace */}
        <g>
          <circle cx="99" cy="72" r="8" fill="#0fa1a8" />
          {/* Shopping Cart */}
          <path d="M 94.5,69 L 96.5,69 L 97.7,72.2 L 102.5,72.2 L 103,70 L 97.2,70" fill="none" stroke="white" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="98.5" cy="74.5" r="1.1" fill="white" />
          <circle cx="102" cy="74.5" r="1.1" fill="white" />
        </g>

        {/* Core Handshake illustration */}
        <g transform="translate(6, 6)">
          {/* Left sleeve / wrist (teal) */}
          <path d="M 20 63 L 32 49 C 34 46, 39 46, 42 49 L 55 62" stroke="#0fa1a8" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          
          {/* Right sleeve / wrist (navy) */}
          <path d="M 88 53 L 76 65 C 74 68, 69 68, 66 65 L 53 52" stroke="#103d69" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Hand clasp accents to solid overlay */}
          <path d="M 33 49 C 36 45, 42 45, 45 49 L 54 58 C 50 63, 44 65, 38 59 Z" fill="#0fa1a8" />
          <path d="M 75 65 C 72 69, 66 69, 63 65 L 54 56 C 58 51, 64 49, 70 55 Z" fill="#103d69" />

          {/* Intertwining finger highlights */}
          <path d="M 50 52 C 50 52, 47 54, 48 56 M 53 55 C 53 55, 50 57, 51 59 M 56 58 C 56 58, 53 60, 54 62" stroke="white" strokeWidth="0.95" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

export default function App() {
  const [dbLoaded, setDbLoaded] = useState<boolean>(false);
  // Global Profile State (Simulation of Secure Digital Identity)
  const [profile, setProfile] = useState<UserProfile>({
    name: "James Mwangi",
    avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=James",
    role: "SurePath Trailblazer",
    trustScore: 72, // Starts at 72. Earns points for quizzes, bids, and gigs.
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
    }
  });

  // UI Navigation
  const [activeTab, setActiveTab] = useState<"dashboard" | "learn" | "earn" | "sell" | "grow">("dashboard");
  const [activeSubTab, setActiveSubTab] = useState<string>("all");

  const handleTabChange = (tab: "dashboard" | "learn" | "earn" | "sell" | "grow") => {
    setActiveTab(tab);
    setActiveSubTab(tab === "sell" ? "market" : tab === "grow" ? "ai" : "all");
    setSelectedCourse(null);
  };

  // Domain states
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [gigs, setGigs] = useState<Gig[]>(INITIAL_GIGS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [bulkGroups, setBulkGroups] = useState<BulkGroupBuy[]>(INITIAL_BULK_GROUPS);
  const [mentors, setMentors] = useState<Mentor[]>(INITIAL_MENTORS);
  const [grants, setGrants] = useState<MicroGrant[]>(INITIAL_GRANTS);
  const [copiedGigId, setCopiedGigId] = useState<string | null>(null);

  // --- AUTH / ONBOARDING States ---
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [authStep, setAuthStep] = useState<"create-account" | "otp-verification" | "verified-success" | "login">("create-account");
  const [hasChosenMode, setHasChosenMode] = useState<boolean>(false);
  
  // Registration Form Values
  const [regName, setRegName] = useState<string>("");
  const [regEmail, setRegEmail] = useState<string>("");
  const [regIdNumber, setRegIdNumber] = useState<string>("");
  const [regPhone, setRegPhone] = useState<string>("");
  const [regPassword, setRegPassword] = useState<string>("");
  const [regError, setRegError] = useState<string>("");
  
  // Verification Values
  const [generatedOtp, setGeneratedOtp] = useState<string>("489215");
  const [userOtpInput, setUserOtpInput] = useState<string>("");
  const [otpError, setOtpError] = useState<string>("");
  const [resendTimer, setResendTimer] = useState<number>(0);
  
  // Login Form Values
  const [loginUserCredential, setLoginUserCredential] = useState<string>("");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  const [showRegPassword, setShowRegPassword] = useState<boolean>(false);
  const [showLoginPassword, setShowLoginPassword] = useState<boolean>(false);

  // Pitch Presentation State
  const [showPitchDeck, setShowPitchDeck] = useState<boolean>(false);
  const [currentPitchSlide, setCurrentPitchSlide] = useState<number>(0);

  // Simulated Database of Verified Accounts
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([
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
  ]);

  // Notifications/Banner Alert
  const [banner, setBanner] = useState<{ message: string; type: "success" | "info" | "warning" } | null>({
    message: "Welcome to SurePath! Earn certified Skill Badges to qualify for high-paying gigs and micro-grants.",
    type: "info"
  });

  // --- LEARN (Academy) States ---
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [academySearch, setAcademySearch] = useState<string>("");
  const [agriSubCommand, setAgriSubCommand] = useState<string | null>(null);
  const [downloadingCourseId, setDownloadingCourseId] = useState<string | null>(null);
  const [activeQuizQuestionIndex, setActiveQuizQuestionIndex] = useState<number>(0);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<number[]>([]);
  const [showQuizResult, setShowQuizResult] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // --- EARN (Gig Hub) States ---
  const [gigTab, setGigTab] = useState<"Local" | "Digital">("Local");
  const [gigSearch, setGigSearch] = useState<string>("");
  const [selectedGigDetail, setSelectedGigDetail] = useState<Gig | null>(null);
  const [uploadProgress, setUploadProgress] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // --- EARN Direct Q&A Messaging States ---
  const [gigConversations, setGigConversations] = useState<Record<string, { id: string; role: "user" | "employer"; content: string; timestamp: string }[]>>({});
  const [chatInputText, setChatInputText] = useState<string>("");
  const [employerTypingState, setEmployerTypingState] = useState<Record<string, boolean>>({});

  // --- SELL (Trade / Bulk Buy) States ---
  const [sellCategory, setSellCategory] = useState<string>("All");
  const [showAddProductModal, setShowAddProductModal] = useState<boolean>(false);
  const [newProduct, setNewProduct] = useState({
    title: "",
    category: "Agriculture" as "Agriculture" | "Fisheries" | "Handmade" | "Services",
    price: "",
    unit: "kg",
    availableQty: "",
    location: "Kilifi Town Center",
    description: ""
  });

  // Track purchased items from D2C (with boda-boda arrivals)
  const [activeDeliveries, setActiveDeliveries] = useState<Array<{
    id: string;
    productTitle: string;
    bodaName: string;
    status: string;
    progressBar: number;
  }>>([]);

  // --- GROW (Founder / AI) States ---
  const [growTab, setGrowTab] = useState<"ai-coach" | "grants" | "mentors">("ai-coach");
  const [chatInputs, setChatInputs] = useState({
    sector: "Agriculture",
    budgetText: "$100",
    location: "Coast Region",
    message: ""
  });
  const [aiChatHistory, setAiChatHistory] = useState<ChatMessage[]>([
    {
      id: "ai-init-1",
      role: "model",
      content: "Habari! I am your **SurePath AI Business Coach**. Tell me about your micro-business dreams, budget, and local constraints. I will draft a sustainable business plan, and verify if your Trust Score lets you access interest-free startups capital!",
      timestamp: "11:25 AM"
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [bookedMentors, setBookedMentors] = useState<string[]>([]);

  // --- M-Pesa STK Push States ---
  const [stkPhone, setStkPhone] = useState<string>("+254 712 345678");
  const [stkAmount, setStkAmount] = useState<string>("25");
  const [stkStatus, setStkStatus] = useState<"idle" | "sending" | "prompt" | "processing" | "success">("idle");
  const [stkPin, setStkPin] = useState<string>("");
  const [stkError, setStkError] = useState<string>("");

  // --- Avatar Customization States ---
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);
  const [draftAvatar, setDraftAvatar] = useState<string>("");
  const [draftName, setDraftName] = useState<string>("");
  const [draftRole, setDraftRole] = useState<string>("");
  const [profileSaved, setProfileSaved] = useState<boolean>(false);
  const [avatarSeedInput, setAvatarSeedInput] = useState<string>("");
  const [avatarStyle, setAvatarStyle] = useState<string>("pixel-art");
  const [avatarCustomUrl, setAvatarCustomUrl] = useState<string>("");

  // Dynamic in-session state sync back into simulated registeredUsers database
  useEffect(() => {
    if (isLoggedIn && profile.name) {
      setRegisteredUsers((prev) =>
        prev.map((u) => {
          if (
            u.name.toLowerCase() === profile.name.toLowerCase() ||
            u.email.toLowerCase() === profile.name.toLowerCase()
          ) {
            return {
              ...u,
              avatar: profile.avatar,
              trustScore: profile.trustScore,
              badges: profile.badges,
              wallet: profile.wallet,
              courses: courses
            };
          }
          return u;
        })
      );
    }
  }, [profile, courses, isLoggedIn]);

  // 1. Initial Load from Persistent Backend database engine
  useEffect(() => {
    const fetchDB = async () => {
      try {
        const data = await loadDatabase();
        if (data) {
          if (data.registeredUsers && data.registeredUsers.length > 0) {
            setRegisteredUsers(data.registeredUsers);
            // Sync current profile automatically if logged in
            if (isLoggedIn) {
              const currentEmail = profile?.email;
              const matchingUser = data.registeredUsers.find(
                (u) => u.email === currentEmail || u.name === profile?.name
              );
              if (matchingUser) {
                setProfile({
                  name: matchingUser.name,
                  avatar: matchingUser.avatar,
                  role: matchingUser.role,
                  customAvatarUrl: matchingUser.customAvatarUrl,
                  trustScore: matchingUser.trustScore,
                  badges: matchingUser.badges,
                  wallet: matchingUser.wallet
                });
              }
            }
          }
          if (data.gigs && data.gigs.length > 0) {
            setGigs(data.gigs);
            
            // Auto-open specific shared gig if URL parameter matches
            try {
              const params = new URLSearchParams(window.location.search);
              const sharedGigIdParam = params.get("gig");
              if (sharedGigIdParam) {
                const matchedGig = data.gigs.find((g) => g.id === sharedGigIdParam);
                if (matchedGig) {
                  setActiveTab("earn");
                  setActiveSubTab("all");
                  setSelectedGigDetail(matchedGig);
                }
              }
            } catch (e) {
              console.error("Failed to parse gig URL parameter:", e);
            }
          }
          if (data.products && data.products.length > 0) {
            setProducts(data.products);
          }
          if (data.bulkGroups && data.bulkGroups.length > 0) {
            setBulkGroups(data.bulkGroups);
          }
          if (data.mentors && data.mentors.length > 0) {
            setMentors(data.mentors);
          }
          if (data.grants && data.grants.length > 0) {
            setGrants(data.grants);
          }
          if (data.activeDeliveries) {
            setActiveDeliveries(data.activeDeliveries);
          }
        }
      } catch (err) {
        console.error("Failed to load records on initialization:", err);
      } finally {
        setDbLoaded(true);
      }
    };
    fetchDB();
  }, [isLoggedIn]);

  // 2. Auto-Sync all state modifications back to Persistent Server-side dynamic DB
  useEffect(() => {
    if (!dbLoaded) return;
    const syncDB = async () => {
      await saveDatabase({
        registeredUsers,
        gigs,
        products,
        bulkGroups,
        mentors,
        grants,
        activeDeliveries
      });
    };
    syncDB();
  }, [dbLoaded, registeredUsers, gigs, products, bulkGroups, mentors, grants, activeDeliveries]);


  useEffect(() => {
    if (showAvatarModal) {
      setDraftAvatar(profile.avatar);
      setDraftName(profile.name);
      setDraftRole(profile.role);
      setProfileSaved(false);
    }
  }, [showAvatarModal, profile.avatar, profile.name, profile.role]);

  const AVATAR_PRESETS = [
    { name: "James", style: "pixel-art" },
    { name: "Amina", style: "pixel-art" },
    { name: "Chaka", style: "pixel-art" },
    { name: "Grace", style: "pixel-art" },
    { name: "Sarah", style: "avataaars" },
    { name: "Mwangi", style: "avataaars" },
    { name: "Kwame", style: "avataaars" },
    { name: "Leo", style: "avataaars" },
    { name: "Robo1", style: "bottts" },
    { name: "TechBoda", style: "bottts" },
    { name: "Mariam", style: "lorelei" },
    { name: "Kofi", style: "lorelei" },
  ];

  const EMOJI_OPTIONS = [
    "🧑‍💻", "👩‍🌾", "👷", "👩‍💼", "🚀", "🥑", "🍍", "🦁", "🦊", "⚡", "🌟", "🔥", "⚽", "🎮", "☕", "🍕", "🎨", "🌍"
  ];

  const handleSelectPreset = (preset: { name: string; style: string }) => {
    const url = `https://api.dicebear.com/7.x/${preset.style}/svg?seed=${encodeURIComponent(preset.name)}`;
    setDraftAvatar(url);
    setProfileSaved(false);
  };

  const handleApplyCustomSeed = () => {
    if (!avatarSeedInput.trim()) return;
    const url = `https://api.dicebear.com/7.x/${avatarStyle}/svg?seed=${encodeURIComponent(avatarSeedInput.trim())}`;
    setDraftAvatar(url);
    setAvatarSeedInput("");
    setProfileSaved(false);
  };

  const handleApplyCustomUrl = () => {
    if (!avatarCustomUrl.trim()) return;
    setDraftAvatar(avatarCustomUrl.trim());
    setAvatarCustomUrl("");
    setProfileSaved(false);
  };

  const handleSelectEmoji = (emoji: string) => {
    // Generate lovely embedded SVG string data URI representing the chosen emoji
    const url = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23eceff1" rx="20"/><text y="70" x="15" font-size="60">${emoji}</text></svg>`;
    setDraftAvatar(url);
    setProfileSaved(false);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 3 * 1024 * 1024) { // 3MB limit
        alert("Image upload limit exceeded. Please select a graphic file under 3MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setDraftAvatar(reader.result);
          setProfileSaved(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfileAvatar = () => {
    if (!draftName.trim()) {
      setBanner({
        message: "⚠️ Profile Name cannot be empty.",
        type: "error"
      });
      return;
    }
    setProfile(prev => ({ 
      ...prev, 
      name: draftName.trim(), 
      role: draftRole.trim(), 
      avatar: draftAvatar 
    }));
    setProfileSaved(true);
    setBanner({
      message: "✨ Profile information saved successfully!",
      type: "success"
    });
  };

  const handleSaveAndExit = () => {
    if (!draftName.trim()) {
      setBanner({
        message: "⚠️ Profile Name cannot be empty.",
        type: "error"
      });
      return;
    }
    setProfile(prev => ({ 
      ...prev, 
      name: draftName.trim(), 
      role: draftRole.trim(), 
      avatar: draftAvatar 
    }));
    setProfileSaved(true);
    setBanner({
      message: "✨ Profile information saved successfully!",
      type: "success"
    });
    setShowAvatarModal(false);
  };

  // Auto clear banners after 6s
  useEffect(() => {
    if (banner) {
      const t = setTimeout(() => setBanner(null), 7000);
      return () => clearTimeout(t);
    }
  }, [banner]);

  // Pre-populate chat welcoming line from Employer when selecting a gig
  useEffect(() => {
    if (selectedGigDetail) {
      const gigId = selectedGigDetail.id;
      if (!gigConversations[gigId]) {
        let welcomeMsg = `Habari! I am the hiring supervisor from ${selectedGigDetail.employer}. Thank you for your interest in our job "${selectedGigDetail.title}". We have deposited our secure budget of $${selectedGigDetail.budget}.00 in the escrow wallet. Feel free to ask me any clarifying questions about required tools, physical labor elements, or shift schedules here!`;
        
        if (selectedGigDetail.id === "gig-3") {
          welcomeMsg = `Hello translation specialist! I manage the digital tagging pipeline at Global AI Datasets Corp. This micro-gig transcribes short local dialects into clean Swahili text. Do you have any questions about how digital verification works on our remote platform before you apply?`;
        } else if (selectedGigDetail.id === "gig-4") {
          welcomeMsg = `Greetings! Please note that our cell diagnostics task requires a 'Hardware Repair Specialist' certified badge. If you have questions about our diagnostic docks or store hours, let me know!`;
        } else if (selectedGigDetail.id === "gig-5") {
          welcomeMsg = `Hi there! MerchMatrix tagging gives you rapid experience. Ask me anything about category errors or standard timelines before securing your slot.`;
        }

        setGigConversations((prev) => ({
          ...prev,
          [gigId]: [
            {
              id: `emp-welcome-${Date.now()}`,
              role: "employer",
              content: welcomeMsg,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]
        }));
      }
    }
  }, [selectedGigDetail, gigConversations]);

  // Resend OTP Countdown helper
  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [resendTimer]);

  // Periodic progress simulation for Boda-Boda deliveries
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDeliveries((prev) => {
        return prev
          .map((d) => {
            if (d.progressBar >= 100) return { ...d, status: "Delivered" };
            const nextProgress = d.progressBar + 20;
            return {
              ...d,
              progressBar: nextProgress,
              status: nextProgress >= 100 ? "Delivered" : "Boda-boda courier in transit..."
            };
          })
          .filter((d) => d.progressBar < 140); // keep a bit then clear
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // --- AUTH / ONBOARDING Handlers ---
  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");

    // 1. Full Name Validation
    // contain minimum of 10 characters, maximum of 25 characters, it should contain strictly letters and symbols but not special characters like @, #, etc. (and no numbers)
    const trimmedName = regName.trim();
    if (trimmedName === "") {
      setRegError("field required");
      return;
    }
    if (trimmedName.length < 10 || trimmedName.length > 25) {
      setRegError("Please fill your full name");
      return;
    }
    if (/\d/.test(trimmedName)) {
      setRegError("Full Name cannot contain numbers.");
      return;
    }
    // Strict block of special characters: @, #, $, %, ^, &, *, +, =, [, ], {, }, |, \, /, <, >, ?, ~, _
    if (/[@#\$%\^&\*\+=\[\]\{\}\|\\\/\<\>\?\~_]/.test(trimmedName)) {
      setRegError("Full Name must strictly contain letters and associated name punctuation (spaces, hyphens, periods, apostrophes, commas), and cannot contain special characters like @, #, etc.");
      return;
    }

    // 2. Email Address Validation
    // prefix/domain check ending with @gmail.com or @yahoo.com. It can have letters, numbers, symbols before that.
    const trimmedEmail = regEmail.trim().toLowerCase();
    if (!trimmedEmail) {
      setRegError("Please enter your email address.");
      return;
    }
    const endsWithGmail = trimmedEmail.endsWith("@gmail.com");
    const endsWithYahoo = trimmedEmail.endsWith("@yahoo.com");
    if (!endsWithGmail && !endsWithYahoo) {
      setRegError("Email Address must end with either @gmail.com or @yahoo.com.");
      return;
    }
    const emailPrefixRegex = /^[a-zA-Z0-9\._%+-]+@(gmail\.com|yahoo\.com)$/;
    if (!emailPrefixRegex.test(trimmedEmail)) {
      setRegError("Please enter a valid email address. It can contain letters, numbers, and standard symbols before @gmail.com or @yahoo.com.");
      return;
    }

    // 3. ID Number Validation
    // it should have a maximum of 8 characters and a minimum of 6 characters (numerical digits only)
    const trimmedId = regIdNumber.trim();
    if (!/^\d+$/.test(trimmedId)) {
      setRegError("Enter valid Id number");
      return;
    }
    if (trimmedId.length < 6 || trimmedId.length > 8) {
      setRegError("Enter valid id number");
      return;
    }

    // 4. Mobile / Phone (M-Pesa) Validation
    // valid number should have exactly 13 characters using format: +2547--
    const trimmedPhone = regPhone.trim().replace(/\s+/g, "");
    const isThirteenDigitFormat = /^\+2547\d{8}$/.test(trimmedPhone);
    if (!isThirteenDigitFormat || trimmedPhone.length !== 13) {
      setRegError("Enter valid mobile number");
      return;
    }

    const hasUppercase = /[A-Z]/.test(regPassword);
    const hasLowercase = /[a-z]/.test(regPassword);
    const hasNumber = /\d/.test(regPassword);
    const hasSymbol = /[^A-Za-z0-9]/.test(regPassword);

    if (regPassword.length < 6 || regPassword.length > 15 || !hasUppercase || !hasLowercase || !hasNumber || !hasSymbol) {
      setRegError("use strong password");
      return;
    }

    // Check if user already exists
    const exists = registeredUsers.some(
      (u) => u.email.toLowerCase() === regEmail.toLowerCase() || u.idNumber === regIdNumber
    );
    if (exists) {
      setRegError("An account with this Email or ID Number already exists.");
      return;
    }

    // Create new user directly
    const newUser = {
      name: regName.trim(),
      email: regEmail.trim(),
      idNumber: regIdNumber.trim(),
      phone: regPhone.trim(),
      password: regPassword,
      avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=" + encodeURIComponent(regName.trim() || "User"),
      trustScore: 0, // Starts with zero reputation rating
      role: "SurePath Member",
      badges: [], // No pre-loaded badges
      wallet: {
        balance: 0.0, // Empty M-Pesa balance
        escrowHold: 0.0,
        transactions: [] // Empty transaction history
      },
      courses: INITIAL_COURSES.map(c => ({
        ...c,
        progress: 0,
        isDownloaded: false
      })) // Completely reset course selection progress & history
    };

    setRegisteredUsers((prev) => [...prev, newUser]);

    // Clear registration form inputs so they are not saved or stored
    setRegName("");
    setRegEmail("");
    setRegIdNumber("");
    setRegPhone("");
    setRegPassword("");
    setRegError("");

    // Reset login inputs so nothing is pre-filled or pre-saved
    setLoginUserCredential("");
    setLoginPassword("");

    // Switch to login state directly
    setAuthStep("login");

    setBanner({
      message: "Account created successfully! Click log in below to decrypt your portal.",
      type: "success"
    });
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");

    if (userOtpInput.trim() !== generatedOtp) {
      setOtpError("❌ Invalid OTP Code. Please look at the terminal emulator check or press resend.");
      return;
    }

    // OTP correct! Add account into active list
    const newUser = {
      name: regName.trim(),
      email: regEmail.trim(),
      idNumber: regIdNumber.trim(),
      phone: regPhone.trim(),
      password: regPassword,
      avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=" + encodeURIComponent(regName.trim() || "User"),
      trustScore: 0, // Starts with zero reputation rating
      role: "SurePath Member",
      badges: [], // No pre-loaded badges
      wallet: {
        balance: 0.0, // Empty M-Pesa balance
        escrowHold: 0.0,
        transactions: [] // Empty transaction history
      },
      courses: INITIAL_COURSES.map(c => ({
        ...c,
        progress: 0,
        isDownloaded: false
      })) // Completely reset course selection progress & history
    };

    setRegisteredUsers((prev) => [...prev, newUser]);
    setAuthStep("verified-success");
    setBanner({
      message: "🎉 Email / OTP Verified successfully! Digital identity cleared.",
      type: "success"
    });
  };

  const handleResendOtp = () => {
    if (resendTimer > 0) return;
    const dynamicCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(dynamicCode);
    setUserOtpInput("");
    setOtpError("");
    setResendTimer(30);
    setBanner({
      message: `🔄 Fresh verification OTP code dispatched. local testing code: ${dynamicCode}`,
      type: "info"
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    const credential = loginUserCredential.trim().toLowerCase();
    const password = loginPassword;

    if (!credential || !password) {
      setLoginError("Please enter both username and password.");
      return;
    }

    // Find registered user match by matching username name, email, or id number
    const foundUser = registeredUsers.find(
      (u) =>
        (u.name.toLowerCase() === credential || 
         u.name.toLowerCase().replace(/\s+/g, "_") === credential ||
         u.email.toLowerCase() === credential || 
         u.idNumber === credential) &&
        u.password === password
    );

    if (!foundUser) {
      setLoginError("Wrong username or Password!");
      return;
    }

    // Set interactive state
    setProfile({
      name: foundUser.name,
      avatar: foundUser.avatar || "https://api.dicebear.com/7.x/pixel-art/svg?seed=" + encodeURIComponent(foundUser.name),
      role: foundUser.role || "SurePath Member",
      trustScore: foundUser.trustScore !== undefined ? foundUser.trustScore : 0,
      badges: foundUser.badges || [],
      wallet: foundUser.wallet || {
        balance: 0.0,
        escrowHold: 0.0,
        transactions: []
      }
    });

    const userCourses = foundUser.courses || INITIAL_COURSES.map(c => ({
      ...c,
      progress: 0,
      isDownloaded: false
    }));
    setCourses(userCourses);

    setIsLoggedIn(true);
    setLoginUserCredential("");
    setLoginPassword("");
    setBanner({
      message: "Successfully logged in!",
      type: "success"
    });
  };

  const handleQuickFill = (user: any) => {
    setLoginUserCredential(user.email);
    setLoginPassword(user.password);
  };

  // helper function to helper add transactions
  const addTransaction = (type: any, amount: number, description: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " Today";
    const newTx = {
      id: "tx-" + Math.random().toString(36).substr(2, 9),
      type,
      amount,
      description,
      timestamp,
      status: "Completed" as const
    };

    setProfile((prev) => {
      const updatedBalance =
        type === "Earned" || type === "Deposit" || type === "Escrow Release"
          ? prev.wallet.balance + amount
          : prev.wallet.balance - amount;

      const updatedEscrow =
        type === "Escrow Hold"
          ? prev.wallet.escrowHold + amount
          : type === "Escrow Release"
          ? prev.wallet.escrowHold - amount
          : prev.wallet.escrowHold;

      return {
        ...prev,
        wallet: {
          balance: parseFloat(updatedBalance.toFixed(2)),
          escrowHold: parseFloat(updatedEscrow.toFixed(2)),
          transactions: [...prev.wallet.transactions, newTx]
        }
      };
    });
  };

  // Handle direct question to specific gig employer
  const handleSendGigMessage = (gigId: string) => {
    if (!chatInputText.trim()) return;
    const userText = chatInputText.trim();
    setChatInputText("");

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: "gig-msg-user-" + Date.now(),
      role: "user" as const,
      content: userText,
      timestamp
    };

    // Update state to append user message
    setGigConversations((prev) => ({
      ...prev,
      [gigId]: [...(prev[gigId] || []), userMsg]
    }));

    // Trigger simulated typing indicator
    setEmployerTypingState((prev) => ({
      ...prev,
      [gigId]: true
    }));

    // Determine high-fidelity response based on keyword triggers
    setTimeout(() => {
      let replyContent = "Thank you for asking! We are currently looking for diligent workers who want to establish a steady income trail on SurePath. We recommend completing courses relevant to our sector.";

      const lowerText = userText.toLowerCase();

      if (gigId === "gig-1") { // Yam Farm Harvesting Helper at Agri-Coop Farms Limited
        if (["tool", "bring", "wear", "equip", "boot", "shovel", "mud"].some(kw => lowerText.includes(kw))) {
          replyContent = "Great question! We provide all digging forks, sorting sacks, and physical gear here. You only need to wear closed-toe shoes or boots and clothes you don't mind getting muddy!";
        } else if (["pay", "money", "escrow", "m-pesa", "cash", "grant", "receive"].some(kw => lowerText.includes(kw))) {
          replyContent = "Our contract budget is fully secured in the SurePath escrow wallet before posting. Once our co-op supervisor approves the sorted crop bags, the escrow funds transfer instantly to your mobile phone savings wallet.";
        } else if (["time", "clock", "start", "hours", "late", "duration"].some(kw => lowerText.includes(kw))) {
          replyContent = "We start at 8:00 AM sharp at Chonyi Farm Ridge. The work lasts about 4 to 5 hours, depending on our cooperative packing speed.";
        }
      } else if (gigId === "gig-2") { // Fresh Sardine Scale & Clean Assistant at Sharki Artisanal Fishers
        if (["wear", "tools", "glove", "apron", "clean", "gear"].some(kw => lowerText.includes(kw))) {
          replyContent = "We supply durable scaling knives, scrub buckets, and heavy-duty rubber gloves. Be sure to wear an apron or splash-resistant clothes since scaling fish generates quite a lot of spray!";
        } else if (["early", "time", "start", "hour", "clock", "morning"].some(kw => lowerText.includes(kw))) {
          replyContent = "Our artisanal boats land at 5:00 AM, so we start preparations by 5:15 AM to beat the coastal heat. The shift is efficient and usually wraps up by 9:00 AM.";
        } else if (["pay", "escrow", "m-pesa", "rate", "cash"].some(kw => lowerText.includes(kw))) {
          replyContent = "The $30.00 contract payout is fully escrow-funded. Once the cleaning table is tidy and items are stacked, our captain releases payment right on the beach!";
        }
      } else if (gigId === "gig-3") { // Translate Swahili Audio Snippets at Global AI Datasets Corp
        if (["pc", "phone", "computer", "laptop", "device", "internet", "data"].some(kw => lowerText.includes(kw))) {
          replyContent = "This is fully digital and optimized for low bandwidth. You can listen and type directly on any basic smartphone — no computer required! Using earphones is highly recommended to catch spelling nuances.";
        } else if (["deadline", "time", "expire", "days", "when"].some(kw => lowerText.includes(kw))) {
          replyContent = "You have full schedule flexibility! Once you are approved, you have 48 hours to complete and submit transcribing the 50 short snippets inside your remote digital workspace.";
        } else if (["guide", "rule", "slang", "type", "grammar"].some(kw => lowerText.includes(kw))) {
          replyContent = "Please transcribe exactly what you hear verbatim. Include colloquialisms and contractions rather than translating to formal Swahili or English. The exact native spellings are what we look for.";
        }
      } else if (gigId === "gig-4") { // Storefront Smartphone Diagnostic Check at QuickFix Cellular Station
        if (["badge", "certificate", "qualified", "require", "quiz", "need"].some(kw => lowerText.includes(kw))) {
          replyContent = "Yes, having passed our brief 'Hardware Repair Specialist' training and quiz inside the SurePath Academy is required, as we deal with fragile client devices.";
        } else if (["tools", "gear", "pc", "software", "meter", "solder"].some(kw => lowerText.includes(kw))) {
          replyContent = "No need to bring any tools! We have the diagnostics dock, multi-meters, and USB test leads set up for you at our shop workbench.";
        } else if (["hour", "time", "shift", "when", "open"].some(kw => lowerText.includes(kw))) {
          replyContent = "The storefront is open from 9:00 AM to 6:00 PM. Once contracted, you can come by and complete your 3-hour diagnostics batch whenever you are free.";
        }
      } else if (gigId === "gig-5") { // E-Commerce Mock Product Tagging at MerchMatrix AI Solutions
        if (["internet", "data", "how", "offline", "bundle"].some(kw => lowerText.includes(kw))) {
          replyContent = "We are fully offline-friendly! You can download the 100 clothes images when you are connected on free town Wi-Fi, label them offline, and upload the small text file later to save mobile money data costs.";
        } else if (["mistake", "wrong", "fail", "error", "grading"].some(kw => lowerText.includes(kw))) {
          replyContent = "No stress! Our interface lets you review items that don't match the general tag pool so you can correct mistakes and obtain a 100% completion rate without penalty.";
        }
      }

      setGigConversations((prev) => ({
        ...prev,
        [gigId]: [
          ...(prev[gigId] || []),
          {
            id: "gig-msg-emp-" + Date.now(),
            role: "employer" as const,
            content: replyContent,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      }));

      setEmployerTypingState((prev) => ({
        ...prev,
        [gigId]: false
      }));
    }, 1200);
  };

  // Filtered lists for Search integration
  const filteredCourses = courses.filter((course) => {
    if (agriSubCommand && course.category === "Agriculture") {
      const titleLower = course.title.toLowerCase();
      const descLower = course.description.toLowerCase();
      // Match key parts of sub-commands
      const cleanSub = agriSubCommand.toLowerCase().trim();
      let match = titleLower.includes(cleanSub) || descLower.includes(cleanSub);
      
      // Fuzzy helper for words like "maintaince" -> "maintenance" or "conservation" -> "conversation"
      if (cleanSub.includes("maintain") || cleanSub.includes("upkeep")) {
        match = match || titleLower.includes("maintain") || titleLower.includes("upkeep");
      }
      if (cleanSub.includes("convers") || cleanSub.includes("conserv")) {
        match = match || titleLower.includes("conserv") || titleLower.includes("practice");
      }
      
      if (!match) return false;
    }

    if (!academySearch.trim()) return true;
    const query = academySearch.toLowerCase().trim();
    return (
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.badgeToEarn.name.toLowerCase().includes(query)
    );
  });

  const filteredGigs = gigs
    .filter((g) => g.type === gigTab)
    .filter((g) => {
      if (!gigSearch.trim()) return true;
      const query = gigSearch.toLowerCase().trim();
      return (
        g.title.toLowerCase().includes(query) ||
        g.description.toLowerCase().includes(query) ||
        g.employer.toLowerCase().includes(query) ||
        (g.location && g.location.toLowerCase().includes(query)) ||
        g.skillsNeeded.some((skill) => skill.toLowerCase().includes(query))
      );
    });

  // Deposit or cash-out handler
  const handleOnDeposit = (amount: number) => {
    addTransaction("Deposit", amount, "Funded wallet with M-Pesa mobile money");
    setBanner({
      message: `Successfully loaded +$${amount.toFixed(2)} to your SurePath wallet.`,
      type: "success"
    });
  };

  const handleOnWithdraw = (amount: number, fee: number) => {
    // Deduct amount + fee
    addTransaction("Withdrawal", amount, `Cashed out cash at certified agent (-$${amount.toFixed(2)})`);
    addTransaction("Withdrawal", fee, "Network processing carrier fee");
    setBanner({
      message: `Cash Out request sent. Visit your nearest neighborhood agent to receive $${amount.toFixed(2)} cash.`,
      type: "success"
    });
  };

  // --- M-Pesa STK Push Simulation handlers ---
  const initiateMpesaSTKPush = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stkPhone.trim()) {
      setStkError("Phone number is required.");
      return;
    }
    const amountVal = parseFloat(stkAmount);
    if (isNaN(amountVal) || amountVal <= 0) {
      setStkError("Please enter a valid amount greater than 0.");
      return;
    }
    setStkError("");
    setStkStatus("sending");
    setStkPin("");

    // Simulate sending STK request to Safaricom API router
    setTimeout(() => {
      setStkStatus("prompt");
    }, 1200);
  };

  const handleMpesaPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stkPin.length !== 4 || !/^\d{4}$/.test(stkPin)) {
      setStkError("Enter your 4-digit M-Pesa secure PIN.");
      return;
    }
    setStkError("");
    setStkStatus("processing");

    // Simulate Safaricom payment gateway validation
    setTimeout(() => {
      const amountVal = parseFloat(stkAmount);
      addTransaction("Deposit", amountVal, `Simulated M-Pesa STK Push Top-up (${stkPhone})`);
      setStkStatus("success");
      setBanner({
        message: `M-Pesa STK Push top-up of $${amountVal.toFixed(2)} completed successfully!`,
        type: "success"
      });
      
      // Auto-reset state to idle after some seconds
      setTimeout(() => {
        setStkStatus("idle");
        setStkAmount("25");
      }, 3000);
    }, 1800);
  };

  const cancelStkPush = () => {
    setStkStatus("idle");
    setStkError("");
    setStkPin("");
  };

  // --- ACADEMY: Actions ---
  const triggerOfflineDownload = (courseId: string) => {
    setDownloadingCourseId(courseId);
    let pct = 0;
    const interval = setInterval(() => {
      pct += 25;
      if (pct > 100) {
        clearInterval(interval);
        setDownloadingCourseId(null);
        setCourses((prev) =>
          prev.map((c) => (c.id === courseId ? { ...c, isDownloaded: true } : c))
        );
        setBanner({
          message: "Course content downloaded successfully! Optimized for offline mobile study without data charges.",
          type: "success"
        });
      }
    }, 450);
  };

  const handleStartQuiz = (course: Course) => {
    setSelectedCourse(course);
    setActiveQuizQuestionIndex(0);
    setSelectedQuizAnswers([]);
    setShowQuizResult(false);
    setQuizScore(0);
  };

  const handleAnswerSelect = (optionIndex: number) => {
    const updatedAnswers = [...selectedQuizAnswers];
    updatedAnswers[activeQuizQuestionIndex] = optionIndex;
    setSelectedQuizAnswers(updatedAnswers);
  };

  const handleNextQuizQuestion = () => {
    if (activeQuizQuestionIndex < (selectedCourse?.quiz.questions.length || 0) - 1) {
      setActiveQuizQuestionIndex(activeQuizQuestionIndex + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      selectedCourse?.quiz.questions.forEach((q, idx) => {
        if (selectedQuizAnswers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });
      setQuizScore(correctCount);
      setShowQuizResult(true);

      const isPassed = correctCount >= (selectedCourse?.quiz.passingScore || 2);
      if (isPassed) {
        const badge = selectedCourse?.badgeToEarn;
        if (badge) {
          // Check if badge is already earned
          const alreadyEarned = profile.badges.some((b) => b.id === badge.id);
          if (!alreadyEarned) {
            setProfile((prev) => ({
              ...prev,
              trustScore: Math.min(100, prev.trustScore + 10), // Boost trust score!
              badges: [...prev.badges, badge]
            }));
            setBanner({
              message: `🎉 Outstanding! You passed with ${correctCount}/${selectedCourse?.quiz.questions.length}! Unlocked verified badge: "${badge.name}" and your Trust Score rose to ${Math.min(100, profile.trustScore + 10)}!`,
              type: "success"
            });
          } else {
            setBanner({
              message: `You passed with ${correctCount}/${selectedCourse?.quiz.questions.length}! You already hold this badge on your digital ID.`,
              type: "success"
            });
          }
        }
      }
    }
  };

  // --- OPPORTUNITY HUB: Gigs Actions ---
  const applyForGig = (gig: Gig) => {
    // Check if user has sufficient badge requirement
    if (gig.id === "gig-4") {
      const hasHardwareBadge = profile.badges.some((b) => b.id === "badge-mobile");
      if (!hasHardwareBadge) {
        setBanner({
          message: "⚠️ Verification Failure: Employer requires the 'Hardware Repair Specialist' certified badge.",
          type: "warning"
        });
        return;
      }
    }

    setGigs((prev) =>
      prev.map((g) => (g.id === gig.id ? { ...g, status: "Applied" } : g))
    );
    setBanner({
      message: `Applied to ${gig.title}. The employer's budget ($${gig.budget}.00) has been successfully locked in SurePath Escrow to guarantee your payment.`,
      type: "success"
    });

    // Automatically transition to 'In_Progress'
    setTimeout(() => {
      setGigs((prev) =>
        prev.map((g) => {
          if (g.id === gig.id) {
            // Put held funds in Escrow count
            setProfile((curr) => ({
              ...curr,
              wallet: {
                ...curr.wallet,
                escrowHold: curr.wallet.escrowHold + gig.budget
              }
            }));
            return { ...g, status: "In_Progress", escrowStatus: "Funded" };
          }
          return g;
        })
      );
    }, 1500);
  };

  const submitGigWork = (gig: Gig) => {
    setUploadProgress(true);
    setTimeout(() => {
      setUploadProgress(false);
      setUploadedFile("photo_verification_submitting.jpg");
      setGigs((prev) =>
        prev.map((g) => (g.id === gig.id ? { ...g, status: "To_Review" } : g))
      );
      setBanner({
        message: "Work submission submitted with photograph/proof receipt. Employer is verifying.",
        type: "info"
      });

      // Quick auto-approval by employer
      setTimeout(() => {
        setGigs((prev) =>
          prev.map((g) => {
            if (g.id === gig.id) {
              return { ...g, status: "Completed", escrowStatus: "Released" };
            }
            return g;
          })
        );
        // Release Escrow & Add earnings + stats points
        setProfile((curr) => {
          const transTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " Today";
          const refundEscrow = curr.wallet.escrowHold - gig.budget;
          const updatedBalance = curr.wallet.balance + gig.budget;
          const newTx = {
            id: "tx-gig-earn-" + gig.id,
            type: "Earned" as const,
            amount: gig.budget,
            description: `Earned from gig work: ${gig.title}`,
            timestamp: transTimestamp,
            status: "Completed" as const
          };

          return {
            ...curr,
            trustScore: Math.min(100, curr.trustScore + 5), // reputation +5
            wallet: {
              ...curr.wallet,
              balance: parseFloat(updatedBalance.toFixed(2)),
              escrowHold: parseFloat(refundEscrow.toFixed(2)),
              transactions: [...curr.wallet.transactions, newTx]
            }
          };
        });

        setBanner({
          message: `🎉 Payoff! Work approved. $${gig.budget.toFixed(2)} moved from escrow to your wallet balance. Trust Score +5!`,
          type: "success"
        });
        setUploadedFile(null);
        setSelectedGigDetail(null);
      }, 3000);

    }, 1000);
  };

  // --- SELL: D2C & Bulk Pool Actions ---
  const handlePurchaseProduct = (product: Product) => {
    const totalCost = product.price + product.bodaBodaDelivery.deliveryFee;
    if (profile.wallet.balance < totalCost) {
      setBanner({
        message: `Insufficient Wallet balance. You need $${totalCost.toFixed(2)} to purchase & cover local boda-boda dispatch fee.`,
        type: "warning"
      });
      return;
    }

    addTransaction("Paid", product.price, `Purchased 1 ${product.unit} of ${product.title}`);
    addTransaction("Paid", product.bodaBodaDelivery.deliveryFee, `Dispatched Boda-Boda driver: ${product.bodaBodaDelivery.driverName}`);

    // Update product qty
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, availableQty: p.availableQty - 1 } : p))
    );

    // Track active boda delivery
    setActiveDeliveries((prev) => [
      ...prev,
      {
        id: "del-" + Math.random().toString(36).substr(2, 9),
        productTitle: product.title,
        bodaName: product.bodaBodaDelivery.driverName,
        status: "Boda-Boda Courier Dispatched...",
        progressBar: 15
      }
    ]);

    setBanner({
      message: `Ordered ${product.title}! Boda-Boda driver ${product.bodaBodaDelivery.driverName} has been summoned.`,
      type: "success"
    });
  };

  const handleJoinBulkGroup = (group: BulkGroupBuy) => {
    if (profile.wallet.balance < group.pricePerMember) {
      setBanner({
        message: `Insufficient wallet balance to join bulk purchasing group. You need at least $${group.pricePerMember.toFixed(2)}.`,
        type: "warning"
      });
      return;
    }

    addTransaction("Bulk Buy", group.pricePerMember, `Joined collective seed/net purchasing pool: ${group.title}`);

    setBulkGroups((prev) =>
      prev.map((b) => {
        if (b.id === group.id) {
          const nextCount = b.membersJoined + 1;
          const status = nextCount >= b.maxMembers ? "Succeeded" : "Collecting";
          if (status === "Succeeded") {
            setBanner({
              message: `🎉 Group purchase succeeded! All neighbors secured bulk products at 45% discount value. Stock has been dispatched to community point.`,
              type: "success"
            });
          } else {
            setBanner({
              message: `Joined purchasing pool successfully. ${b.maxMembers - nextCount} slots remaining before wholesale order is dispatched.`,
              type: "success"
            });
          }
          return {
            ...b,
            membersJoined: nextCount,
            status,
            groupMemberAvatars: [...b.groupMemberAvatars, profile.avatar]
          };
        }
        return b;
      })
    );
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(newProduct.price);
    const qtyNum = parseInt(newProduct.availableQty);

    if (isNaN(priceNum) || isNaN(qtyNum) || !newProduct.title) {
      alert("Please fill out all product details correctly.");
      return;
    }

    const item: Product = {
      id: "prod-custom-" + Math.random().toString(36).substr(2, 9),
      title: newProduct.title,
      category: newProduct.category,
      sellerName: profile.name,
      sellerAvatar: profile.avatar,
      price: priceNum,
      unit: newProduct.unit,
      availableQty: qtyNum,
      location: newProduct.location,
      description: newProduct.description || "Fresh crop listings from local rural smallholder.",
      bodaBodaDelivery: {
        driverName: "Moses Boda (Assigned)",
        driverPhone: "+254 701 999 888",
        status: "Available",
        deliveryFee: 1.5
      }
    };

    setProducts((prev) => [item, ...prev]);
    setNewProduct({
      title: "",
      category: "Agriculture",
      price: "",
      unit: "kg",
      availableQty: "",
      location: "Kilifi Town Center",
      description: ""
    });
    setProfile(prev => ({
      ...prev,
      trustScore: Math.min(100, prev.trustScore + 3) // boost trust score for entrepreneurial listing!
    }));
    setShowAddProductModal(false);
    setBanner({
      message: `Item Listed on Trade Post successfully! Your custom boda-boda courier has been linked to your shop. Trust Score +3!`,
      type: "success"
    });
  };

  // --- GROW: AI Business Planner Chat & Micro-Grants ---
  const sendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInputs.message.trim() || isAiLoading) return;

    const userText = chatInputs.message;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newUserMsg: ChatMessage = {
      id: "msg-user-" + Date.now(),
      role: "user",
      content: userText,
      timestamp
    };

    setAiChatHistory((prev) => [...prev, newUserMsg]);
    setChatInputs((prev) => ({ ...prev, message: "" }));
    setIsAiLoading(true);

    try {
      // Build proper history for the backend
      const fullHistory = aiChatHistory.concat(newUserMsg).map((msg) => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/business-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: fullHistory,
          sector: chatInputs.sector,
          budgetText: chatInputs.budgetText,
          location: chatInputs.location
        })
      });

      if (!res.ok) {
        throw new Error("Failed to consult AI Coach server.");
      }

      const data = await res.json();
      setAiChatHistory((prev) => [
        ...prev,
        {
          id: "msg-ai-" + Date.now(),
          role: "model",
          content: data.content,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error(err);
      setAiChatHistory((prev) => [
        ...prev,
        {
          id: "msg-ai-error-" + Date.now(),
          role: "model",
          content: "❌ Oh! It looks like there was a small connection error with the AI engine. Be sure your server is online. For now, you can keep planning using the local mentors below!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleApplyForGrant = (grant: MicroGrant) => {
    // Requirements checklist
    if (profile.trustScore < grant.minTrustScore) {
      setBanner({
        message: `⚠️ Requirements not met: Your Trust Score is ${profile.trustScore}, but provider requires minimum ${grant.minTrustScore}. Complete lessons & gigs first!`,
        type: "warning"
      });
      return;
    }

    // Specific aquaculture check
    if (grant.id === "g-2") {
      const hasCoastalBadge = profile.badges.some((b) => b.id === "badge-fish");
      if (!hasCoastalBadge) {
        setBanner({
          message: "⚠️ Verification Failure: Provider requires holding the 'Certified Coastal Harvester' badge.",
          type: "warning"
        });
        return;
      }
    }

    // Apply
    setGrants((prev) =>
      prev.map((g) => (g.id === grant.id ? { ...g, status: "Approved" } : g))
    );

    // Deposit Grant in Wallet Available Funds
    addTransaction("Earned", grant.amount, `Approved Startup Micro-grant from ${grant.provider}`);

    // Increase trust score
    setProfile((prev) => ({
      ...prev,
      trustScore: Math.min(100, prev.trustScore + 8) // +8 trust score!
    }));

    setBanner({
      message: `🎉 CONGRATULATIONS! Your application was auto-approved! $${grant.amount}.00 startup grant has been deposited as mobile money directly into your SurePath wallet. Trust Score +8!`,
      type: "success"
    });
  };

  const handleBookMentor = (mentor: Mentor) => {
    if (bookedMentors.includes(mentor.id)) {
      setBanner({
        message: `You already booked a call with ${mentor.name} on ${mentor.nextAvailable}.`,
        type: "info"
      });
      return;
    }
    setBookedMentors((prev) => [...prev, mentor.id]);
    setProfile(prev => ({
      ...prev,
      trustScore: Math.min(100, prev.trustScore + 2) // slight reward for taking initiative!
    }));
    setBanner({
      message: `📅 Mentor call booked with ${mentor.name} for ${mentor.nextAvailable}. A calendar reminder has been linked. Trust Score +2!`,
      type: "success"
    });
  };

  if (!isLoggedIn) {
    return (
      <div id="surepath-app-root" className="min-h-screen bg-white flex flex-col font-sans text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
        {/* Banner / Success Alerts */}
        {banner && (
          <div
            id="surepath-global-alert"
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-2xl translate-y-0 transition-transform duration-300 p-4 rounded-xl border shadow-lg flex items-start gap-3 ${
              banner.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : banner.type === "warning"
                ? "bg-amber-50 border-amber-200 text-amber-800"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {banner.type === "success" ? (
                <CheckCircle className="text-emerald-600" size={18} />
              ) : banner.type === "warning" ? (
                <AlertCircle className="text-amber-600" size={18} />
              ) : (
                <Sparkles className="text-teal-600" size={18} />
              )}
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold">{banner.message}</p>
            </div>
            <button
              onClick={() => setBanner(null)}
              className="text-[10px] font-bold uppercase tracking-wider underline opacity-75 hover:opacity-100 ml-2 cursor-pointer text-slate-600"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Interactive Onboarding Engine Content */}
        <div id="auth-gate-container" className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-60px)] p-4 md:p-10 text-slate-800 relative overflow-hidden select-none">
          {/* Background Image of Coconut Trees covering the entire part above system footer */}
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(15, 5, 0, 0.25), rgba(30, 8, 0, 0.5)), url('https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&w=1920&q=80')` 
            }}
          />

          {/* Ambient background glows */}
          <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-teal-500/10 blur-[120px] z-0" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-emerald-500/10 blur-[120px] z-0" />

          {/* Header Block */}
          <div className="w-full max-w-4xl flex flex-col items-center text-center mt-4 mb-4 z-10 shrink-0">
            <div className="flex items-center gap-3 mb-3">
              <SurePathLogo className="w-14 h-14 md:w-16 md:h-16 animate-fade-in" />
              <div className="text-left">
                <span className="text-2xl font-black tracking-tight text-white font-display block leading-none">SurePath</span>
                <span className="text-xs text-teal-300 font-mono font-bold tracking-widest uppercase block mt-1">ECOMOMICS</span>
              </div>
            </div>
            
            <p className="text-white text-xs md:text-sm max-w-lg leading-relaxed mt-1 font-medium">
              Welcome to Surepath, your path to endless opportunity!
            </p>
          </div>

          {/* Form and View Gate */}
          <div className="w-full max-w-xl z-10 transition-all duration-300 font-sans">
            

            {/* Interactive Mode Toggles */}
            <div className="flex bg-white/85 backdrop-blur-md border border-slate-200/80 rounded-2xl p-1 mb-6 max-w-xs mx-auto">
              <button
                id="toggle-login-tab"
                onClick={() => {
                  setAuthStep("login");
                  setHasChosenMode(true);
                  setRegError("");
                  setLoginError("");
                  // Clear registration data when choosing Already registered
                  setRegName("");
                  setRegEmail("");
                  setRegIdNumber("");
                  setRegPhone("");
                  setRegPassword("");
                }}
                className={`flex-1 py-1.5 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  hasChosenMode && authStep === "login"
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-600/10"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Already registered?
              </button>
              <button
                id="toggle-create-account-tab"
                onClick={() => {
                  setAuthStep("create-account");
                  setHasChosenMode(true);
                  setRegError("");
                  setLoginError("");
                  // Clear credentials data when choosing Not registered
                  setLoginUserCredential("");
                  setLoginPassword("");
                }}
                className={`flex-1 py-1.5 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  hasChosenMode && authStep === "create-account"
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-600/10"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Not registered?
              </button>
            </div>
            
            {/* 1. CREATE ACCOUNT STAGE */}
            {hasChosenMode && authStep === "create-account" && (
              <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-teal-500" />
                
                <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-6 flex items-center gap-2">
                  <User size={18} className="text-teal-600" />
                  Personal Details
                </h2>

                {regError && (
                  <div className="p-3.5 mb-5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{regError}</span>
                  </div>
                )}

                <form onSubmit={handleCreateAccount} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><User size={13} /></div>
                      <input 
                        type="text" 
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="" 
                        className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">Email Address</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Mail size={13} /></div>
                        <input 
                          type="text" 
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="" 
                          className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">ID Number</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Award size={13} /></div>
                        <input 
                          type="text" 
                          required
                          value={regIdNumber}
                          onChange={(e) => setRegIdNumber(e.target.value)}
                          placeholder="" 
                          maxLength={8}
                          className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">Mobile / Phone (M-Pesa)</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Phone size={13} /></div>
                        <input 
                          type="text" 
                          required
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="" 
                          maxLength={13}
                          className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">Create Password</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Lock size={13} /></div>
                        <input 
                          type={showRegPassword ? "text" : "password"} 
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="use combination of letters,numbers & symbols, at least one uppercase and one lower case" 
                          maxLength={15}
                          className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-10 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                          title={showRegPassword ? "Hide password" : "Show password"}
                        >
                          {showRegPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 px-4 font-bold rounded-xl text-xs bg-teal-600 border border-teal-500 hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/15 cursor-pointer text-white flex items-center justify-center gap-1.5 transition-all mt-6"
                  >
                    <span>Create Account</span>
                    <ChevronRight size={13} />
                  </button>
                </form>
              </div>
            )}

            {/* 4. LOGIN SECURE PORTAL STAGE */}
            {hasChosenMode && authStep === "login" && (
              <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-teal-500" />
                

                <p className="text-xs text-slate-600 mb-6 font-medium text-center">Welcome back! login to your dash board now</p>

                {loginError && (
                  <div className="p-3.5 mb-5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono font-medium">Username</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><User size={13} /></div>
                      <input 
                        type="text" 
                        required
                        value={loginUserCredential}
                        onChange={(e) => setLoginUserCredential(e.target.value)}
                        placeholder="" 
                        className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Lock size={13} /></div>
                      <input 
                        type={showLoginPassword ? "text" : "password"} 
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="" 
                        className="w-full bg-slate-50 border border-black rounded-xl pl-9 pr-10 py-2.5 text-xs text-slate-950 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-500/30 placeholder-slate-450 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        title={showLoginPassword ? "Hide password" : "Show password"}
                      >
                        {showLoginPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 px-4 font-bold rounded-xl text-xs bg-teal-600 border border-teal-500 hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/15 cursor-pointer text-white flex items-center justify-center gap-1.5 transition-all mt-6 font-bold"
                  >
                    <span>LOG IN</span>
                    <ChevronRight size={13} />
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>

        {/* FOOTER BAR */}
        <footer id="auth-page-footer" className="bg-blue-950 border-t border-blue-900/60 py-4 text-emerald-400 font-bold italic text-xs text-center select-none z-10 font-sans w-full mt-auto">
          <span>Developed by M.K morris • @2026 surepath ecomimics • All rights reserved</span>
        </footer>
      </div>
    );
  }

  return (
    <div id="surepath-app-root" className="min-h-screen bg-white flex flex-col font-sans text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
      {/* Banner / Success Alerts */}
      {banner && (
        <div
          id="surepath-global-alert"
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-2xl translate-y-0 transition-transform duration-300 p-4 rounded-xl border shadow-lg flex items-start gap-3 ${
            banner.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : banner.type === "warning"
              ? "bg-amber-50 border-amber-200 text-amber-800"
              : "bg-slate-50 border-slate-200 text-slate-800"
          }`}
        >
          <div className="shrink-0 mt-0.5">
            {banner.type === "success" ? (
              <CheckCircle className="text-emerald-600" size={18} />
            ) : banner.type === "warning" ? (
              <AlertCircle className="text-amber-600" size={18} />
            ) : (
              <Sparkles className="text-teal-600" size={18} />
            )}
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold">{banner.message}</p>
          </div>
          <button
            onClick={() => setBanner(null)}
            className="text-[10px] font-bold uppercase tracking-wider underline opacity-75 hover:opacity-100 ml-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Container */}
      <div id="master-layout-grid" className="flex flex-1 flex-col min-h-screen overflow-hidden bg-slate-50/20">
        
        {/* TOP LEVEL HORIZONTAL NAVIGATION BAR */}
        <header className="bg-white border-b border-slate-200 w-full sticky top-0 z-40 shrink-0 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 gap-4">
              
              {/* Center Navigation Commands: Arranged Horizontally */}
              <nav className="flex flex-wrap items-center gap-1 py-1 px-2 no-scrollbar">
                <button
                  id="tab-btn-dashboard"
                  onClick={() => handleTabChange("dashboard")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                    activeTab === "dashboard"
                      ? "bg-teal-50 border-teal-100 text-teal-700 shadow-xs"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-955"
                  }`}
                >
                  <User size={13} className={activeTab === "dashboard" ? "text-teal-600 font-bold" : "text-slate-400"} />
                  <span>Dashboard</span>
                </button>

                <button
                  id="tab-btn-learn"
                  onClick={() => handleTabChange("learn")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                    activeTab === "learn"
                      ? "bg-teal-50 border-teal-100 text-teal-700 shadow-xs"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-955"
                  }`}
                >
                  <BookOpen size={13} className={activeTab === "learn" ? "text-teal-600 font-bold" : "text-slate-400"} />
                  <span>Learn</span>
                </button>

                <button
                  id="tab-btn-earn"
                  onClick={() => handleTabChange("earn")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                    activeTab === "earn"
                      ? "bg-teal-50 border-teal-100 text-teal-700 shadow-xs"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-955"
                  }`}
                >
                  <Briefcase size={13} className={activeTab === "earn" ? "text-teal-600 font-bold" : "text-slate-400"} />
                  <span>Earn</span>
                </button>

                <button
                  id="tab-btn-sell"
                  onClick={() => handleTabChange("sell")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                    activeTab === "sell"
                      ? "bg-teal-50 border-teal-100 text-teal-700 shadow-xs"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-955"
                  }`}
                >
                  <ShoppingBag size={13} className={activeTab === "sell" ? "text-teal-600 font-bold" : "text-slate-400"} />
                  <span>Sell</span>
                </button>

                <button
                  id="tab-btn-grow"
                  onClick={() => handleTabChange("grow")}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shrink-0 cursor-pointer border ${
                    activeTab === "grow"
                      ? "bg-teal-50 border-teal-100 text-teal-700 shadow-xs"
                      : "bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-955"
                  }`}
                >
                  <TrendingUp size={13} className={activeTab === "grow" ? "text-teal-600 font-bold" : "text-slate-400"} />
                  <span>Grow</span>
                </button>
              </nav>

              {/* Right Profile Summary & Log out */}
              <div className="flex items-center gap-3 shrink-0">
                <div 
                  className="hidden md:flex flex-col text-right cursor-pointer"
                  onClick={() => setShowAvatarModal(true)}
                  title="Change Profile Picture"
                >
                  <span className="text-xs font-bold text-slate-800 leading-tight block">{profile.name}</span>
                  <span className="text-[10px] text-slate-500 font-medium block">
                    Reputation: <b className="text-teal-600">{profile.trustScore}</b>/100
                  </span>
                </div>

                <div 
                  className="relative group cursor-pointer transition-transform hover:scale-105 shrink-0" 
                  onClick={() => setShowAvatarModal(true)}
                  title="Change Profile Picture"
                >
                  <img
                    src={profile.avatar || "https://api.dicebear.com/7.x/pixel-art/svg?seed=James"}
                    alt="Profile Avatar"
                    className="w-8 h-8 rounded-xl bg-slate-150 border border-slate-200 object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-teal-600 text-white rounded-full p-0.5 opacity-90 shadow-sm flex items-center justify-center">
                    <Edit size={8} />
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setHasChosenMode(false);
                    setBanner({
                      message: "🔒 You have been logged out successfully.",
                      type: "info"
                    });
                  }}
                  className="p-1 px-2.5 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-150 text-[10px] uppercase font-bold tracking-wider rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                  title="Log Out of your SurePath account"
                  id="header-logout-button-main"
                >
                  <LogOut size={12} />
                  <span className="hidden sm:inline">Log Out</span>
                </button>
              </div>

            </div>
          </div>

          {/* HORIZONTAL SECONDARY SUB-NAVIGATION BAR (Directly under top tabs, zero gap) */}
          <div className="border-t border-slate-150 bg-slate-50/95 py-2 px-4 sm:px-6 lg:px-8 select-none">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2">
              
              {/* Dashboard Sub-commands */}
              {activeTab === "dashboard" && [
                { id: "all", label: "Overview", icon: <Layers size={13} /> },
                { id: "wallet", label: "M-Pesa", icon: <Wallet size={13} /> },
                { id: "reputation", label: "Milestone", icon: <Award size={13} /> },
                { id: "career", label: "Module Roadmap", icon: <Compass size={13} /> },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubTab(sub.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                    activeSubTab === sub.id
                      ? "bg-teal-600 border-teal-600 text-white shadow-2xs font-extrabold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className={activeSubTab === sub.id ? "text-white" : "text-teal-600"}>
                    {sub.icon}
                  </span>
                  <span>{sub.label}</span>
                </button>
              ))}

              {/* Learn Sub-commands */}
              {activeTab === "learn" && [
                { id: "all", label: "All Skills", icon: <BookOpen size={13} /> },
                { id: "agriculture", label: "Agriculture", icon: <Compass size={13} /> },
                { id: "technical", label: "Technical", icon: <Wrench size={13} /> },
                { id: "business", label: "Digital & Business", icon: <Briefcase size={13} /> },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    setActiveSubTab(sub.id);
                    setSelectedCourse(null);
                    if (sub.id === "all") setAcademySearch("");
                    else setAcademySearch(sub.id === "business" ? "Business" : sub.id);
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                    activeSubTab === sub.id
                      ? "bg-teal-600 border-teal-600 text-white shadow-2xs font-extrabold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className={activeSubTab === sub.id ? "text-white" : "text-teal-600"}>
                    {sub.icon}
                  </span>
                  <span>{sub.label}</span>
                </button>
              ))}

              {/* Earn Sub-commands */}
              {activeTab === "earn" && [
                { id: "all", label: "All Opportunity", icon: <Briefcase size={13} /> },
                { id: "local", label: "Local Opportunity", icon: <Navigation size={13} /> },
                { id: "digital", label: "Global Opportunity", icon: <Cpu size={13} /> },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    setActiveSubTab(sub.id);
                    if (sub.id === "local") setGigTab("Local");
                    else if (sub.id === "digital") setGigTab("Digital");
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                    activeSubTab === sub.id
                      ? "bg-teal-600 border-teal-600 text-white shadow-2xs font-extrabold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className={activeSubTab === sub.id ? "text-white" : "text-teal-600"}>
                    {sub.icon}
                  </span>
                  <span>{sub.label}</span>
                </button>
              ))}

              {/* Sell Sub-commands */}
              {activeTab === "sell" && [
                { id: "market", label: "Market", icon: <Store size={13} /> },
                { id: "new", label: "Post Product", icon: <Plus size={13} /> },
                { id: "bulk", label: "Bulk Partner Pools", icon: <Users size={13} /> },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setActiveSubTab(sub.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                    activeSubTab === sub.id
                      ? "bg-teal-600 border-teal-600 text-white shadow-2xs font-extrabold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className={activeSubTab === sub.id ? "text-white" : "text-teal-600"}>
                    {sub.icon}
                  </span>
                  <span>{sub.label}</span>
                </button>
              ))}

              {/* Grow Sub-commands */}
              {activeTab === "grow" && [
                { id: "grants", label: "Grants", icon: <Coins size={13} /> },
                { id: "ai", label: "AI Mentor", icon: <Sparkles size={13} /> },
                { id: "mentors", label: "Local & Global Mentors", icon: <CheckCircle size={13} /> },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    setActiveSubTab(sub.id);
                    if (sub.id === "grants") setGrowTab("grants");
                    else if (sub.id === "ai") setGrowTab("ai-coach");
                    else if (sub.id === "mentors") setGrowTab("mentors");
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                    activeSubTab === sub.id
                      ? "bg-teal-600 border-teal-600 text-white shadow-2xs font-extrabold"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className={activeSubTab === sub.id ? "text-white" : "text-teal-600"}>
                    {sub.icon}
                  </span>
                  <span>{sub.label}</span>
                </button>
              ))}

              {/* STK Connection Pulse indicator */}
              <div className="ml-auto hidden sm:flex items-center gap-1 px-2 py-1 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-800 text-[9px] font-mono font-bold uppercase tracking-wider leading-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span>STK Active</span>
              </div>

            </div>
          </div>
        </header>

        {/* Master central main frame */}
        <main id="main-content-panel" className="flex-1 bg-slate-50/70 overflow-y-auto flex flex-col">

          {/* Sub-Header Deliveries status if any in transit */}
          {activeDeliveries.length > 0 && (
            <div className="bg-amber-50 border-b border-amber-100 px-6 py-2 flex flex-col gap-1 text-[11px] text-amber-950">
              {activeDeliveries.map((del) => (
                <div key={del.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block animate-bounce">🏍️</span>
                    <span>Boda-boda driver <b>{del.bodaName}</b> is transporting your <b>{del.productTitle}</b> order!</span>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-1/3">
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full transition-all duration-1000" style={{ width: `${del.progressBar}%` }}></div>
                    </div>
                    <span className="font-bold shrink-0 font-mono">{Math.min(100, del.progressBar)}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB AREA PANELS WITH MAIN HIGH-CONTRAST WORKSPACE (Full-width document canvas) */}
          <div className={`flex-1 w-full max-w-7xl mx-auto px-4 pb-4 md:pb-8 md:px-6 lg:px-8 ${activeTab === "grow" ? "pt-1 md:pt-1.5" : "pt-4 md:pt-6"}`}>
            
            {/* Main content display canvas */}
            <div className="bg-white border border-slate-200 shadow-[0_2px_12px_rgba(0,0,0,0.03)] rounded-2xl overflow-hidden h-fit min-h-[500px] transition-all duration-300">

              {/* Window content body with dynamic padding */}
              <div className={activeTab === "grow" ? "p-3 md:p-4 lg:p-4" : "p-4 md:p-6 lg:p-8"}>
            
            {/* 1. REPUTATION DASHBOARD */}
            {activeTab === "dashboard" && (
              <div id="panel-dashboard" className="space-y-6">
                
                {/* Intro Hero with Gold Tier Badge, trust progress bar */}
                {(activeSubTab === "all" || activeSubTab === "reputation") && (
                  <div className="bg-gradient-to-r from-teal-800 to-teal-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="absolute right-0 bottom-0 translate-y-12 translate-x-12 opacity-15 blur-xs pointer-events-none">
                      <Award size={260} />
                    </div>
                    
                    <div className="max-w-xl relative z-10 flex-1">
                      <span className="text-[10px] bg-teal-500 bg-opacity-30 border border-teal-500 text-teal-300 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                        Current Milestone Status
                      </span>
                      <h2 className="text-2xl font-bold font-display mt-3 text-white">
                        Welcome back, {profile.name}! 👋
                      </h2>
                      <p className="text-xs text-teal-100 mt-2 leading-relaxed font-medium">
                        Your SurePath ECOMOMICS portal is fully unlocked. You have unlimited access to all system menus—learn verified skills, claim daily escrow gigs, list agricultural or digital products, and apply for starter micro-grants.
                      </p>
                      <p className="text-[11px] text-teal-200 mt-1 opacity-90 leading-relaxed">
                        SurePath secures a permanent digital identity of certifications, completed micro-gigs, and trade credits. Bypass middlemen, qualify for interest-free start-up capital, and show verified proof of your competency to any employer in the region.
                      </p>

                      <div className="mt-6 bg-white/10 p-4 rounded-xl border border-white/5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-teal-200">SurePath Reputation Trust Score</span>
                          <span className="font-bold font-mono text-white text-sm">{profile.trustScore}/100</span>
                        </div>
                        <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="bg-teal-400 h-full transition-all duration-700" 
                            style={{ width: `${profile.trustScore}%` }}
                          ></div>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-teal-300">
                          <span>Min Level (60)</span>
                          <span>{profile.trustScore >= 80 ? "Gold Status (80+ Unlocked)" : "Need 80 points for premium Micro-grants"}</span>
                          <span>Highest Goal (100)</span>
                        </div>
                      </div>



                    </div>


                  </div>
                )}

                {/* M-PESA DIGITAL WALLET & STK PUSH TOP-UP */}
                {(activeSubTab === "all" || activeSubTab === "wallet") && (
                  <div className="bg-white rounded-2xl border border-black p-6 shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <Wallet className="text-teal-600" size={18} />
                        M-Pesa Digital Wallet & Instant Top-up
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Securely manage your funds and trigger simulated STK push directly to your mobile device.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 self-start md:self-auto">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">
                        Safaricom STK API Live
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left: Balance Portfolio & History */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                        <span className="text-[10px] font-bold text-slate-400 font-mono block uppercase tracking-wider">
                          AVAILABLE DIGITAL BALANCE
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black font-mono text-slate-900">
                            ${profile.wallet.balance.toFixed(2)}
                          </span>
                          <span className="text-xs font-bold text-slate-500 font-mono">
                            USD
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 border-t border-slate-200/60 pt-2 flex justify-between">
                          <span>Est. Local Currency:</span>
                          <span className="font-semibold text-slate-700 font-mono">
                            KES {(profile.wallet.balance * 130).toLocaleString()} KES
                          </span>
                        </div>
                      </div>

                      {/* Escrow Tracker */}
                      <div className="p-3 bg-amber-50/40 rounded-xl border border-amber-100 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-amber-600 block">🔒</span>
                          <div>
                            <span className="font-bold text-amber-900 block leading-tight">Secured Escrow</span>
                            <span className="text-[10px] text-amber-600">Locked contract funds</span>
                          </div>
                        </div>
                        <span className="font-mono font-bold text-slate-800 text-sm">
                          ${profile.wallet.escrowHold.toFixed(2)} USD
                        </span>
                      </div>

                      {/* Micro Transaction History (3 entries) */}
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                          Recent Activity Ledger
                        </p>
                        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                          {profile.wallet.transactions.slice(-3).reverse().map((tx) => (
                            <div key={tx.id} className="p-2 rounded-lg bg-white border border-slate-150 flex items-center justify-between gap-2 text-[11px]">
                              <div className="min-w-0 flex-1">
                                <span className={`font-bold uppercase tracking-wider text-[8px] px-1.5 py-0.5 rounded-sm mr-1.5 inline-block ${
                                  tx.type === 'Deposit' || tx.type === 'Earned' || tx.type === 'Escrow Release'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-slate-100 text-slate-700'
                                }`}>
                                  {tx.type}
                                </span>
                                <span className="text-slate-750 truncate text-[11px] block md:inline">{tx.description}</span>
                              </div>
                              <div className="text-right shrink-0">
                                <span className={`font-mono font-bold ${
                                  tx.type === 'Deposit' || tx.type === 'Earned' || tx.type === 'Escrow Release'
                                    ? 'text-emerald-600'
                                    : 'text-slate-800'
                                }`}>
                                  {tx.type === 'Deposit' || tx.type === 'Earned' || tx.type === 'Escrow Release' ? '+' : '-'}${tx.amount.toFixed(2)}
                                </span>
                                <span className="text-[8px] text-slate-400 block font-mono">{tx.timestamp}</span>
                              </div>
                            </div>
                          ))}
                          {profile.wallet.transactions.length === 0 && (
                            <p className="text-xs text-slate-400 text-center py-4 italic">No transaction ledger items.</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: STK Push Top-up simulator panel */}
                    <div className="lg:col-span-7 bg-slate-50/50 p-5 rounded-xl border border-black/5 flex flex-col justify-between">
                      {stkStatus === "idle" && (
                        <form onSubmit={initiateMpesaSTKPush} className="h-full flex flex-col justify-between space-y-4">
                          <div>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold uppercase tracking-wider px-2 py-0.5 rounded-md self-start font-mono">
                              M-Pesa Express (STK Push)
                            </span>
                            <p className="text-slate-600 text-xs mt-2">
                              Simulate pushing a live payment alert directly to your Safaricom SIM card. Funds are processed instantly without manual verification delays.
                            </p>

                            {stkError && (
                              <div className="p-2.5 my-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-xs flex items-center gap-2">
                                <AlertCircle size={14} />
                                <span>{stkError}</span>
                              </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">
                                  Safaricom Phone Number
                                </label>
                                <div className="relative">
                                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none text-xs font-semibold">
                                    <Phone size={13} className="mr-0.5" />
                                  </span>
                                  <input
                                    type="text"
                                    required
                                    value={stkPhone}
                                    onChange={(e) => setStkPhone(e.target.value)}
                                    placeholder="+254 712 345678"
                                    className="w-full bg-white border border-black rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-green-600"
                                  />
                                </div>
                                <span className="text-[9px] text-slate-400 block mt-1 leading-tight">
                                  Format: +254XXXXXXXXX or 07XXXXXXXX
                                </span>
                              </div>

                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-mono">
                                  Top-up Amount (USD)
                                </label>
                                <div className="relative">
                                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none text-xs font-mono">
                                    $
                                  </span>
                                  <input
                                    type="number"
                                    required
                                    min="1"
                                    value={stkAmount}
                                    onChange={(e) => setStkAmount(e.target.value)}
                                    placeholder="25"
                                    className="w-full bg-white border border-black rounded-xl pl-6 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-green-600 font-mono"
                                  />
                                </div>
                                <div className="flex gap-1 mt-1.5">
                                  {["10", "25", "50", "100"].map((preset) => (
                                    <button
                                      key={preset}
                                      type="button"
                                      onClick={() => setStkAmount(preset)}
                                      className="text-[9px] font-bold bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md transition-colors font-mono cursor-pointer"
                                    >
                                      +${preset}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full mt-4 py-2.5 bg-slate-950 hover:bg-slate-850 text-white hover:text-green-400 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 border border-black shadow-xs"
                          >
                            <Sparkles size={13} className="text-green-400" />
                            <span>Send M-Pesa STK Push Request</span>
                          </button>
                        </form>
                      )}

                      {/* Pushing/Sending Loading state */}
                      {stkStatus === "sending" && (
                        <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                          <Loader2 className="animate-spin text-green-500" size={36} />
                          <div>
                            <p className="font-bold text-slate-850 text-xs">Generating Secure STK Push API Payload</p>
                            <p className="text-[11px] text-slate-400 mt-1">
                              Contacting Safaricom Daraja API Gateway for subscription on phone {stkPhone}...
                            </p>
                          </div>
                        </div>
                      )}

                      {/* SIM Prompt Simulation Overlay popup */}
                      {stkStatus === "prompt" && (
                        <div className="h-full flex flex-col items-center justify-center py-2">
                          <div className="w-full max-w-sm bg-slate-100 border-2 border-slate-300 shadow-md p-4 space-y-3">
                            <div className="bg-emerald-600 px-3 py-2 text-white font-bold text-xs uppercase text-center rounded-lg tracking-wider md:flex items-center justify-between">
                              <span className="text-[10px] block md:inline">SAFARICOM SIM SECURE</span>
                              <span className="text-[9px] bg-emerald-800 text-emerald-200 px-1.5 py-0.2 rounded shrink-0 font-mono">M-PESA WALLET</span>
                            </div>

                            <form onSubmit={handleMpesaPinSubmit} className="space-y-3">
                              <p className="text-slate-850 text-xs text-center font-medium md:px-2 leading-relaxed">
                                Do you want to pay <span className="font-bold text-emerald-700">${parseFloat(stkAmount).toFixed(2)} USD</span> (~ KES {(parseFloat(stkAmount) * 130).toLocaleString()}) to <span className="font-bold">SurePath Trades Ltd</span>?
                              </p>

                              <div className="space-y-1">
                                <label className="block text-[9px] text-center font-bold uppercase tracking-wider text-slate-500 font-mono">
                                  Enter 4-Digit Private SIM PIN:
                                </label>
                                <input
                                  type="password"
                                  required
                                  maxLength={4}
                                  value={stkPin}
                                  onChange={(e) => setStkPin(e.target.value.replace(/\D/g, ""))}
                                  placeholder="••••"
                                  className="w-32 mx-auto text-center block bg-white border-2 border-slate-300 rounded-lg py-1.5 text-sm font-bold tracking-widest focus:outline-none focus:border-emerald-500 font-mono"
                                />
                                <span className="text-[8px] text-slate-400 text-center block leading-tight">
                                  Simulated secure PIN (e.g. 1234 or any 4 digits)
                                </span>
                              </div>

                              {stkError && (
                                <p className="text-[10px] text-red-500 text-center font-bold">{stkError}</p>
                              )}

                              <div className="flex gap-2.5 items-center justify-center pt-2 border-t border-slate-200">
                                <button
                                  type="button"
                                  onClick={cancelStkPush}
                                  className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold rounded-md transition-colors cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  className="px-6 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-md transition-colors cursor-pointer"
                                >
                                  Confirm PIN
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      )}

                      {/* Processing SIM Transaction */}
                      {stkStatus === "processing" && (
                        <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                          <Loader2 className="animate-spin text-emerald-600" size={36} />
                          <div>
                            <p className="font-bold text-slate-850 text-xs">Verifying SIM Credentials with M-Pesa Network</p>
                            <p className="text-[11px] text-slate-450 mt-1 leading-relaxed">
                              Decrypting mobile money payload & checking ledger balances. Almost done...
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Success Feedback Animation */}
                      {stkStatus === "success" && (
                        <div className="h-full flex flex-col items-center justify-center text-center py-6 space-y-3">
                          <div className="w-14 h-14 bg-emerald-100 border border-emerald-300 text-emerald-600 rounded-full flex items-center justify-center text-2xl font-black shadow-xs animate-bounce">
                            ✓
                          </div>
                          <div>
                            <p className="font-bold text-slate-850 text-sm">STK Push Transaction Verified!</p>
                            <p className="text-xs text-slate-500 mt-1">
                              Successfully deposited <span className="font-bold text-emerald-600 font-mono">${parseFloat(stkAmount).toFixed(2)} USD</span> into your SurePath digital savings balance.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                )}

                {/* Dashboard grid mapping current Modules Status */}
                {(activeSubTab === "all" || activeSubTab === "career") && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Learn module preview */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="flex justify-between items-start">
                        <div className="bg-teal-50 p-2.5 rounded-xl text-teal-600">
                          <BookOpen size={20} />
                        </div>
                        <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md uppercase tracking-wider">Academy</span>
                      </div>
                      <div className="mt-4">
                        <h3 className="font-bold text-slate-800 text-sm">Skills & Interactive Quiz Certification</h3>
                        <p className="text-slate-500 text-xs mt-1">
                          Take courses with light data weights. Take the quiz, score perfectly, and automatically unlock verified badges on your digital profile ID.
                        </p>
                      </div>

                      <div className="mt-5 space-y-2">
                        {courses.map((c) => (
                          <div key={c.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                            <span className="font-semibold text-slate-705 truncate max-w-[180px]">{c.title}</span>
                            <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                              {profile.badges.some(b => b.id === c.badgeToEarn.id) ? "Verified Badge Earned" : "Quiz Ready"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab("learn")}
                      className="mt-5 w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>Access Courses</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* Gig & job Marketplace Preview */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="flex justify-between items-start">
                        <div className="bg-amber-50 p-2.5 rounded-xl text-amber-600">
                          <Briefcase size={20} />
                        </div>
                        <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md uppercase tracking-wider">Gigs</span>
                      </div>
                      <div className="mt-4">
                        <h3 className="font-bold text-slate-800 text-sm">Hyper-Local Gigs & Escrow Guarantees</h3>
                        <p className="text-slate-500 text-xs mt-1">
                          No non-payment scams: Employer deposits the budget into secure SurePath Escrow before you travel. You start with confidence and get paid immediately upon photo work proof.
                        </p>
                      </div>

                      <div className="mt-5 space-y-2">
                        {gigs.slice(0, 3).map((g) => (
                          <div key={g.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                            <div>
                              <span className="font-bold text-slate-750 block">{g.title}</span>
                              <span className="text-[9px] text-slate-400">{g.type === "Local" ? `${g.distanceKm}km away` : "Fully Digital"}</span>
                            </div>
                            <span className="font-mono text-[11px] font-bold text-emerald-600">${g.budget}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab("earn")}
                      className="mt-5 w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>Find Immediate Income Gigs</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>

                </div>
                )}

                {/* Reputation & Badges Section */}
                {(activeSubTab === "all" || activeSubTab === "reputation") && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-800 text-sm mb-4">Your Verified Badges & Digital Reputation File</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {profile.badges.map((b) => (
                      <div key={b.id} className="p-4 border border-teal-100 bg-teal-50/25 rounded-xl flex flex-col items-center text-center relative overflow-hidden">
                        <div className="text-3xl mb-1.5 filter drop-shadow-xs">🛡️</div>
                        <p className="text-xs font-bold text-teal-950 font-display leading-tight">{b.name}</p>
                        <p className="text-[9px] text-teal-600 font-mono mt-0.5">Verified Code: SP-OK</p>
                        <p className="text-[9px] text-slate-500 mt-1 leading-tight line-clamp-2">{b.description}</p>
                        <span className="text-[8px] bg-teal-600 text-white px-1.5 py-0.5 rounded mt-3 uppercase tracking-wider font-extrabold font-mono">
                          {b.verifiedBy.split(" ")[0]} Verified
                        </span>
                      </div>
                    ))}

                    {/* Show remaining lock badges to encourage path */}
                    {INITIAL_BADGES.map((b) => {
                      const alreadyEarned = profile.badges.some(owned => owned.id === b.id);
                      if (alreadyEarned) return null;
                      return (
                        <div key={b.id} className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex flex-col items-center text-center opacity-70 border-dashed">
                          <div className="text-2xl mb-1.5 text-slate-400">🔒</div>
                          <p className="text-xs font-semibold text-slate-600 leading-tight">{b.name}</p>
                          <p className="text-[9px] text-slate-400">Locked Course Reward</p>
                          <p className="text-[8px] text-slate-400 mt-1.5 line-clamp-2">{b.description}</p>
                          <button
                            onClick={() => {
                              setActiveTab("learn");
                              const c = courses.find(c => c.badgeToEarn.id === b.id);
                              if (c) setSelectedCourse(c);
                            }}
                            className="text-[9px] text-teal-600 font-bold hover:underline mt-2.5"
                          >
                            Unlocks via Learn Screen →
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-orange-50 border border-orange-100/50 flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-extrabold text-sm shrink-0">
                      💡
                    </div>
                    <div>
                      <p className="text-xs font-bold text-orange-900 leading-tight">Reputation Impact Log</p>
                      <p className="text-xs text-orange-850 mt-1 leading-normal">
                        Every task completed on SurePath cements your regional score. High trust scores automatically decrease the matching fees on mobile wallets and unlock bigger grants under the <b>Grow</b> tab.
                      </p>
                    </div>
                  </div>
                </div>
                )}

              </div>
            )}

            {/* 2. LEARN (ACADEMY) MODULE */}
            {activeTab === "learn" && (
              <div id="panel-learn" className="space-y-6">
                
                {/* Upper description banner */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                  <h2 className="text-lg font-bold text-slate-800 font-display">SurePath Skills Academy</h2>
                  <p className="text-slate-500 text-xs mt-1">
                    Bite-sized mobile courses designed to consume minimal data assets. Read lessons offline, answer quizzes, and win permanent credential badges instantly appended to your ID profile.
                  </p>
                </div>

                {!selectedCourse ? (
                  /* Course Selection Catalog with Integrated Search */
                  <div className="space-y-4">
                    {/* Search & Filter Controls */}
                    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
                      <div className="relative w-full md:w-96">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                          <Search size={16} />
                        </span>
                        <input
                          type="text"
                          placeholder="Search courses, skills, or badges..."
                          value={academySearch}
                          onChange={(e) => setAcademySearch(e.target.value)}
                          className="w-full text-xs pl-9 pr-8 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50/50"
                        />
                        {academySearch && (
                          <button
                            onClick={() => setAcademySearch("")}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 text-xs cursor-pointer font-bold"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                      
                      {/* Quick filter badges */}
                      <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                        <span className="text-[10px] uppercase font-bold text-slate-400 mr-1.5 hidden sm:inline">Quick Skill:</span>
                        {["Agriculture", "Technical", "Business", "Digital"].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => {
                              const nextVal = academySearch.toLowerCase().trim() === cat.toLowerCase().trim() ? "" : cat;
                              setAcademySearch(nextVal);
                              setAgriSubCommand(null); // Reset specialized sub-commands on category switch
                            }}
                            className={`text-[10.5px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                              academySearch.toLowerCase().trim() === cat.toLowerCase().trim()
                                ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* AGRICULTURE TRAINING SPECIALTIES (SUB-COMMANDS) */}
                    {academySearch.toLowerCase().trim() === "agriculture" && (
                      <div className="bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-100 p-4 rounded-2xl shadow-xs transition-all duration-150 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-emerald-800">
                            <span className="text-sm">🌱</span>
                            <span className="text-xs font-bold font-display uppercase tracking-wider">Agriculture Training Specialties (Sub-commands):</span>
                          </div>
                          {agriSubCommand && (
                            <button 
                              onClick={() => setAgriSubCommand(null)}
                              className="text-[10px] text-emerald-700 hover:text-emerald-950 underline cursor-pointer font-bold font-mono"
                            >
                              Show All Agriculture
                            </button>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                          {[
                            { id: "crop", label: "Crop Production", icon: "🌱" },
                            { id: "animal", label: "Animal Production", icon: "🐓" },
                            { id: "value", label: "Value Addition", icon: "🧺" },
                            { id: "tool", label: "Tool Maintenance", icon: "🔧" },
                            { id: "climate", label: "Climate Conservation", icon: "☀️" },
                            { id: "budget", label: "Budgeting", icon: "📊" }
                          ].map((sub) => {
                            const isActive = agriSubCommand === sub.label;
                            return (
                              <button
                                key={sub.id}
                                onClick={() => setAgriSubCommand(isActive ? null : sub.label)}
                                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer border ${
                                  isActive 
                                    ? "bg-emerald-600 border-emerald-600 text-white shadow-xs" 
                                    : "bg-white border-slate-200 text-slate-705 hover:bg-emerald-50/50 hover:border-emerald-300"
                                }`}
                              >
                                <span className="text-base">{sub.icon}</span>
                                <span className="text-[10px] text-center leading-tight">{sub.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {filteredCourses.length === 0 ? (
                      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-xs">
                        <div className="text-slate-400 text-3xl mb-2">🔍</div>
                        <h4 className="font-bold text-slate-700 text-sm">No courses matching your search</h4>
                        <p className="text-slate-500 text-xs mt-1 mb-4">Try searching for other terms or skill badge categories.</p>
                        <button
                          onClick={() => setAcademySearch("")}
                          className="px-4 py-2 bg-teal-600 text-white text-xs font-bold rounded-xl hover:bg-teal-700 cursor-pointer"
                        >
                          Clear Search Filters
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {filteredCourses.map((course) => {
                          const isComplete = profile.badges.some(b => b.id === course.badgeToEarn.id);
                          return (
                            <div key={course.id} className="bg-white rounded-2xl border border-slate-200 flex flex-col justify-between overflow-hidden shadow-xs relative">
                              <div className="p-5">
                                <div className="flex items-center justify-between mb-3">
                                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                                    course.category === "Agriculture" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                                    course.category === "Technical" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                                    "bg-amber-50 text-amber-700 border border-amber-200"
                                  }`}>
                                    {course.category}
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                                    <Clock size={11} /> {course.duration}
                                  </span>
                                </div>

                                <h3 className="font-bold text-slate-800 text-sm font-display line-clamp-2 h-10 mb-2">
                                  {course.title}
                                </h3>
                                <p className="text-slate-500 text-xs mt-2 line-clamp-3">
                                  {course.description}
                                </p>

                                {/* Unlocking credentials list preview */}
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5">
                                  <span className="text-[10px] font-semibold text-slate-400 block uppercase">REWARD BADGE:</span>
                                  <span className="text-[10.5px] bg-teal-50 border border-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold font-display leading-none">
                                    {course.badgeToEarn.name}
                                  </span>
                                </div>
                              </div>

                              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                                {/* Offline mode button */}
                                {course.isDownloaded ? (
                                  <span className="text-[10px] text-emerald-600 bg-white border border-emerald-100 font-bold px-2 py-2 rounded-xl flex items-center gap-1">
                                    <Check size={12} /> Offline Saved
                                  </span>
                                ) : (
                                  <button
                                    disabled={downloadingCourseId !== null}
                                    onClick={() => triggerOfflineDownload(course.id)}
                                    className="text-slate-600 hover:text-slate-800 bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-2.5 py-2 text-xs flex items-center gap-1 cursor-pointer"
                                    title="Download and read course offline to save mobile network bandwidth data fees."
                                  >
                                    {downloadingCourseId === course.id ? (
                                      <Loader2 size={13} className="animate-spin text-teal-600" />
                                    ) : (
                                      <Download size={13} />
                                    )}
                                    <span className="text-[10px] font-bold">Save Offline</span>
                                  </button>
                                )}

                                <button
                                  onClick={() => setSelectedCourse(course)}
                                  className="flex-1 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl transition-colors text-center cursor-pointer"
                                >
                                  {isComplete ? "Study / Review" : "Start Lessons →"}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Active Course Reader with Lessons, Quiz Modal integrated */
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    
                    {/* Back header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                      <button
                        onClick={() => setSelectedCourse(null)}
                        className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer"
                      >
                        ← Back to Academy Catalog
                      </button>
                      <span className="text-xs font-mono text-slate-400 font-bold">{selectedCourse.category} Class Mode</span>
                    </div>

                    <h3 className="text-lg font-bold font-display text-slate-800">{selectedCourse.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 mb-5">{selectedCourse.description}</p>

                    {/* Step - by - Step Lessons list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                      
                      <div className="space-y-4">
                        <h4 className="font-extrabold text-xs text-slate-400 tracking-wider uppercase mb-2 block">Bite-sized Syllabus</h4>
                        {selectedCourse.lessons.map((lesson, idx) => (
                          <div key={lesson.id} className="p-4 rounded-xl bg-slate-50 border border-slate-105 hover:bg-slate-100/50 transition-colors">
                            <span className="text-[9px] font-mono text-teal-600 font-extrabold uppercase bg-teal-50 px-1.5 py-0.5 rounded">
                              LESSON {idx + 1} ({lesson.duration})
                            </span>
                            <h5 className="font-bold text-slate-800 text-xs mt-1.5">{lesson.title}</h5>
                            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                              {lesson.content}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Quiz panel on right */}
                      <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-150">
                        <div className="p-4 bg-teal-50 border border-teal-100 rounded-xl text-center mb-4">
                          <p className="text-xs font-bold text-teal-900 font-display">Interactive Quiz Verification</p>
                          <p className="text-[11px] text-teal-700 mt-1">
                            Complete multiple-choice testing accurately to earn the premium verified badge <b>"{selectedCourse.badgeToEarn.name}"</b> on your profile.
                          </p>
                        </div>

                        {!showQuizResult ? (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                              <span>Question {activeQuizQuestionIndex + 1} of {selectedCourse.quiz.questions.length}</span>
                              <span className="text-teal-600">Double Points Bonus</span>
                            </div>

                            {/* Quiz Question */}
                            <p className="text-xs font-bold text-slate-800">
                              {selectedCourse.quiz.questions[activeQuizQuestionIndex].question}
                            </p>

                            {/* Quiz options */}
                            <div className="space-y-2">
                              {selectedCourse.quiz.questions[activeQuizQuestionIndex].options.map((option, idx) => {
                                const isCurrentSelected = selectedQuizAnswers[activeQuizQuestionIndex] === idx;
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleAnswerSelect(idx)}
                                    className={`w-full text-left p-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                                      isCurrentSelected
                                        ? "border-teal-500 bg-teal-50 text-teal-800"
                                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                                    }`}
                                  >
                                    <span>{option}</span>
                                    <span className={`w-4 h-4 rounded-full border ${isCurrentSelected ? "border-teal-600 bg-teal-600" : "border-slate-300"}`}></span>
                                  </button>
                                );
                              })}
                            </div>

                            <button
                              disabled={selectedQuizAnswers[activeQuizQuestionIndex] === undefined}
                              onClick={handleNextQuizQuestion}
                              className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-wider"
                            >
                              {activeQuizQuestionIndex === selectedCourse.quiz.questions.length - 1 ? "Finish Quiz" : "Submit Answer"}
                            </button>
                          </div>
                        ) : (
                          /* Quiz completed result display */
                          <div className="text-center py-4 space-y-4">
                            <div className="text-4xl">
                              {quizScore >= selectedCourse.quiz.passingScore ? "🎉" : "📚"}
                            </div>
                            <h4 className="font-bold text-sm text-slate-800 font-display">
                              Quiz Finished! You scored {quizScore} out of {selectedCourse.quiz.questions.length}
                            </h4>

                            {quizScore >= selectedCourse.quiz.passingScore ? (
                              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-[11px] text-emerald-800">
                                <p className="font-bold uppercase tracking-wider">PASSED SUCCESS!</p>
                                <p className="mt-1">
                                  Your answers demonstrate robust technical competence. You earned the verified **{selectedCourse.badgeToEarn.name}** badge! Check your Dashboard to see your upgraded gold status points.
                                </p>
                              </div>
                            ) : (
                              <div className="bg-rose-50 border border-rose-100 rounded-xl p-3 text-[11px] text-rose-800">
                                <p className="font-bold uppercase tracking-wider">DO NOT GURNEY ON FALSE ACCENTS</p>
                                <p className="mt-1">
                                  Need at least {selectedCourse.quiz.passingScore} correct answers. Re-read the short study summary syllabus and retry to safely cement your reputation.
                                </p>
                              </div>
                            )}

                            {/* Detailed Explanations */}
                            <div className="text-left space-y-3 pt-2 text-[11px]">
                              <span className="font-bold text-[10px] uppercase tracking-widest text-slate-400 block">Syllabus Review Checkpoint:</span>
                              {selectedCourse.quiz.questions.map((q, qidx) => (
                                <div key={q.id} className="p-2.5 rounded bg-white border border-slate-100">
                                  <p className="font-bold text-slate-700">{qidx + 1}. {q.question}</p>
                                  <p className="text-teal-700 mt-1 font-mono"><b>Correct answer:</b> {q.options[q.correctAnswerIndex]}</p>
                                  <p className="text-slate-500 mt-1 italic">{q.explanation}</p>
                                </div>
                              ))}
                            </div>

                            <button
                              onClick={() => {
                                setSelectedQuizAnswers([]);
                                setActiveQuizQuestionIndex(0);
                                setShowQuizResult(false);
                                if (quizScore >= selectedCourse.quiz.passingScore) {
                                  setSelectedCourse(null);
                                }
                              }}
                              className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                            >
                              {quizScore >= selectedCourse.quiz.passingScore ? "Return to Class List" : "Retry Quiz Test"}
                            </button>
                          </div>
                        )}

                      </div>

                    </div>

                  </div>
                )}

              </div>
            )}

            {/* 3. EARN (GIG MARKETPLACE) */}
            {activeTab === "earn" && (
              <div id="panel-earn-gigs" className="space-y-6">
                
                {/* Upper description / Escrow explain banner */}
                <div className="bg-teal-900 text-white border border-teal-800 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold font-display text-white flex items-center gap-1.5">
                      <span>Opportunity Hub</span>
                      <span className="bg-emerald-500 text-slate-900 border border-emerald-400 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded">
                        Guaranteed Payments
                      </span>
                    </h2>
                    <p className="text-teal-100 text-xs mt-1 max-w-xl">
                      SurePath Escrow holds employers' funds secure before you launch. Gigs are verified instantly via mobile uploads. Connect with local communities or perform remote web annotation gigs safely!
                    </p>
                  </div>

                  {/* Escrow badge count */}
                  <div className="bg-white/10 border border-white/10 rounded-xl p-3 shrink-0 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-teal-500 text-white flex items-center justify-center font-bold">
                      🛡️
                    </div>
                    <div>
                      <span className="text-[10px] text-teal-300 block font-bold uppercase">SECURED ESCROW BALANCE</span>
                      <span className="text-sm font-bold font-mono text-white">${profile.wallet.escrowHold.toFixed(2)} USD</span>
                    </div>
                  </div>
                </div>

                {/* Filters Option: Local Gigs vs Digital Gigs */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setGigTab("Local")}
                      className={`px-4 py-2 text-xs rounded-xl border font-bold transition-all cursor-pointer ${
                        gigTab === "Local"
                          ? "border-teal-500 bg-teal-50 text-teal-700"
                          : "border-slate-100 bg-white text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      Hyper-Local Daily Labor Gigs (Within 5km)
                    </button>
                    <button
                      onClick={() => setGigTab("Digital")}
                      className={`px-4 py-2 text-xs rounded-xl border font-bold transition-all cursor-pointer ${
                        gigTab === "Digital"
                          ? "border-teal-500 bg-teal-50 text-teal-700"
                          : "border-slate-100 bg-white text-slate-500 hover:bg-slate-50"
                      }`}
                    >
                      Global Digital Work-from-Home Gigs
                    </button>
                  </div>
                  <span className="text-xs text-slate-400 font-bold">
                    Showing {filteredGigs.length} {filteredGigs.length === 1 ? "task" : "tasks"}
                    {gigSearch && ` matching "${gigSearch}"`}
                  </span>
                </div>

                {/* Search & Skills Controls */}
                <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:w-96">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                      <Search size={16} />
                    </span>
                    <input
                      type="text"
                      placeholder="Search jobs, employers, skills..."
                      value={gigSearch}
                      onChange={(e) => setGigSearch(e.target.value)}
                      className="w-full text-xs pl-9 pr-8 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50/50"
                    />
                    {gigSearch && (
                      <button
                        onClick={() => setGigSearch("")}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 text-xs cursor-pointer font-bold"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Quick select skill badges */}
                  <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                    <span className="text-[10px] uppercase font-bold text-slate-400 mr-1.5 hidden sm:inline">Skills Needed:</span>
                    {["Labor", "Repair", "Detail", "Literacy"].map((sName) => (
                      <button
                        key={sName}
                        onClick={() => setGigSearch(gigSearch.toLowerCase().trim() === sName.toLowerCase().trim() ? "" : sName)}
                        className={`text-[10.5px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                          gigSearch.toLowerCase().trim() === sName.toLowerCase().trim()
                            ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {sName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gigs List Catalog */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  
                  {/* Left Column list */}
                  <div className="space-y-4">
                    {filteredGigs.length === 0 ? (
                      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-xs">
                        <div className="text-slate-400 text-3xl mb-2">💼</div>
                        <h4 className="font-bold text-slate-700 text-sm">No gigs matching your search</h4>
                        <p className="text-slate-500 text-xs mt-1 mb-4">Try checking your spelling, changing your search terms, or switching tabs.</p>
                        <button
                          onClick={() => setGigSearch("")}
                          className="px-4 py-2 bg-teal-600 text-white text-xs font-bold rounded-xl hover:bg-teal-700 cursor-pointer"
                        >
                          Clear Search Filters
                        </button>
                      </div>
                    ) : (
                      filteredGigs.map((gig) => {
                      const isApplied = gig.status === "Applied" || gig.status === "In_Progress" || gig.status === "To_Review";
                      const isComplete = gig.status === "Completed";
                      
                      // Check hardware badge rule
                      const isRepairService = gig.id === "gig-4";
                      const hasHardwareBadge = profile.badges.some((b) => b.id === "badge-mobile");
                      
                      return (
                        <div
                          key={gig.id}
                          className={`bg-white rounded-2xl p-5 border shadow-xs transition-transform cursor-pointer relative ${
                            selectedGigDetail?.id === gig.id ? "border-teal-500 ring-1 ring-teal-500/20" : "border-slate-250 hover:border-slate-350"
                          }`}
                          onClick={() => setSelectedGigDetail(gig)}
                        >
                          {/* Top row */}
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="text-[10px] text-slate-400 font-mono block mb-1">EMPLOYER: {gig.employer}</span>
                              <h4 className="font-bold text-slate-800 text-sm font-display leading-tight">{gig.title}</h4>
                            </div>
                            <span className="font-mono text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                              ${gig.budget}.00
                            </span>
                          </div>

                          <p className="text-slate-500 text-xs mt-2.5 line-clamp-2">{gig.description}</p>

                          {/* Skill verification tagging */}
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {gig.skillsNeeded.map((skill, sIdx) => {
                              const ownsSkill = profile.badges.some(b => b.name === skill || (skill.includes("Hardware") && b.id === "badge-mobile"));
                              return (
                                <span
                                  key={sIdx}
                                  className={`text-[9px] px-2 py-0.5 rounded-sm font-medium border uppercase flex items-center gap-1 ${
                                    ownsSkill
                                      ? "bg-emerald-50 border-emerald-200 text-emerald-800 font-bold"
                                      : "bg-slate-100 border-slate-200 text-slate-500"
                                  }`}
                                >
                                  {ownsSkill && "✓"} {skill}
                                </span>
                              );
                            })}
                          </div>

                          {/* Quick distance marker for Local */}
                          {gig.type === "Local" && (
                            <div className="mt-3.5 flex items-center justify-between text-[11px] text-slate-400">
                              <span className="flex items-center gap-1">
                                <MapPin size={11} className="text-teal-600" />
                                <span>{gig.location} ({gig.distanceKm} km away)</span>
                              </span>
                              
                              {/* Radar dot */}
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                              </span>
                            </div>
                          )}

                          {/* Action Button Status directly inside Card */}
                          <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                            
                            {/* Warning if smartphone repairs is locked & Share opportunity */}
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Share opportunity button */}
                              <button
                                type="button"
                                title="Copy Outreach Info"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const shareUrl = `${window.location.origin}${window.location.pathname}?gig=${gig.id}`;
                                  const message = `📢 *SUREPATH OPPORTUNITY INVITE* 📢\n\n📌 *Gig Title:* ${gig.title}\n🏢 *Employer:* ${gig.employer}\n💰 *Escrow Contract Budget:* $${gig.budget}.00 USD\n📍 *Requirements:* ${gig.skillsNeeded.join(", ")}\n\nApply securely on SurePath:\n🔗 ${shareUrl}`;
                                  navigator.clipboard.writeText(message).then(() => {
                                    setCopiedGigId(gig.id);
                                    setTimeout(() => setCopiedGigId(null), 2500);
                                  });
                                }}
                                className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold border rounded-lg transition-all duration-200 cursor-pointer ${
                                  copiedGigId === gig.id
                                    ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                                    : "bg-white border-slate-200 hover:border-slate-350 text-slate-500 hover:text-slate-800"
                                }`}
                              >
                                {copiedGigId === gig.id ? (
                                  <>
                                    <Check size={11} className="text-emerald-600" />
                                    <span>Copied Info!</span>
                                  </>
                                ) : (
                                  <>
                                    <Share2 size={11} className="text-teal-600" />
                                    <span>Share Gig</span>
                                  </>
                                )}
                              </button>
                            {isRepairService && !hasHardwareBadge ? (
                              <span className="text-[9px] text-amber-700 bg-amber-50 border border-amber-100 px-2 py-1 rounded-sm flex items-center gap-1">
                                <Lock size={10} /> Needs Smart Device Badge
                              </span>
                            ) : null}
                            </div>

                            <div>
                              {gig.status === "Available" ? (
                                <button
                                  type="button"
                                  onClick={(e) => { e.stopPropagation(); applyForGig(gig); }}
                                  className="px-4 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold rounded-xl cursor-pointer"
                                >
                                  Lock in Escrow & Apply
                                </button>
                              ) : (
                                <span className={`text-[10px] font-mono font-bold uppercase rounded-lg px-2.5 py-1 ${
                                  gig.status === "Completed" ? "bg-emerald-100 text-emerald-800" :
                                  gig.status === "To_Review" ? "bg-amber-100 text-amber-800 animate-pulse" :
                                  "bg-teal-100 text-teal-800"
                                }`}>
                                  {gig.status === "In_Progress" ? "In Progress" : gig.status}
                                </span>
                              )}
                            </div>

                          </div>
                        </div>
                      );
                    })
                    )}
                  </div>

                  {/* Right Column: Active Selected Detail View & Simulated Photographic File Upload */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                    {selectedGigDetail ? (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <h3 className="font-bold text-slate-800 font-display text-sm">Active Workspace</h3>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const shareUrl = `${window.location.origin}${window.location.pathname}?gig=${selectedGigDetail.id}`;
                                const message = `📢 *SUREPATH OPPORTUNITY INVITE* 📢\n\n📌 *Gig Title:* ${selectedGigDetail.title}\n🏢 *Employer:* ${selectedGigDetail.employer}\n💰 *Escrow Contract Budget:* $${selectedGigDetail.budget}.00 USD\n📍 *Requirements:* ${selectedGigDetail.skillsNeeded.join(", ")}\n\nApply securely on SurePath:\n🔗 ${shareUrl}`;
                                navigator.clipboard.writeText(message).then(() => {
                                  setCopiedGigId(selectedGigDetail.id);
                                  setTimeout(() => setCopiedGigId(null), 2500);
                                });
                              }}
                              className={`flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold border rounded-lg transition-all duration-200 cursor-pointer ${
                                copiedGigId === selectedGigDetail.id
                                  ? "bg-emerald-50 border-emerald-300 text-emerald-700 shadow-2xs"
                                  : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-800"
                              }`}
                            >
                              {copiedGigId === selectedGigDetail.id ? (
                                <>
                                  <Check size={11} className="text-emerald-600" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Share2 size={11} className="text-teal-600" />
                                  <span>Share</span>
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => setSelectedGigDetail(null)}
                              className="text-xs text-slate-400 hover:text-slate-600 px-1 py-1"
                            >
                              Close
                            </button>
                          </div>
                        </div>

                        <div>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">TASK TITLE</span>
                          <h4 className="text-sm font-extrabold text-slate-800">{selectedGigDetail.title}</h4>
                          <p className="text-xs text-slate-600 mt-2">{selectedGigDetail.description}</p>
                        </div>

                        {/* Payout breakdown */}
                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs space-y-1.5 font-mono">
                          <div className="flex justify-between">
                            <span>Gig Contract Base Payout:</span>
                            <span className="font-bold text-slate-800">${selectedGigDetail.budget}.00</span>
                          </div>
                          <div className="flex justify-between">
                            <span>SurePath Escrow Network Fee:</span>
                            <span className="text-teal-600 font-bold">$0.00 (Developer Subsidy)</span>
                          </div>
                          <div className="h-px bg-slate-200 my-1"></div>
                          <div className="flex justify-between text-teal-800 font-bold">
                            <span>TOTAL NET INCOME (MTN Account):</span>
                            <span>${selectedGigDetail.budget}.00</span>
                          </div>
                        </div>

                        {/* Phone if hyper-local available */}
                        {selectedGigDetail.contactPhone && (
                          <div className="flex items-center gap-2 text-xs bg-teal-50/60 p-2 border border-teal-100/50 rounded-lg text-teal-900">
                            <Phone size={13} className="text-teal-600" />
                            <span>Employer Direct GSM: <b>{selectedGigDetail.contactPhone}</b></span>
                          </div>
                        )}

                        {/* Interactive Direct Messaging Interface */}
                        <div className="border border-slate-200 rounded-2xl overflow-hidden mt-3 max-h-[350px] flex flex-col bg-slate-50">
                          {/* Chat Header */}
                          <div className="bg-slate-100 px-3.5 py-2.5 flex items-center justify-between border-b border-slate-200">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <MessageSquare size={13} className="text-teal-600 shrink-0 animate-pulse" />
                              <span className="text-xs font-bold text-slate-700 truncate">Ask {selectedGigDetail.employer}</span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                              </span>
                              <span className="text-[9px] text-slate-500 uppercase font-mono font-bold tracking-wider">Hiring Agent Online</span>
                            </div>
                          </div>

                          {/* Chat Messages Log */}
                          <div className="flex-1 overflow-y-auto p-2.5 space-y-2 text-[11px] min-h-[140px] max-h-[220px] bg-white">
                            {(gigConversations[selectedGigDetail.id] || []).map((msg) => (
                              <div
                                key={msg.id}
                                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                              >
                                <div className="flex items-center gap-1 mb-0.5 text-[8.5px] text-slate-400 font-bold uppercase tracking-wide">
                                  <span>{msg.role === "user" ? "You (Candidate)" : "Employer"}</span>
                                  <span>•</span>
                                  <span>{msg.timestamp}</span>
                                </div>
                                <div
                                  className={`rounded-xl px-2.5 py-1.5 max-w-[90%] break-words leading-normal ${
                                    msg.role === "user"
                                      ? "bg-teal-600 text-white font-medium rounded-tr-none"
                                      : "bg-slate-100 text-slate-700 border border-slate-200/50 rounded-tl-none whitespace-pre-line"
                                  }`}
                                >
                                  {msg.content}
                                </div>
                              </div>
                            ))}

                            {/* Typing Indicator */}
                            {employerTypingState[selectedGigDetail.id] && (
                              <div className="flex flex-col items-start animate-pulse">
                                <div className="flex items-center gap-1 mb-0.5 text-[8.5px] text-slate-400 font-semibold uppercase tracking-wide">
                                  <span>Representative is replying</span>
                                  <span className="inline-flex gap-0.5 ml-0.5 animate-bounce">...</span>
                                </div>
                                <div className="bg-slate-100 border border-slate-200/50 rounded-lg px-2.5 py-1 rounded-tl-none text-slate-400 italic">
                                  Assessing job details...
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Message Input Box */}
                          <div className="p-1.5 bg-slate-50 border-t border-slate-200 flex gap-1">
                            <input
                              type="text"
                              value={chatInputText}
                              onChange={(e) => setChatInputText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && chatInputText.trim() && !employerTypingState[selectedGigDetail.id]) {
                                  handleSendGigMessage(selectedGigDetail.id);
                                }
                              }}
                              placeholder={`Ask about tools, schedule, or prerequisites...`}
                              className="flex-1 bg-white border border-slate-200 rounded-xl px-2.5 py-1 text-[11px] focus:outline-none focus:ring-1 focus:ring-teal-500 placeholder-slate-400"
                            />
                            <button
                              onClick={() => handleSendGigMessage(selectedGigDetail.id)}
                              disabled={!chatInputText.trim() || employerTypingState[selectedGigDetail.id]}
                              className="p-1.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 transition-colors disabled:opacity-55 disabled:hover:bg-teal-600 flex items-center justify-center cursor-pointer h-7 w-7"
                            >
                              <Send size={11} />
                            </button>
                          </div>
                        </div>

                        {/* Interactive upload triggers */}
                        {selectedGigDetail.status === "In_Progress" ? (
                          <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">SUBMIT WORK EVIDENCE (PROOFS OF IMAGE)</label>
                            
                            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors relative cursor-pointer">
                              <input
                                type="file"
                                disabled={uploadProgress}
                                onChange={() => submitGigWork(selectedGigDetail)}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                              />
                              <UploadCloud className="mx-auto text-slate-400 mb-2" size={24} />
                              <span className="text-xs font-semibold text-slate-600 block">
                                {uploadProgress ? "Simulating photograph validation stream..." : "Drag and Drop photo proof or Camera Scan"}
                              </span>
                              <span className="text-[10px] text-slate-400 block mt-1">Recommended for Coastal Fisher Salinity and Crop Weigh receipts</span>
                            </div>

                            {uploadProgress && (
                              <div className="space-y-1.5">
                                <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                  <div className="bg-teal-600 h-full animate-pulse" style={{ width: "70%" }}></div>
                                </div>
                                <span className="text-[10px] font-mono text-teal-600">Encrypting proof blocks securely...</span>
                              </div>
                            )}

                          </div>
                        ) : selectedGigDetail.status === "To_Review" ? (
                          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/50 text-center text-xs text-amber-800 animate-pulse">
                            <Coins size={18} className="mx-auto mb-1.5 text-amber-600" />
                            <p className="font-bold">Awaiting Escrow Release Approval</p>
                            <p className="text-[11px] mt-1">Employer received photo verification log. Auto-checks validate within standard 10 seconds.</p>
                          </div>
                        ) : selectedGigDetail.status === "Completed" ? (
                          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-center text-xs text-emerald-800">
                            <CheckCircle size={18} className="mx-auto mb-1.5 text-emerald-600" />
                            <p className="font-bold">Payment Successfully Released</p>
                            <p className="text-[11px] mt-1">${selectedGigDetail.budget}.00 has been transferred into your digital savings available wallet balance.</p>
                          </div>
                        ) : (
                          <div className="text-center p-4">
                            <button
                              onClick={() => applyForGig(selectedGigDetail)}
                              className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                            >
                              Apply to Contract & Secure Escrow
                            </button>
                          </div>
                        )}

                      </div>
                    ) : (
                      <div className="text-center py-20 text-slate-400 text-xs">
                        <Briefcase className="mx-auto mb-3 opacity-30" size={32} />
                        <p>Select any job listing on the left to inspect budget escrow values, employer guidelines, and validation rules.</p>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* 4. SELL (TRADE POST & MICROBUSINESS GROUP BUYING) */}
            {activeTab === "sell" && (
              <div id="panel-sell-marketplace" className="space-y-6">
                
                {/* Intro banner */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold font-display text-slate-800">SurePath Trade Post</h2>
                    <p className="text-slate-500 text-xs mt-1">
                      Direct-to-Consumer (D2C) marketplace. Pool capital with local communities to purchase inputs at deep wholesale discount ratios, or post fresh catches with motorcycle dispatch.
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setShowAddProductModal(true)}
                    className="py-2 px-4 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>List Your Harvest</span>
                  </button>
                </div>

                {/* Grid for collective Buying Pools */}
                {(activeSubTab === "all" || activeSubTab === "bulk") && (
                  <div className="space-y-3">
                  <h3 className="font-bold font-display text-slate-700 text-xs uppercase tracking-wider block">Collective Bulk Buying Cooperatives</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bulkGroups.map((group) => {
                      const completed = group.status === "Succeeded";
                      return (
                        <div key={group.id} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[9px] bg-slate-100 text-slate-600 border border-slate-200 font-extrabold px-2 py-0.5 rounded uppercase">
                                Cooperative Seed/Tools Pool
                              </span>
                              <span className={`text-[10px] font-bold ${completed ? "text-emerald-600" : "text-amber-600"}`}>
                                {group.membersJoined} / {group.maxMembers} Joined
                              </span>
                            </div>

                            <h4 className="font-bold text-slate-800 text-sm font-display leading-snug">{group.title}</h4>
                            <p className="text-slate-500 text-xs mt-2">{group.itemDescription}</p>

                            {/* Price comparisons */}
                            <div className="mt-4 grid grid-cols-2 gap-2 bg-slate-50/70 p-3 rounded-lg text-xs font-mono">
                              <div>
                                <span className="text-[10px] text-slate-400 block">STANDARD DEPOT PRICE:</span>
                                <span className="line-through text-slate-500 font-bold">${group.originalPrice}.00</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-teal-600 block">SUREPATH POOL PRICE:</span>
                                <span className="text-teal-700 font-extrabold">${group.pricePerMember}.00 (Save 45%)</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-slate-150 flex items-center justify-between">
                            <div className="flex -space-x-2">
                              {group.groupMemberAvatars.map((url, idx) => (
                                <img
                                  key={idx}
                                  src={url}
                                  alt="avatar"
                                  className="w-6 h-6 rounded-full border-2 border-white"
                                />
                              ))}
                              <span className="text-[9px] text-slate-400 ml-1.5 self-center">Joined pooling</span>
                            </div>

                            {completed ? (
                              <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg border border-emerald-100">
                                Pool Succeeded - Shipped!
                              </span>
                            ) : (
                              <button
                                onClick={() => handleJoinBulkGroup(group)}
                                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer"
                              >
                                Join Pool (${group.pricePerMember})
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                )}

                {/* Direct to Consumer Listings */}
                {(activeSubTab === "all" || activeSubTab === "market") && (
                  <div className="space-y-3 pt-4">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                    <h3 className="font-bold font-display text-slate-700 text-xs uppercase tracking-wider">Direct-to-Consumer Market Listings</h3>
                    <div className="flex gap-1">
                      {["All", "Agriculture", "Fisheries", "Handmade"].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSellCategory(cat)}
                          className={`px-3 py-1 text-xs rounded-lg border font-bold transition-all cursor-pointer ${
                            sellCategory === cat
                              ? "border-teal-500 bg-teal-50 text-teal-700 text-[11px]"
                              : "border-transparent text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {products
                      .filter((p) => sellCategory === "All" || p.category === sellCategory)
                      .map((product) => {
                        const isUserSelling = product.sellerName === profile.name;
                        return (
                          <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between">
                            <div className="p-4">
                              <div className="flex items-center gap-2 mb-3">
                                <img
                                  src={product.sellerAvatar}
                                  alt={product.sellerName}
                                  className="w-6 h-6 rounded-lg bg-slate-100 border border-slate-100"
                                />
                                <div>
                                  <span className="text-[10px] font-bold text-slate-800 block leading-none">{product.sellerName}</span>
                                  <span className="text-[8px] text-slate-400 block mt-0.5">{product.location}</span>
                                </div>
                              </div>

                              <h4 className="font-bold text-slate-800 text-xs font-display leading-snug hover:text-teal-600 transition-colors">
                                {product.title}
                              </h4>
                              <p className="text-slate-500 text-[11px] mt-1.5 leading-relaxed line-clamp-2">{product.description}</p>

                              <div className="mt-4 flex items-baseline justify-between">
                                <span className="text-[10px] text-slate-400">PRICE:</span>
                                <span className="font-mono text-sm font-extrabold text-teal-700">
                                  ${product.price} / {product.unit}
                                </span>
                              </div>
                            </div>

                            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2.5">
                              <span className="text-[10px] text-slate-400 font-mono">Qty: {product.availableQty} available</span>
                              
                              {isUserSelling ? (
                                <span className="text-[9px] bg-teal-100 text-teal-800 font-bold px-2 py-1 rounded-sm">
                                  Your Custom Ad
                                </span>
                              ) : (
                                <button
                                  onClick={() => handlePurchaseProduct(product)}
                                  className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold rounded-xl cursor-pointer"
                                >
                                  Buy Now (+ Boda Boda)
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
                )}

                {/* Post New Harvest form inline */}
                {activeSubTab === "new" && (
                  <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
                    <div className="border-b border-slate-100 pb-3">
                      <h3 className="font-extrabold text-slate-800 text-base font-display">Post Your Fresh Harvest Trade Ad</h3>
                      <p className="text-slate-500 text-xs mt-1">Fill out the details below. This will list your crop/fish immediately in the verified direct-to-consumer marketplace catalog.</p>
                    </div>
                    
                    <form onSubmit={(e) => {
                      handleCreateProduct(e);
                      setActiveSubTab("market"); // Switch immediately back to catalog view
                    }} className="space-y-4">
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">PRODUCT TITLE</label>
                          <input
                            type="text"
                            required
                            value={newProduct.title}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden text-slate-850 font-semibold"
                            placeholder="e.g. Deep Caught Tuna Snappers"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">CATEGORY</label>
                          <select
                            value={newProduct.category}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value as any }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden text-slate-800 font-bold"
                          >
                            <option value="Agriculture">Agriculture</option>
                            <option value="Fisheries">Fisheries</option>
                            <option value="Handmade">Handmade / Craft</option>
                            <option value="Services">Services (Labor/Consulting)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">PRICE (USD BASIS)</label>
                          <input
                            type="number"
                            required
                            value={newProduct.price}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden text-slate-850 font-semibold"
                            placeholder="e.g. 5"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">UNIT</label>
                          <input
                            type="text"
                            required
                            value={newProduct.unit}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, unit: e.target.value }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden text-slate-850 font-semibold"
                            placeholder="e.g. kg or basket"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">AVAILABLE QUANTITY</label>
                          <input
                            type="number"
                            required
                            value={newProduct.availableQty}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, availableQty: e.target.value }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden text-slate-850 font-semibold"
                            placeholder="e.g. 8"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">LOCATION & PICKUP DEPOT</label>
                          <input
                            type="text"
                            required
                            value={newProduct.location}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, location: e.target.value }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden text-slate-850 font-semibold"
                            placeholder="e.g. Kilifi Town docks plot"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">DESCRIPTION</label>
                          <textarea
                            value={newProduct.description}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                            className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden h-20 text-slate-850 font-semibold"
                            placeholder="Explain freshness details, sizing, and morning collection time guidelines..."
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setActiveSubTab("all")}
                          className="py-2 px-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-600 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="py-2.5 px-6 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs cursor-pointer focus:outline-hidden"
                        >
                          Publish Trade Ad
                        </button>
                      </div>
                    </form>
                  </div>
                )}

              </div>
            )}

            {/* 5. GROW (AI ADVICE, MICRO-GRANTS, MENTOR MATCH) */}
            {activeTab === "grow" && (
              <div id="panel-grow-founder" className="space-y-4">

                {/* Subsections: AI Coach */}
                {activeSubTab === "ai" && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    
                    {/* Setup inputs columns on left */}
                    <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
                      <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider block font-display">Sectors & Seed Settings</h4>
                      <p className="text-[11px] text-slate-500">
                        Choose your industry and target locations. SurePath's AI mentor evaluates real mobile-money frameworks to recommend micro-investment strategies.
                      </p>

                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">BUSINESS SECTOR</label>
                          <select
                            value={chatInputs.sector}
                            onChange={(e) => setChatInputs(prev => ({ ...prev, sector: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold focus:outline-hidden"
                          >
                            <option value="Coastal Aquaculture Retail">Coastal Aquaculture Retail (Fish/Clams)</option>
                            <option value="Electronics & Mobile screen rep">Electronics & Smartphone repair box</option>
                            <option value="Organic Sweet Yam Cultivation">Organic Sweet Yam Cultivation</option>
                            <option value="General Tailoring & Craft D2C">General Tailoring & Craft D2C</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">ESTIMATED CAPITAL RESOURCES</label>
                          <input
                            type="text"
                            value={chatInputs.budgetText}
                            onChange={(e) => setChatInputs(prev => ({ ...prev, budgetText: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold focus:outline-hidden"
                            placeholder="e.g. $150 Micro-grant"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">LOCAL OPERATIONAL REGION</label>
                          <input
                            type="text"
                            value={chatInputs.location}
                            onChange={(e) => setChatInputs(prev => ({ ...prev, location: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold focus:outline-hidden"
                            placeholder="e.g. Kilifi North, Wesa beach"
                          />
                        </div>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 leading-snug">
                        <span>Model Active: Gemini 3.5 Flash</span>
                        <span>Stateful Context OK</span>
                      </div>
                    </div>

                    {/* Chat screen in middle/right */}
                    <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl flex flex-col h-[520px] overflow-hidden shadow-sm">
                      <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse"></span>
                          <div>
                            <span className="font-bold text-xs block text-white font-display">SurePath Business AI Mentor</span>
                            <span className="text-[9px] text-teal-300 block">Personalized Business Modeler</span>
                          </div>
                        </div>

                        <span className="text-[10px] text-slate-400 font-mono">Status: Connected</span>
                      </div>

                      {/* Message History flow */}
                      <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
                        {aiChatHistory.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed whitespace-pre-wrap ${
                                msg.role === "user"
                                  ? "bg-teal-600 text-white rounded-tr-none"
                                  : "bg-slate-50 border border-slate-100 text-slate-800 rounded-tl-none prose prose-indigo max-w-none"
                              }`}
                            >
                              {msg.content}
                              <span className={`block text-[8px] mt-2 ${msg.role === "user" ? "text-teal-200 text-right" : "text-slate-400"}`}>
                                {msg.timestamp}
                              </span>
                            </div>
                          </div>
                        ))}

                        {isAiLoading && (
                          <div className="flex justify-start">
                            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 rounded-tl-none flex items-center gap-2 text-xs text-slate-500">
                              <Loader2 size={13} className="animate-spin text-teal-600 animate-spin" />
                              <span>AI Architect is drafting customized community modeling plan...</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Post input form */}
                      <form onSubmit={sendChatMessage} className="p-3 bg-slate-50 border-t border-slate-150 flex items-center gap-2">
                        <input
                          type="text"
                          required
                          value={chatInputs.message}
                          disabled={isAiLoading}
                          onChange={(e) => setChatInputs(prev => ({ ...prev, message: e.target.value }))}
                          className="flex-1 bg-white border border-black rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                          placeholder="Ask AI: 'Give me 3 high margin steps for my yam farm...'"
                        />
                        <button
                          type="submit"
                          disabled={isAiLoading || !chatInputs.message.trim()}
                          className="p-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl transition-all cursor-pointer disabled:opacity-40"
                        >
                          <Send size={15} />
                        </button>
                      </form>
                    </div>

                  </div>
                )}

                {/* Subsections: Grants */}
                {activeSubTab === "grants" && (
                  <div className="space-y-4">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {grants.map((grant) => {
                        const meetsScore = profile.trustScore >= grant.minTrustScore;
                        const isApproved = grant.status === "Approved";
                        return (
                          <div key={grant.id} className="bg-white border border-slate-250 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-extrabold uppercase font-mono text-slate-400 uppercase">PROVIDER: {grant.provider}</span>
                                <span className="font-display text-base font-extrabold text-teal-700 font-mono">${grant.amount} USD Equivalent</span>
                              </div>

                              <h4 className="font-bold text-slate-800 text-sm font-display leading-tight">{grant.title}</h4>
                              <p className="text-slate-500 text-xs leading-normal">{grant.description}</p>

                              {/* Minimum score and checklist requirements */}
                              <div className="mt-4 space-y-2">
                                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block">ELIGIBILITY REQUIREMENT CHECKPOINTS</span>
                                <div className="space-y-1 text-xs">
                                  <div className="flex items-center gap-1.5 text-[11px]">
                                    <span className={meetsScore ? "text-emerald-600" : "text-rose-500"}>
                                      {meetsScore ? "✓" : "❌"}
                                    </span>
                                    <span className={meetsScore ? "text-slate-600" : "text-slate-400"}>
                                      Trust Reputation Standing required: <b>{grant.minTrustScore}</b> (Current: {profile.trustScore})
                                    </span>
                                  </div>

                                  {grant.requirements.map((req, rIdx) => {
                                    const holdsRequiredBadge = rIdx === 1 ? (
                                      grant.id === "g-2" ? profile.badges.some(b => b.id === "badge-fish") : true
                                    ) : true;

                                    return (
                                      <div key={rIdx} className="flex items-center gap-1.5 text-[11px]">
                                        <span className={holdsRequiredBadge ? "text-emerald-600" : "text-amber-500"}>
                                          {holdsRequiredBadge ? "✓" : "⚡"}
                                        </span>
                                        <span className={holdsRequiredBadge ? "text-slate-600" : "text-slate-400"}>
                                          {req}
                                        </span>
                                      </div>
                                    )
                                  })}
                                </div>
                              </div>
                            </div>

                            <div className="mt-5 pt-3.5 border-t border-slate-100 flex justify-end">
                              {isApproved ? (
                                <span className="text-xs bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1">
                                  <Check size={12} /> Approved & Transferred
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleApplyForGrant(grant)}
                                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                                >
                                  Submit Request (Instant Scan)
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Subsections: Mentors */}
                {activeSubTab === "mentors" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {mentors.map((mentor) => {
                      const isBooked = bookedMentors.includes(mentor.id);
                      return (
                        <div key={mentor.id} className="bg-white border border-slate-205 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                          <div className="text-center py-2">
                            <img
                              src={mentor.avatar}
                              alt={mentor.name}
                              className="w-16 h-16 rounded-full mx-auto bg-slate-50 border border-slate-100 mb-2.5"
                            />
                            <h4 className="font-extrabold text-slate-800 text-sm font-display leading-none">{mentor.name}</h4>
                            <span className="text-[10px] text-teal-600 font-bold block mt-1 uppercase font-mono">{mentor.location}</span>
                            <span className="text-amber-500 text-xs font-bold block mt-1">★ {mentor.rating} ({mentor.completedCalls} calls completed)</span>

                            <div className="mt-4 bg-slate-50 border border-slate-100/50 p-2.5 rounded-xl text-xs text-slate-600 leading-normal min-h-[50px] flex items-center justify-center">
                              <span><b>Expertise:</b> {mentor.expertise}</span>
                            </div>
                          </div>

                          <div className="border-t border-slate-100 pt-3.5 mt-2 space-y-2">
                            <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                              <span>NEXT SCHEUDLE WINDOW</span>
                              <span className="text-slate-500 font-mono">{mentor.nextAvailable.split(" ")[0]}</span>
                            </div>
                            <button
                              onClick={() => handleBookMentor(mentor)}
                              className={`w-full py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                                isBooked
                                  ? "bg-slate-100 text-slate-400 font-medium"
                                  : "bg-teal-600 hover:bg-teal-700 text-white hover:shadow-xs"
                              }`}
                            >
                              {isBooked ? "✓ Call Booked (Linked)" : "Book 15-Min Free Call"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            )}

            </div>
          </div>
        </div>
      </main>
      </div>

      {/* FOOTER BAR */}
      <footer id="global-page-footer" className="bg-blue-950 border-t border-blue-900/60 px-6 py-4 flex items-center justify-center shrink-0 text-emerald-400 font-bold italic text-xs relative z-10 select-none">
        <div className="flex items-center gap-4">
          <span>Developed by M.K morris</span>
          <span className="opacity-60 select-none">•</span>
          <span>@2026 surepath ecomimics</span>
          <span className="opacity-60 select-none">•</span>
          <span>All rights reserved</span>
        </div>
      </footer>

      {/* HARVEST MARKETING D2C MODAL FORM */}
      {showAddProductModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleCreateProduct}
            className="bg-white rounded-2xl w-full max-w-lg p-5 border border-slate-100 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold font-display text-slate-800">List Your Fresh Catch or Crop Tuber</h3>
              <button
                type="button"
                onClick={() => setShowAddProductModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold uppercase"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">PRODUCT TITLE</label>
                <input
                  type="text"
                  required
                  value={newProduct.title}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                  placeholder="e.g. Deep Caught Tuna Snappers"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">CATEGORY</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value as any }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                >
                  <option value="Agriculture">Agriculture</option>
                  <option value="Fisheries">Fisheries</option>
                  <option value="Handmade">Handmade / Craft</option>
                  <option value="Services">Services (Labor/Consulting)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">PRICE (USD BASIS)</label>
                <input
                  type="number"
                  required
                  value={newProduct.price}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                  placeholder="e.g. 5"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">UNIT</label>
                <input
                  type="text"
                  required
                  value={newProduct.unit}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, unit: e.target.value }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                  placeholder="e.g. kg or basket"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">AVAILABLE QUANTITY</label>
                <input
                  type="number"
                  required
                  value={newProduct.availableQty}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, availableQty: e.target.value }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                  placeholder="e.g. 8"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">LOCATION & PICKUP DEPOT</label>
                <input
                  type="text"
                  required
                  value={newProduct.location}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden"
                  placeholder="e.g. Kilifi Town docks plot"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">DESCRIPTION</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-slate-50 border border-black rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-green-500 focus:border-green-600 focus:outline-hidden h-20"
                  placeholder="Explain freshness details, sizing, and morning collection time guidelines..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddProductModal(false)}
                className="py-2 px-4 rounded-xl border border-slate-100 bg-slate-50 text-slate-600 text-xs text-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-2 px-5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold text-center"
              >
                Publish Trade Ad
              </button>
            </div>
          </form>
        </div>
      )}      {/* AVATAR CUSTOMIZATION MODAL */}
      {showAvatarModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 md:p-8 border border-slate-105 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-205">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5 text-teal-700">
                <User size={20} className="text-teal-600" />
                <div>
                  <h3 className="font-bold font-display text-slate-800 text-base">Edit Profile & Account Settings</h3>
                  <p className="text-[11px] text-slate-500 font-medium">Update your SurePath identity card, customize avatar, or sign out</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAvatarModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold uppercase transition-colors p-1 cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {/* Modal Body Grid */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              
              {/* Left Form Column (col-span-2) */}
              <div className="md:col-span-2 space-y-5 bg-slate-50 border border-slate-100 p-5 rounded-2xl flex flex-col justify-between">
                
                <div className="space-y-4">
                  {/* Title / Header */}
                  <div>
                    <span className="text-[10px] font-extrabold uppercase font-mono tracking-wider text-teal-700 bg-teal-50 px-2 py-1 rounded-md">
                      My Identity ID
                    </span>
                  </div>

                  {/* Avatar Preview */}
                  <div className="flex flex-col items-center justify-center py-2 relative">
                    {profileSaved ? (
                      <span className="absolute -top-1 px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[8.5px] uppercase tracking-wider animate-pulse">✓ Saved</span>
                    ) : (draftAvatar !== profile.avatar || draftName !== profile.name || draftRole !== profile.role) ? (
                      <span className="absolute -top-1 px-2.5 py-0.5 bg-amber-100 text-amber-800 rounded-full font-bold text-[8.5px] uppercase tracking-wider">Unsaved Changes</span>
                    ) : (
                      <span className="absolute -top-1 px-2.5 py-0.5 bg-slate-200 text-slate-600 rounded-full font-bold text-[8.5px] uppercase tracking-wider">Active Status</span>
                    )}

                    <img
                      src={draftAvatar || profile.avatar || "https://api.dicebear.com/7.x/pixel-art/svg?seed=James"}
                      alt="Avatar Live Preview"
                      className="w-24 h-24 rounded-2xl bg-slate-900 border-4 border-teal-500 object-cover shadow-md transition-all duration-200 mt-2"
                    />
                    <p className="text-[10px] font-mono text-slate-400 mt-2">ID Rating Checkpoint: {profile.trustScore}/100</p>
                  </div>

                  {/* Profile Edit Fields */}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Full Name / Business Alias</label>
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => {
                          setDraftName(e.target.value);
                          setProfileSaved(false);
                        }}
                        placeholder="e.g. Amina Mohammed"
                        className="w-full bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-800 transition-all font-medium"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Role / Focus Area</label>
                      <select
                        value={draftRole}
                        onChange={(e) => {
                          setDraftRole(e.target.value);
                          setProfileSaved(false);
                        }}
                        className="w-full bg-white border border-slate-200 hover:border-slate-350 focus:border-teal-500 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-800 transition-all font-medium cursor-pointer"
                      >
                        <option value="SurePath Member">SurePath Member</option>
                        <option value="SurePath Trailblazer">SurePath Trailblazer</option>
                        <option value="Maize Producer & Trader">Maize Producer & Trader</option>
                        <option value="Mobile Device Repair Technician">Mobile Device Repair Technician</option>
                        <option value="Off-Grid Solar Installer">Off-Grid Solar Installer</option>
                        <option value="Artisanal Baker & Caterer">Artisanal Baker & Caterer</option>
                        <option value="Motorcycle Dispatch Rider">Motorcycle Dispatch Rider</option>
                        <option value="Poultry Farm Manager">Poultry Farm Manager</option>
                        <option value="Tailor & Fashion Designer">Tailor & Fashion Designer</option>
                        <option value="Retail Shop Assistant">Retail Shop Assistant</option>
                      </select>
                    </div>

                    {/* Dedicated Save Profile Button Inside form */}
                    <div className="pt-2 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={handleSaveAndExit}
                        className="w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all hover:scale-[1.01] duration-150 flex items-center justify-center gap-1.5 cursor-pointer animate-pulse"
                        id="save-exit-profile-inner-btn"
                      >
                        <span>💾 Save & Exit</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Customizer Panel (Col span-3) */}
              <div className="md:col-span-3 space-y-4 max-h-[420px] overflow-y-auto pr-1">
                
                {/* 1. FILE UPLOAD (Allow users to upload images from file) */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Upload Custom Image File</p>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-teal-500 hover:bg-teal-50/10 rounded-xl p-3 cursor-pointer transition-colors text-center bg-slate-50/50">
                    <Camera size={18} className="text-slate-400 mb-1" />
                    <span className="text-xs text-slate-700 font-bold">Choose Image from Device</span>
                    <span className="text-[9px] text-slate-400 mt-0.5">JPEG, PNG or SVG file up to 3MB</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageFileUpload}
                    />
                  </label>
                </div>

                {/* 2. EMOJI SELECTOR */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select an Emoji Avatar</p>
                  <div className="grid grid-cols-6 gap-2 p-2 bg-slate-50 border border-slate-200/60 rounded-xl max-h-[110px] overflow-y-auto">
                    {EMOJI_OPTIONS.map((emoji) => {
                      const sampleUri = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23eceff1" rx="20"/><text y="70" x="15" font-size="60">${emoji}</text></svg>`;
                      const isCurrentDraft = draftAvatar === sampleUri;
                      return (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => handleSelectEmoji(emoji)}
                          className={`text-2xl p-1 rounded-lg border-2 transition-all hover:scale-110 bg-white flex items-center justify-center cursor-pointer ${
                            isCurrentDraft ? "border-teal-500 bg-teal-50/30 scale-105 shadow-sm" : "border-slate-100 hover:border-slate-300"
                          }`}
                        >
                          {emoji}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. PRESETS */}
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2 tracking-wider">Choose a Verified Preset</p>
                  <div className="grid grid-cols-4 gap-2 max-h-[110px] overflow-y-auto pr-1 pb-1">
                    {AVATAR_PRESETS.map((preset) => {
                      const tempUrl = `https://api.dicebear.com/7.x/${preset.style}/svg?seed=${encodeURIComponent(preset.name)}`;
                      const isCurrent = draftAvatar === tempUrl;
                      return (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => handleSelectPreset(preset)}
                          className={`p-1.5 rounded-xl border-2 transition-all hover:scale-105 cursor-pointer relative bg-white flex flex-col items-center justify-center ${
                            isCurrent ? "border-teal-500 bg-teal-50/20" : "border-slate-100 hover:border-slate-300"
                          }`}
                        >
                          <img
                            src={tempUrl}
                            alt={preset.name}
                            className="w-8 h-8 rounded-lg bg-slate-50"
                          />
                          <span className="text-[9px] text-slate-505 font-bold truncate max-w-full mt-1">{preset.name}</span>
                          {isCurrent && (
                            <span className="absolute top-0 right-0 bg-teal-500 text-white text-[7px] w-3 h-3 rounded-full flex items-center justify-center font-bold">✓</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. CUSTOM SEED GENERATOR */}
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <p className="text-[10px] font-bold text-slate-550 uppercase tracking-wider font-mono font-bold">Generate Unique Seed</p>
                  <div className="flex gap-2">
                    <select
                      value={avatarStyle}
                      onChange={(e) => setAvatarStyle(e.target.value)}
                      className="bg-white border border-slate-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none text-slate-700"
                    >
                      <option value="pixel-art">Pixel Art</option>
                      <option value="avataaars">Avataaars</option>
                      <option value="bottts">Bottts</option>
                      <option value="lorelei">Lorelei</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Type any word, name or number..."
                      value={avatarSeedInput}
                      onChange={(e) => setAvatarSeedInput(e.target.value)}
                      className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-805"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCustomSeed}
                      className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Generate
                    </button>
                  </div>
                </div>

                {/* 5. LINK CUSTOM URL */}
                <div className="space-y-1.5 pb-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Or Paste Custom Image URL</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={avatarCustomUrl}
                      onChange={(e) => setAvatarCustomUrl(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-850"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCustomUrl}
                      className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Apply Link
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAvatarModal(false)}
                className="w-full sm:w-auto py-2 px-4 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all cursor-pointer text-center flex items-center justify-center gap-1.5"
              >
                <span>🏠 Cancel & Go Home</span>
              </button>
              
              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSaveProfileAvatar}
                  className="w-full sm:w-auto py-2 px-5 text-xs font-bold rounded-xl shadow-xs transition-all focus:outline-none cursor-pointer bg-teal-50 hover:bg-teal-100 text-teal-700 hover:scale-102 border border-teal-200"
                >
                  Save (Keep Open)
                </button>
                
                <button
                  type="button"
                  onClick={handleSaveAndExit}
                  className="w-full sm:w-auto py-2 px-6 text-xs font-bold rounded-xl shadow-md transition-all focus:outline-none cursor-pointer flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-750 text-white hover:scale-102 border border-teal-550"
                >
                  <span>💾 Save & Exit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 📖 PRO SYSTEM PITCH & PRESENTATION DECK MODAL */}
      {showPitchDeck && (
        <div id="presentation-deck-modal" className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto select-none font-sans">
          <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-800/80 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden relative flex flex-col min-h-[500px] md:min-h-[550px] transition-all duration-300">
            
            {/* Upper Glow decoration */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-teal-500/80 to-transparent"></div>
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/40 relative z-10">
              <div className="flex items-center gap-2">
                <BookOpen className="text-emerald-400" size={16} />
                <div>
                  <h3 className="text-white text-xs font-bold uppercase tracking-widest font-display">SurePath Ecomomics</h3>
                  <p className="text-[10px] text-teal-400 font-medium tracking-wide">Grassroots Systems Architecture & Overview Presentation</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPitchDeck(false)}
                className="w-7 h-7 bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-white rounded-full flex items-center justify-center transition-colors border border-slate-700/50 cursor-pointer text-lg leading-none font-bold animate-pulse"
                title="Close Presentation"
              >
                ×
              </button>
            </div>

            {/* Slide Body / Content Window */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-center relative z-10 text-slate-200">
              {currentPitchSlide === 0 && (
                <div className="space-y-6 text-center max-w-2xl mx-auto animate-fade-in">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] bg-teal-500/10 border border-teal-500/20 text-teal-400 px-3 py-1 rounded-full px-2.5 py-1">
                    📖 Welcome Slide
                  </span>
                  
                  {/* Central Handshake Logo */}
                  <div className="flex justify-center my-3 relative">
                    <div className="absolute inset-0 bg-teal-500/10 rounded-full blur-2xl scale-125 font-sans"></div>
                    <SurePathLogo className="w-20 h-20 md:w-24 md:h-24 scale-110 shadow-2xl relative z-10 border-4 border-teal-500/40" />
                  </div>

                  <h1 className="text-3xl md:text-4xl font-black font-display text-white tracking-tight leading-none">
                    SurePath <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500">Ecomomics</span>
                  </h1>
                  
                  <p className="text-sm text-slate-350 leading-relaxed font-semibold">
                    "Your path to endless opportunity."
                  </p>
                  
                  <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                    SurePath empowers local self-employed professionals, traders, and agricultural communities with an integrated ecosystem of digital identities, mobile-money trade escrows, bulk group purchasing, and skill micro-credits.
                  </p>

                  <div className="inline-flex items-center justify-center gap-2 pt-2 text-[10px] text-teal-400 font-mono">
                    <span>Active Version 1.2.0</span>
                    <span className="opacity-30">•</span>
                    <span>No Server dependencies</span>
                    <span className="opacity-30">•</span>
                    <span>100% Client Managed</span>
                  </div>
                </div>
              )}

              {currentPitchSlide === 1 && (
                <div className="space-y-4 text-left animate-fade-in">
                  <div className="flex items-center justify-between border-b border-slate-800/50 pb-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#f87171]">
                      ⚠️ Slide 2: The Core Problem
                    </span>
                    <span className="text-[11px] text-slate-400">Key Friction Points Resolved</span>
                  </div>
                  
                  <h2 className="text-lg md:text-xl font-bold font-display text-white">
                    What Structural Failure Triggers the Need for SurePath?
                  </h2>
                  <p className="text-xs text-slate-350 leading-relaxed max-w-2xl">
                    Isolated small trade practitioners, producers, and delivery coordinators operate inside fragmented cash-based micro-markets. This subjects individuals to multiple economic systemic vulnerabilities:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-rose-400 flex items-center gap-1.5 font-display uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                        1. The Trust and reputation Gap
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Local repair techs, bakers, or drivers have no portable history of competency. Predatory banks exclude them because they lack land title deeds and collateral.
                      </p>
                    </div>

                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-rose-400 flex items-center gap-1.5 font-display uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                        2. The Tiny Starter Capital Barrier
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Sourcing even $100–$250 USD to buy basic ovens, solar panels, maize seeds, or testing toolkits requires high-interest mobile-loan apps that perpetuate poverty traps.
                      </p>
                    </div>

                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-rose-400 flex items-center gap-1.5 font-display uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                        3. Retail Input Markups
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Working alone, trade masters must buy inputs (fertilizer, flour bulk bags, screens) at steep retail premiums, instantly giving up their critical margin to third-party resellers.
                      </p>
                    </div>

                    <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-rose-400 flex items-center gap-1.5 font-display uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                        4. Bid & Gig Non-Payment Risks
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Freelance gig workers and dispatchers have no automated escrow protection. They are highly vulnerable to clients refusing to pay after miles or hours of hard work.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {currentPitchSlide === 2 && (
                <div className="space-y-4 text-left animate-fade-in w-full">
                  <div className="flex items-center justify-between border-b border-slate-800/50 pb-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400">
                      🎯 Slide 3: Targeted People
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">Grassroots Personas & Specific Needs</span>
                  </div>
                  
                  <h2 className="text-lg md:text-xl font-bold font-display text-white">
                    Who Benefits Most from Using the SurePath Eco-System?
                  </h2>
                  <p className="text-xs text-slate-350 leading-relaxed max-w-2xl">
                    SurePath has been engineered from the ground up to solve direct issues for five critical grassroots labor sectors:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 max-h-[280px] overflow-y-auto pr-1">
                    <div className="flex gap-2.5 bg-slate-900/45 border border-slate-800/60 p-3 rounded-xl items-start">
                      <span className="text-sm leading-none bg-emerald-500/10 p-1.5 rounded-lg">🌾</span>
                      <div>
                        <h4 className="font-bold text-[11px] text-white">Maize Producers & Farmers</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                          Pool fertilizer buys at 45% discount, secure safe dispatch routing, and plant with space guidance.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5 bg-slate-900/45 border border-slate-800/60 p-3 rounded-xl items-start">
                      <span className="text-sm leading-none bg-amber-500/10 p-1.5 rounded-lg">🍞</span>
                      <div>
                        <h4 className="font-bold text-[11px] text-white">Artisanal Bakers & Cooks</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                          Participate in bulk flour ordering directly from depots and secure event gig escrows.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5 bg-slate-900/45 border border-slate-800/60 p-3 rounded-xl items-start">
                      <span className="text-sm leading-none bg-cyan-500/10 p-1.5 rounded-lg">🔌</span>
                      <div>
                        <h4 className="font-bold text-[11px] text-white">Solar Installers</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                          Claim local installation jobs, perform off-grid diagnostics, and obtain sector trade badges.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5 bg-slate-900/45 border border-slate-800/60 p-3 rounded-xl items-start">
                      <span className="text-sm leading-none bg-blue-500/10 p-1.5 rounded-lg">📱</span>
                      <div>
                        <h4 className="font-bold text-[11px] text-white">Repair Technicians</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                          Pass testing quizzes to show credential badges and buy screen panels at wholesale prices.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5 bg-slate-900/45 border border-slate-800/60 p-3 rounded-xl items-start md:col-span-2">
                      <span className="text-sm leading-none bg-indigo-500/10 p-1.5 rounded-lg">🏍️</span>
                      <div>
                        <h4 className="font-bold text-[11px] text-white">Motorcycle Dispatch Riders</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                          Claim secure delivery courier contracts, coordinate with local trade depots seamlessly, and verify milestones on dispatch gigs.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentPitchSlide === 3 && (
                <div className="space-y-4 text-left animate-fade-in">
                  <div className="flex items-center justify-between border-b border-slate-800/50 pb-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400 font-mono">
                      🛠️ Slide 4: The 4 Core Solutions
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">An Interlocking Grassroots Ecosystem</span>
                  </div>
                  
                  <h2 className="text-lg md:text-xl font-bold font-display text-white">
                    How Does SurePath Deliver Value?
                  </h2>
                  <p className="text-xs text-slate-350 leading-relaxed max-w-2xl text-justify">
                    We replace extractive channels with highly supportive micro-business modules:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400 font-extrabold font-mono text-xs shrink-0 border border-teal-500/20">
                        1
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider font-display">Trust Score Engine</h4>
                        <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">
                          Scores from 0 to 100 grow based on verified quiz passes and on-time task completions, acting as a collateral-free digital reputation standard.
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-extrabold font-mono text-xs shrink-0 border border-emerald-500/20">
                        2
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider font-display">Safe Escrow Gigs</h4>
                        <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">
                          Guarantees mobile-money transaction payouts by locking project funds in escrow, releasing them only when trade milestones are declared as complete.
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-extrabold font-mono text-xs shrink-0 border border-cyan-500/20">
                        3
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider font-display">D2C Group buy Pools</h4>
                        <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">
                          Allows local traders to assemble in buying pools. Buy commercial fertilizer, flour bulk bags, or devices at deep wholesale discount ratios.
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-extrabold font-mono text-xs shrink-0 border border-indigo-500/20">
                        4
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wider font-display">Micro-start Grants</h4>
                        <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">
                          Injects collateral-free mobile starter grants ($100 to $250) directly into digital wallets when certain trust levels or trade badging thresholds are passed.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentPitchSlide === 4 && (
                <div className="space-y-4 text-left animate-fade-in">
                  <div className="flex items-center justify-between border-b border-slate-800/50 pb-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 font-mono">
                      📈 Slide 5: System Mechanics & Economics
                    </span>
                    <span className="text-[11px] text-slate-400">Sustainable Micro-Economics</span>
                  </div>
                  
                  <h2 className="text-lg md:text-xl font-bold font-display text-white">
                    A Closed-Loop Network of Community Trust
                  </h2>
                  <p className="text-xs text-slate-350 leading-relaxed max-w-2xl">
                    SurePath creates high-velocity community economic activity by linking digital labor blocks to raw material supply pipelines:
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="bg-slate-900/55 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-amber-400 font-display uppercase tracking-wide">
                        🔄 1. High Circular Velocity Design
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        When a trade user earns $45.00 from a mobile-money delivery escrow, that capital resides in their SurePath M-Pesa digital wallet. Instead of withdrawing immediately, they can apply that wallet balance to purchase wholesale bulk inputs (like flour or seeds) inside the D2C pool trade post. The wealth remains entirely locked in local community loops.
                      </p>
                    </div>

                    <div className="bg-slate-900/55 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-amber-400 font-display uppercase tracking-wide">
                        💸 2. Subsidized Trade Costs
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        To encourage self-employed traders to migrate from unsecured cash deals, SurePath's escrow administrative fee has been set at **$0.00 USD (Developer Subsidy)**. Gigs contain no transaction frictional loss.
                      </p>
                    </div>

                    <div className="bg-slate-900/55 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                      <h4 className="font-bold text-xs text-amber-400 font-display uppercase tracking-wide">
                        ⚡ 3. 100% Client-Side Portability
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        SurePath bypasses unnecessary servers or external databases. Built on clean react states with full local-simulation, the user's phone maintains secure proof of verification and identity records.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions/Controls Footer */}
            <div className="px-6 py-4 border-t border-slate-800/40 bg-slate-950 flex items-center justify-between z-10">
              <span className="text-[10px] text-slate-500 font-mono tracking-wider font-medium">
                Slide {currentPitchSlide + 1} of 5
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPitchSlide === 0}
                  onClick={() => setCurrentPitchSlide((prev) => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  <span>←</span>
                  <span>Prev</span>
                </button>

                {currentPitchSlide < 4 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentPitchSlide((prev) => Math.min(4, prev + 1))}
                    className="px-4 py-1.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-500 text-white transition-all cursor-pointer flex items-center gap-1"
                  >
                    <span>Next</span>
                    <span>→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPitchDeck(false)}
                    className="px-4 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Finish & Close</span>
                    <span>✓</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
