import React, { useState, FormEvent } from "react";
import { Laptop, ArrowRight, Play, BookOpen, CheckCircle, ChevronRight, HelpCircle, Bot, MessageSquare, Globe, Mail, X, BarChart2, DollarSign, Award, Printer, Download, Sparkles, Share2, Plus, Trash2, Edit, Lock, Unlock, Eye, EyeOff, ShieldAlert } from "lucide-react";
import { UserProfile } from "../types";

interface AdsTrainerLandingProps {
  onOpenLabs: () => void;
  userProfile: UserProfile | null;
  onRefreshProfile: () => void;
}

export default function AdsTrainerLanding({ onOpenLabs, userProfile, onRefreshProfile }: AdsTrainerLandingProps) {
  // Modal states
  const [showRoiModal, setShowRoiModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  
  // ROI Calculator input states
  const [monthlySpend, setMonthlySpend] = useState(5000);
  const [currentCpa, setCurrentCpa] = useState(50);
  const [targetCpa, setTargetCpa] = useState(38);
  const [convRate, setConvRate] = useState(2.5);

  // Cohort Form input states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("Google Ads Specialist");
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  // Certificate Generator states
  const [certName, setCertName] = useState("");
  const [certTrack, setCertTrack] = useState("Google Ads Domination");
  const [certGrade, setCertGrade] = useState("Distinction (GPA 4.0)");
  const [certDate, setCertDate] = useState("2026-07-04");
  const [certId, setCertId] = useState("SME-902-1402");
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);
  const [certGenerated, setCertGenerated] = useState(false);

  // Instructor States
  const [showInstructorModal, setShowInstructorModal] = useState(false);
  const [instructorMode, setInstructorMode] = useState<"register" | "login">("register");
  const [instructorName, setInstructorName] = useState("");
  const [instructorEmail, setInstructorEmail] = useState("");
  const [instructorUsername, setInstructorUsername] = useState("");
  const [instructorPassword, setInstructorPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [instructorLoginId, setInstructorLoginId] = useState("");
  const [instructorLoginPassword, setInstructorLoginPassword] = useState("");
  const [isInstructorLoggedIn, setIsInstructorLoggedIn] = useState(false);
  const [instructorProfileName, setInstructorProfileName] = useState("");
  const [instructorCredits, setInstructorCredits] = useState(0);
  const [isShared, setIsShared] = useState(false);
  const [isRegistrationJustSuccess, setIsRegistrationJustSuccess] = useState(false);

  // Curriculum State
  const [curriculumList, setCurriculumList] = useState([
    {
      id: "course-website-builder",
      title: "Website Builder Sandbox Masterclass",
      description: "Learn custom visual site construction, modular content sections, fast loading responsive grids, and semantic SEO tag integrations within SWANAYA's visual web sandbox.",
      tags: ["Visual Layouts", "Bento Grid CSS", "Tailwind Sandbox"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      icon: "laptop"
    },
    {
      id: "course-domain-registry",
      title: "Domain Registry & DNS Infrastructure",
      description: "Master domain registration systems and DNS zones. Configure custom TLD mapping, Nameservers, A Records, CNAMEs, and MX routing paths.",
      tags: ["DNS resolution", "A / CNAME Maps", "Zone Registry"],
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80",
      icon: "book"
    },
    {
      id: "course-auth-registration",
      title: "Secure Identity & Registration Gate",
      description: "Build robust authentication pathways. Implement registration panels, password safety checks, token-based session persistence, and secure route barriers.",
      tags: ["Credential Hashing", "MFA Secure Gate", "Cookie Tokens"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      icon: "chart"
    }
  ]);

  // Curriculum Editing States
  const [editingTrack, setEditingTrack] = useState<any | null>(null);
  const [isAddingTrack, setIsAddingTrack] = useState(false);
  const [trackTitle, setTrackTitle] = useState("");
  const [trackDescription, setTrackDescription] = useState("");
  const [trackTags, setTrackTags] = useState("");
  const [trackImage, setTrackImage] = useState("");

  // SEO Verification States
  const [certStepIndex, setCertStepIndex] = useState(0);
  const [certVerificationLog, setCertVerificationLog] = useState<string[]>([]);

  // Student Enrollment & Course Video Guide States
  const [selectedEnrollTrack, setSelectedEnrollTrack] = useState<any | null>(null);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [studentUsername, setStudentUsername] = useState("");
  const [studentPassword, setStudentPassword] = useState("");
  const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(false);
  const [studentEnrolledTracks, setStudentEnrolledTracks] = useState<string[]>(["course-website-builder"]); // Pre-enrolled in Website Builder Sandbox
  const [studentLoginTab, setStudentLoginTab] = useState<"login" | "register">("login");
  const [studentRegName, setStudentRegName] = useState("");
  const [studentRegUsername, setStudentRegUsername] = useState("");
  const [studentRegPassword, setStudentRegPassword] = useState("");
  const [activeVideoModule, setActiveVideoModule] = useState(2); // default to Module 2
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(15);
  const [studentSessionName, setStudentSessionName] = useState("");

  // Chatbot states
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", text: "Hello! I'm the SWANAYA MEDIA ENTERPRISES Training Assistant. How can I guide you today on our core disciplines: Innovate, Inspire, Excel?" }
  ]);
  const [chatInput, setChatInput] = useState("");

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setRegistrationSuccess(true);
    setTimeout(() => {
      setRegistrationSuccess(false);
      setShowRegisterModal(false);
      setFullName("");
      setEmail("");
    }, 4000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { role: "user", text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");

    // Simple automatic response selection
    setTimeout(() => {
      let assistantResponse = "That's a great question! Our media buying cohorts cover high-intent keyword grouping, custom pixels, and exact ad targeting. You can practice this right now in the Digital Sandbox Sandbox above!";
      if (chatInput.toLowerCase().includes("google")) {
        assistantResponse = "Google Ads Domination covers Search Arbitrage, GTM setups, and smart bidding. Be sure to check out the Google Search Console simulator in the Sandbox above!";
      } else if (chatInput.toLowerCase().includes("meta") || chatInput.toLowerCase().includes("facebook")) {
        assistantResponse = "Meta training teaches you to build high-converting lookalike audiences, leverage pixels, and design conversion-first ad copy.";
      } else if (chatInput.toLowerCase().includes("domain") || chatInput.toLowerCase().includes("dns")) {
        assistantResponse = "Our Instant Domain Registry inside the Practice Portal allows you to register draft domains and edit real DNS zone files like an expert administrator.";
      } else if (chatInput.toLowerCase().includes("sandbox") || chatInput.toLowerCase().includes("website") || chatInput.toLowerCase().includes("build")) {
        assistantResponse = "The Sandbox Website Builder lets you type any business name and uses Gemini to instantly design a complete responsive layout using Tailwind CSS!";
      }

      setChatMessages(prev => [...prev, { role: "assistant", text: assistantResponse }]);
    }, 1000);
  };

  // Certificate Helper Actions
  const handleRegenerateCertId = () => {
    const p1 = Math.floor(100 + Math.random() * 900);
    const p2 = Math.floor(1000 + Math.random() * 9000);
    setCertId(`SME-${p1}-${p2}`);
  };

  const handleGenerateCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certName.trim()) return;
    setIsGeneratingCert(true);
    setCertVerificationLog([]);
    setCertStepIndex(0);

    const steps = [
      "Auditing Search Console SEO-friendly markers... [PASSED]",
      "Evaluating canonical hierarchy & sitemap.xml indexing... [PASSED]",
      "Testing page loading metrics & schema.org metadata... [PASSED]",
      "Cryptographically signing certificate ledger with SWANAYA corporate key... [COMPLETED]"
    ];

    let current = 0;
    // Set first immediately
    setCertVerificationLog([steps[0]]);
    setCertStepIndex(1);
    current = 1;

    const interval = setInterval(() => {
      if (current < steps.length) {
        setCertVerificationLog(prev => [...prev, steps[current]]);
        setCertStepIndex(current + 1);
        current++;
      } else {
        clearInterval(interval);
        setIsGeneratingCert(false);
        setCertGenerated(true);
      }
    }, 800);
  };

  const handlePrintCertificate = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to open and print the certificate PDF.");
      return;
    }
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>SWANAYA MEDIA ENTERPRISES - Official Certificate of Completion</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
          <style>
            @media print {
              body {
                background: #090a0f !important;
                color: #f1f5f9 !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              .no-print {
                display: none !important;
              }
            }
            body {
              font-family: 'Montserrat', sans-serif;
              background-color: #030406;
              margin: 0;
              padding: 40px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
            }
          </style>
        </head>
        <body>
          <div className="no-print mb-8 text-center bg-zinc-900 border border-zinc-800 p-4 rounded-xl max-w-lg shadow-2xl">
            <h4 className="text-white font-bold text-sm mb-1">🎓 SWANAYA MEDIA ENTERPRISES Credentials Portal</h4>
            <p className="text-[11px] text-zinc-400 mb-3">Your certificate is styled in landscape A4 aspect ratio. Use the button below to open your system's print dialog, then choose <b>"Save as PDF"</b>.</p>
            <div className="flex gap-2 justify-center">
              <button onclick="window.print()" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-6 rounded-lg shadow-lg transition-all">
                Print / Save PDF
              </button>
              <button onclick="window.close()" className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs py-2 px-4 rounded-lg transition-all">
                Close Window
              </button>
            </div>
            <p className="text-[9px] text-zinc-500 mt-2">Note: To retain the background gold/dark theme, ensure <b>"Background graphics"</b> is enabled in your print options.</p>
          </div>
          
          <!-- Landscape Certificate Frame -->
          <div className="relative w-[1050px] h-[700px] text-[#f1f5f9] p-12 rounded-xl flex flex-col justify-between overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.15)]" style="background: radial-gradient(circle at center, #11141e 0%, #07090d 100%); border: 12px solid #d97706;">
            <!-- Inner thin gold border -->
            <div className="absolute inset-4 border border-amber-500/10 pointer-events-none"></div>
            <div className="absolute inset-5 border border-amber-500/20 pointer-events-none"></div>
            
            <!-- Corner Accents -->
            <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-amber-500/50"></div>
            <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-amber-500/50"></div>
            <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-amber-500/50"></div>
            <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-amber-500/50"></div>

            <!-- Background watermark -->
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
              <svg className="w-[500px] h-[500px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
              </svg>
            </div>

            <!-- Certificate Header -->
            <div className="text-center relative z-10 space-y-1">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-xs font-black tracking-[0.4em] text-amber-400">SWANAYA MEDIA ENTERPRISES</span>
              </div>
              <div className="text-[9px] tracking-[0.5em] text-zinc-400 font-bold uppercase">
                INNOVATE • INSPIRE • EXCEL
              </div>
              <h1 className="font-bold tracking-widest text-4xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 mt-6" style="font-family: 'Cinzel', serif;">
                CERTIFICATE OF COMPLETION
              </h1>
              <p className="text-xs italic text-zinc-400 font-light tracking-wide mt-3">
                This elite training credential is proudly awarded to
              </p>
            </div>

            <!-- Recipient Name -->
            <div className="text-center relative z-10 my-2">
              <h2 className="text-5xl font-bold tracking-wide text-white border-b-2 border-amber-500/20 pb-4 inline-block px-12 min-w-[550px]" style="font-family: 'Playfair Display', serif;">
                ${certName}
              </h2>
              <p className="text-[13px] text-zinc-300 max-w-2xl mx-auto mt-6 leading-relaxed font-light">
                for demonstrating master-level media buying expertise, tactical campaign structuring, DNS/Search Console system audits, and successfully meeting all graduation criteria.
              </p>
            </div>

            <!-- Selected Specialization Course -->
            <div className="text-center relative z-10 space-y-2">
              <span className="text-[9px] uppercase tracking-[0.25em] text-zinc-500 font-bold block">Specialization Track &amp; Standings</span>
              <h3 className="text-xl font-bold text-amber-400 tracking-wider font-sans">
                ${certTrack}
              </h3>
              <span className="inline-block bg-amber-500/10 text-amber-400 text-[10px] font-bold px-4 py-1.5 rounded-full border border-amber-500/20 tracking-wider">
                GRADE: ${certGrade}
              </span>
            </div>

            <!-- Footer Details -->
            <div className="grid grid-cols-3 items-end relative z-10 mt-4 px-6">
              
              <!-- Left: Verification Details -->
              <div className="text-left space-y-2">
                <div>
                  <div className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Verification ID</div>
                  <div className="font-mono text-xs text-zinc-300 font-bold tracking-wider">${certId}</div>
                </div>
                <div>
                  <div className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Issue Date</div>
                  <div className="font-mono text-xs text-zinc-300 font-bold">${certDate}</div>
                </div>
              </div>

              <!-- Center: Gold Seal Emblem -->
              <div className="flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-600 p-0.5 shadow-2xl flex items-center justify-center relative">
                  <div className="absolute inset-1 rounded-full border border-black/10 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-amber-200/40 flex flex-col items-center justify-center">
                      <span className="text-[6px] font-bold tracking-tighter text-amber-100 uppercase">SWANAYA</span>
                      <span className="text-[6px] font-bold tracking-tighter text-amber-200 uppercase">OFFICIAL</span>
                      <span className="text-[5px] text-amber-100 font-bold uppercase mt-0.5">★ SEAL ★</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 left-6 w-3 h-8 bg-amber-600 rotate-12 -z-10 rounded-b shadow"></div>
                  <div className="absolute -bottom-4 right-6 w-3 h-8 bg-amber-600 -rotate-12 -z-10 rounded-b shadow"></div>
                </div>
              </div>

              <!-- Right: Authorized Signatures -->
              <div className="flex justify-between gap-4 text-center">
                <div className="flex-1 space-y-1">
                  <div className="h-8 flex items-end justify-center">
                    <span className="font-serif italic text-amber-200 text-lg">Dr. S. Dev</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-2">
                    <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">Dr. S. Dev</p>
                    <p className="text-[8px] text-zinc-500">Chief Executive Officer</p>
                  </div>
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="h-8 flex items-end justify-center">
                    <span className="font-serif italic text-amber-200 text-lg">A. Swanaya</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-2">
                    <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">A. Swanaya</p>
                    <p className="text-[8px] text-zinc-500">Training President</p>
                  </div>
                </div>
              </div>
              
            </div>
            
          </div>
        </body>
      </html>
    `);
    
    printWindow.document.close();
  };

  // Instructor Portal handlers
  const handleInstructorRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instructorName.trim() || !instructorEmail.trim() || !instructorPassword.trim()) {
      return;
    }
    setIsRegistrationJustSuccess(true);
    setInstructorLoginId(instructorUsername.trim() || instructorEmail.trim());
    setInstructorMode("login");
  };

  const handleInstructorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instructorLoginId.trim() || !instructorLoginPassword.trim()) {
      return;
    }
    setIsInstructorLoggedIn(true);
    setInstructorProfileName(instructorName || "Lead Instructor");
    setShowInstructorModal(false);
  };

  const handleInstantLoginAfterRegister = () => {
    const loginId = instructorUsername.trim() || instructorEmail.trim();
    setInstructorLoginId(loginId);
    setInstructorLoginPassword(instructorPassword);
    setIsInstructorLoggedIn(true);
    setInstructorProfileName(instructorName || "Lead Instructor");
    setShowInstructorModal(false);
    setIsRegistrationJustSuccess(false);
  };

  const handleShareApp = () => {
    setIsShared(true);
    setInstructorCredits(prev => prev + 100);
    if (navigator.clipboard) {
      navigator.clipboard.writeText("https://ais-pre-rtztssewuwcmzcyr7pw5er-824280276630.asia-southeast1.run.app");
    }
  };

  // React useEffect to synchronize server profile data to student landing state
  React.useEffect(() => {
    if (userProfile) {
      if (userProfile.username && userProfile.username !== "student") {
        setIsStudentLoggedIn(true);
        setStudentSessionName(userProfile.name || userProfile.username);
        setStudentUsername(userProfile.username);
      }
      if (userProfile.enrolledTracks) {
        setStudentEnrolledTracks(userProfile.enrolledTracks);
      }
    }
  }, [userProfile]);

  // Student Enrollment & Video Guide Handlers
  const handleStudentLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentUsername.trim() || !studentPassword.trim()) return;
    
    try {
      const response = await fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: studentUsername.trim(),
          name: studentUsername.trim() + " (Student)"
        })
      });
      if (response.ok) {
        onRefreshProfile();
      }
    } catch (err) {
      console.error("Failed to sync student login with backend:", err);
    }

    setIsStudentLoggedIn(true);
    setStudentSessionName(studentUsername.trim());
  };

  const handleStudentRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentRegName.trim() || !studentRegUsername.trim() || !studentRegPassword.trim()) return;
    
    try {
      const response = await fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: studentRegUsername.trim(),
          name: studentRegName.trim()
        })
      });
      if (response.ok) {
        onRefreshProfile();
      }
    } catch (err) {
      console.error("Failed to sync student registration with backend:", err);
    }

    setIsStudentLoggedIn(true);
    setStudentSessionName(studentRegUsername.trim());
    setStudentUsername(studentRegUsername.trim());
    setStudentPassword(studentRegPassword.trim());
  };

  const handleEnrollInSelected = async () => {
    if (!selectedEnrollTrack) return;
    let updatedTracks = [...studentEnrolledTracks];
    if (!updatedTracks.includes(selectedEnrollTrack.id)) {
      updatedTracks.push(selectedEnrollTrack.id);
    }
    
    try {
      const response = await fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enrolledTracks: updatedTracks
        })
      });
      if (response.ok) {
        onRefreshProfile();
      }
    } catch (err) {
      console.error("Failed to sync course enrollment with backend:", err);
    }

    setStudentEnrolledTracks(updatedTracks);
  };

  const handleDemoStudentLogin = async () => {
    setStudentUsername("student");
    setStudentPassword("password");
    
    try {
      const response = await fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "student",
          name: "John Doe (Demo Student)"
        })
      });
      if (response.ok) {
        onRefreshProfile();
      }
    } catch (err) {
      console.error("Failed to sync demo student login:", err);
    }

    setIsStudentLoggedIn(true);
    setStudentSessionName("John Doe (Demo Student)");
  };

  const handleTogglePlayVideo = () => {
    setIsPlayingVideo(prev => !prev);
  };

  // Curriculum Management Handlers
  const handleEditTrackClick = (track: any) => {
    setEditingTrack(track);
    setIsAddingTrack(false);
    setTrackTitle(track.title);
    setTrackDescription(track.description);
    setTrackTags(track.tags.join(", "));
    setTrackImage(track.image);
  };

  const handleAddTrackClick = () => {
    setIsAddingTrack(true);
    setEditingTrack(null);
    setTrackTitle("");
    setTrackDescription("");
    setTrackTags("");
    setTrackImage("");
  };

  const handleSaveTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackTitle.trim() || !trackDescription.trim()) return;

    const tagsArray = trackTags.split(",").map(t => t.trim()).filter(Boolean);

    if (isAddingTrack) {
      const newId = trackTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newTrack = {
        id: newId,
        title: trackTitle,
        description: trackDescription,
        tags: tagsArray,
        image: trackImage || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        icon: "laptop"
      };
      setCurriculumList(prev => [...prev, newTrack]);
    } else if (editingTrack) {
      setCurriculumList(prev => prev.map(t => {
        if (t.id === editingTrack.id) {
          return {
            ...t,
            title: trackTitle,
            description: trackDescription,
            tags: tagsArray,
            image: trackImage
          };
        }
        return t;
      }));
    }

    // Reset editing state
    setEditingTrack(null);
    setIsAddingTrack(false);
  };

  const handleDeleteTrack = (id: string) => {
    if (confirm("Are you sure you want to delete this course track from the curriculum?")) {
      setCurriculumList(prev => prev.filter(t => t.id !== id));
    }
  };

  // Dynamically Derive Image based on keywords or random background art
  const handleDeriveImage = () => {
    const images = [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80", // Google marketing / analytics
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80", // dashboard charts
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80", // Tech workspace code
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80", // Abstract global tech node connection
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80", // Social networks/Meta theme
      "https://images.unsplash.com/photo-1533750349088-cd871a92f311?auto=format&fit=crop&w=600&q=80", // digital advertising workspace
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80"  // corporate metrics
    ];

    // Pick one based on keywords in title
    const lowerTitle = trackTitle.toLowerCase();
    let selectedImage = images[2]; // Default abstract tech

    if (lowerTitle.includes("google") || lowerTitle.includes("seo") || lowerTitle.includes("search")) {
      selectedImage = images[0];
    } else if (lowerTitle.includes("meta") || lowerTitle.includes("facebook") || lowerTitle.includes("insta") || lowerTitle.includes("social")) {
      selectedImage = images[4];
    } else if (lowerTitle.includes("chart") || lowerTitle.includes("analytics") || lowerTitle.includes("data") || lowerTitle.includes("metrics")) {
      selectedImage = images[1];
    } else if (lowerTitle.includes("ad") || lowerTitle.includes("buy") || lowerTitle.includes("traffic") || lowerTitle.includes("market")) {
      selectedImage = images[5];
    } else {
      // Pick random
      selectedImage = images[Math.floor(Math.random() * images.length)];
    }

    setTrackImage(selectedImage);
  };

  // ROI Calculations
  const currentConversions = Math.floor(monthlySpend / currentCpa);
  const targetConversions = Math.floor(monthlySpend / targetCpa);
  const increasedConversions = targetConversions - currentConversions;
  const simulatedSaving = (currentCpa - targetCpa) * currentConversions;

  return (
    <div className="selection:bg-violet-400 selection:text-black">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex justify-between items-center h-16 px-6">
        <div className="flex items-center gap-3">
          <img 
            alt="SWANAYA MEDIA ENTERPRISES Logo" 
            className="h-8 w-8 object-contain" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLvLN0WyK87c43OKVC4LepuZuHlRlflKSe_GpYVNCd8bkFspzqJKuW7EMA6PGdFynAhNcLs76lUJSUXsIRYCwX8QU9YyfgLd-6JmqmAZ5faZm99XCOF-k2lpSMSQBnNWfVnVRyOxFkOlAPnRIBeW6oCvs3_WEbYo3he7yQilJMUivbWTSqL4Q6D-OKcUhHUgDvBejJJw29CkCaW-xnJ6UgOyuCQlRXt7vT2djvgyHMyFEvrT286Wt6IlZ6k"
          />
          <span className="text-2xl font-bold tracking-tighter text-white uppercase">Swanaya</span>
        </div>
        
        <div className="hidden md:flex gap-8 items-center text-sm font-medium text-zinc-400">
          <a className="hover:text-violet-400 transition-colors cursor-pointer" href="#courses">Courses</a>
          <a className="hover:text-violet-400 transition-colors cursor-pointer" href="#roi-calculator">ROI Calculator</a>
          <a className="hover:text-violet-400 transition-colors cursor-pointer" href="#register">Cohort</a>
          <a className="hover:text-violet-400 transition-colors cursor-pointer flex items-center gap-1" href="#certificates">
            <Award className="h-4 w-4 text-amber-400" /> Certificates
          </a>
          <button 
            onClick={() => setShowInstructorModal(true)} 
            className="hover:text-violet-400 transition-colors cursor-pointer bg-transparent border-none text-sm font-medium text-zinc-400 flex items-center gap-1"
          >
            <Lock className="h-3.5 w-3.5 text-violet-400" /> Instructor Suite
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onOpenLabs()}
            className="text-violet-400 font-bold text-xs border border-violet-800/80 hover:bg-violet-950/20 px-4 py-2 rounded-lg transition-all active:scale-95 flex items-center gap-1"
          >
            Practice Labs <ArrowRight className="h-3 w-3 animate-pulse" />
          </button>
          <button 
            onClick={() => setShowRegisterModal(true)}
            className="bg-violet-600 text-white font-bold text-xs px-6 py-2 rounded-lg hover:shadow-[0_0_15px_rgba(167,139,250,0.4)] transition-all active:scale-95"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXcf2oGPl21tvxr3MKF1bsl1KofzuAi0DZgnJg0cZCYf5PKKb9xW65xfPnuU6pmD244v21yOOQRn2OkxHjIMB9tmGEeTlli2RbNgUuy_dacOcSgaqX0j3joYqjGycv4003ue_cO2DXbLfkAQhMploPqXfDaI5FihqDxIcj0xbEpEegkr-P_W6QhOVGKUalNRInORnU-cRdGat77PW05mt85nfiEwRKzOGXdyGCrq2opOgO79LJU2m4')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 to-zinc-950"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-6 leading-none">
            Master the Art of <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">Digital Advertising</span>
          </h1>
          <p className="text-lg md:text-2xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Precision-engineered training for the next generation of Google and Meta Ads specialists. Built by <span className="text-white font-semibold">SWANAYA MEDIA ENTERPRISES</span>.
          </p>
          <p className="text-xs uppercase tracking-[0.4em] text-amber-400 font-bold mb-4">
            INNOVATE • INSPIRE • EXCEL
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => onOpenLabs()}
              className="w-full sm:w-auto bg-violet-600 text-white text-md font-bold px-10 py-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:bg-violet-500 hover:shadow-lg active:scale-95 shadow-violet-900/35"
            >
              Start Training Now <ArrowRight className="h-5 w-5" />
            </button>
            <a 
              href="#courses"
              className="w-full sm:w-auto border border-zinc-800 text-white text-md font-bold px-10 py-4 rounded-lg hover:bg-zinc-900 transition-all text-center"
            >
              View Curriculums
            </a>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="courses">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Practice Lab Training Tracks</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Deep dive into our interactive sandbox environments, responsive visual frameworks, DNS zone fields, and secure MFA authentication gates.
          </p>
         {/* If instructor logged in, show banner */}
        {isInstructorLoggedIn && (
          <div className="mb-8 p-4 bg-violet-950/40 border border-violet-800 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Unlock className="h-5 w-5 text-violet-400" />
              <div>
                <p className="text-sm font-bold text-white">Instructor Mode Active</p>
                <p className="text-xs text-zinc-400">Logged in as <span className="text-violet-300 font-semibold">{instructorProfileName || "Lead Instructor"}</span>. Credits: <span className="text-emerald-400 font-bold">{instructorCredits} PTS</span></p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAddTrackClick}
                className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1 transition-all"
              >
                <Plus className="h-4 w-4" /> Add Course Track
              </button>
              <button
                onClick={() => {
                  setIsInstructorLoggedIn(false);
                  setInstructorProfileName("");
                }}
                className="border border-zinc-800 hover:border-red-500 hover:text-red-400 text-zinc-400 font-bold px-3 py-2 rounded-lg text-xs transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        )}

        {/* Edit or Add Track Inline Form */}
        {(editingTrack || isAddingTrack) && (
          <div className="mb-12 bg-zinc-900/60 border border-violet-800 rounded-xl p-6 relative">
            <button 
              onClick={() => { setEditingTrack(null); setIsAddingTrack(false); }}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-4">
              {isAddingTrack ? "Add New Curriculum Course Track" : `Edit Track: ${editingTrack?.title}`}
            </h3>
            <form onSubmit={handleSaveTrackSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 font-semibold mb-1">Course Title</label>
                  <input
                    type="text"
                    required
                    value={trackTitle}
                    onChange={e => setTrackTitle(e.target.value)}
                    placeholder="e.g. TikTok Ads Masterclass"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-violet-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 font-semibold mb-1">Tags (Comma separated)</label>
                  <input
                    type="text"
                    value={trackTags}
                    onChange={e => setTrackTags(e.target.value)}
                    placeholder="e.g. Video creatives, Pixel, Arbitrage"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-violet-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 font-semibold mb-1">Course Description</label>
                <textarea
                  required
                  rows={3}
                  value={trackDescription}
                  onChange={e => setTrackDescription(e.target.value)}
                  placeholder="Describe what the student will learn..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-violet-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 font-semibold mb-1">Course Banner Image URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackImage}
                    onChange={e => setTrackImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleDeriveImage}
                    className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 rounded-lg text-xs flex items-center gap-1.5 whitespace-nowrap transition-all"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Derive Image
                  </button>
                </div>
                <p className="text-[10px] text-zinc-500 mt-1">
                  Click <b>Derive Image</b> to automatically scan your course title and derive an elite high-definition marketing graphic background!
                </p>
              </div>

              {trackImage && (
                <div className="mt-2 h-24 rounded-lg overflow-hidden border border-zinc-800 relative">
                  <img src={trackImage} alt="Derived Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-xs text-zinc-300 font-bold tracking-widest uppercase">Derived Image Banner Live Preview</span>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setEditingTrack(null); setIsAddingTrack(false); }}
                  className="border border-zinc-800 text-zinc-400 hover:text-white px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg text-xs font-bold"
                >
                  {isAddingTrack ? "Add Track to Curriculum" : "Save Track Modifications"}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curriculumList.map((track) => (
            <div 
              key={track.id} 
              className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 relative overflow-hidden group flex flex-col justify-between hover:border-violet-600/50 transition-all shadow-xl"
            >
              {/* Cover background image */}
              <div className="absolute top-0 right-0 w-full h-28 opacity-10 group-hover:opacity-25 transition-all pointer-events-none">
                <img src={track.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950"></div>
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <Laptop className="h-5 w-5 text-violet-400" />
                    <span className="text-[10px] font-bold tracking-widest text-violet-400 uppercase">Core Discipline</span>
                  </div>

                  {/* Instructor Actions */}
                  {isInstructorLoggedIn && (
                    <div className="flex gap-1.5 relative z-20">
                      <button
                        onClick={() => handleEditTrackClick(track)}
                        className="p-1.5 bg-zinc-950 border border-zinc-800 hover:border-violet-500 rounded text-zinc-400 hover:text-white transition-all"
                        title="Edit Course Track"
                      >
                        <Edit className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => handleDeleteTrack(track.id)}
                        className="p-1.5 bg-zinc-950 border border-zinc-800 hover:border-red-500 rounded text-zinc-400 hover:text-red-400 transition-all"
                        title="Delete Course Track"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{track.title}</h3>
                <p className="text-zinc-400 text-xs leading-relaxed min-h-[60px]">{track.description}</p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex flex-wrap gap-1.5 relative z-10">
                {track.tags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-0.5 bg-zinc-950 rounded text-[9px] text-zinc-400 border border-zinc-800">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 relative z-10 border-t border-zinc-900 pt-3">
                <span className="text-[10px] text-zinc-500 font-mono">
                  {studentEnrolledTracks.includes(track.id) ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Enrolled
                    </span>
                  ) : (
                    <span className="text-zinc-500">Not enrolled yet</span>
                  )}
                </span>
                <button
                  onClick={() => {
                    setSelectedEnrollTrack(track);
                    setShowEnrollModal(true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    studentEnrolledTracks.includes(track.id)
                      ? "bg-violet-950/40 text-violet-300 border border-violet-800 hover:bg-violet-900/60"
                      : "bg-violet-600 hover:bg-violet-500 text-white"
                  }`}
                >
                  {studentEnrolledTracks.includes(track.id) ? (
                    <>
                      <Play className="h-3 w-3 fill-current text-violet-400" /> Video Guide
                    </>
                  ) : (
                    "Enroll Now"
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ROI Calculator CTA card inside dynamic tracks */}
        <div className="col-span-12 mt-8 bg-gradient-to-r from-zinc-900/60 to-zinc-900/20 border border-zinc-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6" id="roi-calculator">
          <div className="max-w-xl">
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Interactive Media Budget ROI Calculator</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Before launching live search queries, test the exact mathematics of your CPA conversion funnel. Experience how optimized click bidding structures conserve developer acquisition capital.
            </p>
          </div>
          <button 
            onClick={() => setShowRoiModal(true)}
            className="w-full md:w-auto bg-zinc-950 border border-violet-600 text-violet-400 px-6 py-3 rounded-lg font-bold text-xs hover:bg-violet-950/20 transition-all active:scale-95 whitespace-nowrap shadow-md"
          >
            Launch Core Calculator
          </button>
        </div>
        </div>
      </section>

      {/* Advertising Wisdom Section */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-950/5 to-indigo-950/5 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold tracking-wider uppercase mb-3">
              📈 Advertising Wisdom
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">Words to Market By</h2>
            <p className="text-zinc-400 text-xs max-w-lg mx-auto mt-2 leading-relaxed">
              Timeless tactical insights and strategic truths curated by senior SME media buyers to steer campaign performance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Wisdom Card 1 */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 hover:border-violet-600/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-2xl">🤝</span>
                <p className="text-zinc-100 font-serif italic text-base leading-relaxed">
                  "Your ad is the promise. Your landing page is where you keep it."
                </p>
              </div>
              <p className="text-[11px] text-zinc-500 border-t border-zinc-800/80 pt-3 font-sans leading-relaxed">
                A crucial reality check for driving home the importance of Quality Score, keyword continuity, and high conversions.
              </p>
            </div>

            {/* Wisdom Card 2 */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 hover:border-emerald-600/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-2xl">🌐</span>
                <p className="text-zinc-100 font-serif italic text-base leading-relaxed">
                  "Google only loves you when everyone else loves you first."
                </p>
              </div>
              <p className="text-[11px] text-zinc-500 border-t border-zinc-800/80 pt-3 font-sans leading-relaxed">
                Helps trainees understand user intent, user experience signals, SEO-PPC synergy, and keyword relevance.
              </p>
            </div>

            {/* Wisdom Card 3 */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 hover:border-amber-600/30 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-2xl">💸</span>
                <p className="text-zinc-100 font-serif italic text-base leading-relaxed">
                  "Bidding high without a strategy is just burning money with extra steps."
                </p>
              </div>
              <p className="text-[11px] text-zinc-500 border-t border-zinc-800/80 pt-3 font-sans leading-relaxed">
                Adds a touch of reality, discipline, and media-buying humor to campaign pacing and budgeting models.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cohort Form Section */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="register">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Join the Cohort</h2>
              <p className="text-zinc-400 mb-8 text-lg leading-relaxed">
                Limited spots available for the Q4 intake. Secure your placement in the most rigorous advertising training program online.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-zinc-200 text-sm">
                  <CheckCircle className="h-5 w-5 text-amber-400 shrink-0" />
                  Official certification from <span className="text-amber-400 font-bold">SWANAYA MEDIA ENTERPRISES</span>
                </li>
                <li className="flex items-center gap-3 text-zinc-200 text-sm">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
                  Lifetime access to module updates
                </li>
                <li className="flex items-center gap-3 text-zinc-200 text-sm">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
                  Direct 1:1 Mentorship sessions
                </li>
              </ul>
            </div>
            
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-8 glass-panel shadow-2xl">
              {registrationSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle className="h-16 w-16 text-emerald-400 mx-auto animate-bounce" />
                  <h4 className="text-lg font-bold text-white">Application Received!</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                    Thanks for applying, {fullName}! Our training specialists will reach out to you via <b>{email}</b> within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-lg p-3 text-white text-sm outline-none transition-all" 
                      placeholder="John Doe" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Work Email</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-lg p-3 text-white text-sm outline-none transition-all" 
                      placeholder="john@agency.com" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Preferred Platform</label>
                    <select 
                      value={platform}
                      onChange={e => setPlatform(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-lg p-3 text-white text-sm outline-none transition-all"
                    >
                      <option>Google Ads Specialist</option>
                      <option>Meta Ads Strategist</option>
                      <option>Full Stack Media Buyer</option>
                    </select>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-emerald-600 text-white font-bold py-4 rounded-lg hover:bg-emerald-500 transition-all active:scale-95 shadow-lg shadow-emerald-950/20 text-sm mt-2"
                  >
                    Apply for Enrollment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SWANAYA Certificates Portal */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900 relative" id="certificates">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-900/30 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-wider uppercase mb-3">
              <Award className="h-3.5 w-3.5" /> High-Status Digital Credentials
            </span>
            <h2 className="text-4xl font-bold text-white tracking-tight">SWANAYA Credentials Portal</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
              Verify your skills and issue your customized, print-ready, high-resolution certificate. Complete with security registration hashes and corporate signature stamps.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left form configurer */}
            <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 shadow-xl space-y-4">
              <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase block mb-2 border-b border-zinc-800 pb-2">Configure Certificate</span>
              
              <form onSubmit={handleGenerateCert} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={certName}
                    onChange={e => setCertName(e.target.value)}
                    placeholder="e.g. Alex Carter"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-xs text-white focus:border-amber-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Specialization Track</label>
                  <select
                    value={certTrack}
                    onChange={e => setCertTrack(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-xs text-white focus:border-amber-500 outline-none"
                  >
                    <option value="Google Ads Domination">Google Ads Domination</option>
                    <option value="Meta Ads Ecosystem & Bidding Strategy">Meta Ads Ecosystem &amp; Bidding</option>
                    <option value="Full Stack Media Buyer & Traffic Arbitrage">Full Stack Media Buyer</option>
                    <option value="Executive Media Director certification">Executive Media Director Certification</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Grade / Honors</label>
                    <input
                      type="text"
                      required
                      value={certGrade}
                      onChange={e => setCertGrade(e.target.value)}
                      placeholder="e.g. Distinction"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-xs text-white focus:border-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Issue Date</label>
                    <input
                      type="date"
                      required
                      value={certDate}
                      onChange={e => setCertDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-white focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-400 uppercase mb-1">Security Credential ID</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={certId}
                      className="flex-1 bg-zinc-950 border border-zinc-800 text-zinc-500 rounded-lg p-2.5 text-xs font-mono outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleRegenerateCertId}
                      className="bg-zinc-850 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 font-bold px-3 py-2 rounded-lg text-xs"
                      title="Generate new hash"
                    >
                      New
                    </button>
                  </div>
                </div>

                {isGeneratingCert && (
                  <div className="p-3 bg-zinc-950/80 border border-zinc-800 rounded-lg text-[10px] font-mono text-zinc-400 space-y-1.5">
                    <span className="text-amber-400 block font-bold mb-1 uppercase tracking-wider">SEO-Friendly Verification Audit:</span>
                    {certVerificationLog.map((log, idx) => (
                      <div key={idx} className="flex items-start gap-1">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span className="leading-tight text-zinc-300">{log}</span>
                      </div>
                    ))}
                    {certStepIndex < 4 && (
                      <div className="flex items-center gap-1.5 text-zinc-500 italic mt-1 pl-2">
                        <div className="w-2.5 h-2.5 border-2 border-zinc-700 border-t-amber-400 rounded-full animate-spin"></div>
                        <span>Evaluating index viability...</span>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isGeneratingCert}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 rounded-lg text-xs transition-all active:scale-95 flex items-center justify-center gap-1 shadow-lg shadow-amber-950/20"
                >
                  {isGeneratingCert ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Verifying core indices...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" /> Generate Digital Stamp
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Interactive Certificate Previewer */}
            <div className="lg:col-span-8 flex flex-col items-center">
              {certGenerated ? (
                <div className="w-full space-y-6">
                  {/* Inline visual certificate mockup */}
                  <div className="w-full bg-[#0d0f14] border-4 border-amber-500/40 rounded-xl p-8 relative overflow-hidden shadow-2xl flex flex-col justify-between aspect-[1.5/1]">
                    {/* Frame line decoration */}
                    <div className="absolute inset-2 border border-amber-500/10 pointer-events-none rounded"></div>
                    <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-amber-500/50"></div>
                    <div className="absolute top-4 right-4 w-10 h-10 border-t border-r border-amber-500/50"></div>
                    <div className="absolute bottom-4 left-4 w-10 h-10 border-b border-l border-amber-500/50"></div>
                    <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-amber-500/50"></div>

                    {/* Logo & Slogan Header */}
                    <div className="text-center relative z-10 space-y-0.5 mt-2">
                      <span className="text-[8px] font-black tracking-[0.3em] text-amber-400 block uppercase">SWANAYA MEDIA ENTERPRISES</span>
                      <span className="text-[6px] tracking-[0.4em] text-zinc-500 block uppercase font-bold">INNOVATE • INSPIRE • EXCEL</span>
                      <h3 className="text-lg font-bold text-white tracking-widest mt-3 uppercase font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200">
                        Certificate of Completion
                      </h3>
                      <p className="text-[9px] italic text-zinc-400">This official credential is high-status recognition presented to</p>
                    </div>

                    {/* Recipient */}
                    <div className="text-center my-2 relative z-10">
                      <span className="text-2xl font-bold tracking-wide text-white border-b border-amber-500/20 pb-1 px-8 inline-block" style={{ fontFamily: 'Georgia, serif' }}>
                        {certName || "Alex Carter"}
                      </span>
                      <p className="text-[10px] text-zinc-400 max-w-md mx-auto mt-3 leading-relaxed">
                        for successfully completing the elite curriculum and practical laboratory requirements in Google &amp; Meta advertising bidding networks.
                      </p>
                    </div>

                    {/* Track info */}
                    <div className="text-center relative z-10 space-y-1">
                      <span className="text-[8px] uppercase tracking-[0.2em] text-zinc-500 block">Course Domain &amp; Standing</span>
                      <h4 className="text-xs font-bold text-amber-400 tracking-wider">
                        {certTrack}
                      </h4>
                      <span className="inline-block bg-amber-500/10 text-amber-400 text-[8px] font-bold px-2 py-0.5 rounded border border-amber-500/20">
                        {certGrade}
                      </span>
                    </div>

                    {/* Bottom row */}
                    <div className="grid grid-cols-3 items-end text-[8px] text-zinc-500 relative z-10 mt-2 px-2">
                      <div>
                        <span className="block text-[7px] text-zinc-600 uppercase tracking-widest font-bold">Verification Hash</span>
                        <span className="font-mono text-zinc-300 font-bold">{certId}</span>
                        <span className="block text-[7px] text-zinc-600 uppercase tracking-widest font-bold mt-1">Issue Date</span>
                        <span className="font-mono text-zinc-300">{certDate}</span>
                      </div>
                      <div className="flex justify-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-600 flex items-center justify-center p-0.5 relative">
                          <div className="w-11 h-11 rounded-full border border-black/10 flex flex-col items-center justify-center text-amber-100 text-[3px] font-bold">
                            <span>SME</span>
                            <span>OFFICIAL</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between gap-2 text-center text-[7px]">
                        <div className="flex-1 border-t border-zinc-800 pt-1">
                          <span className="italic text-zinc-400 block font-serif">Dr. S. Dev</span>
                          <span className="text-zinc-600 block">CEO</span>
                        </div>
                        <div className="flex-1 border-t border-zinc-800 pt-1">
                          <span className="italic text-zinc-400 block font-serif">A. Swanaya</span>
                          <span className="text-zinc-600 block">President</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                    <button
                      onClick={handlePrintCertificate}
                      className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 px-8 rounded-lg text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
                    >
                      <Printer className="h-4 w-4" /> Print / Save Certificate PDF
                    </button>
                    <button
                      onClick={() => setCertGenerated(false)}
                      className="w-full sm:w-auto border border-zinc-800 text-zinc-400 hover:text-white font-bold py-3 px-6 rounded-lg text-xs transition-all active:scale-95"
                    >
                      Reconfigure Credentials
                    </button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full min-h-[320px] bg-zinc-900/10 border border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 mb-4 shadow-inner animate-pulse">
                    <Award className="h-8 w-8 text-amber-500/70" />
                  </div>
                  <h4 className="text-zinc-300 font-bold text-sm">Certificate Sandbox Preview</h4>
                  <p className="text-zinc-500 text-xs max-w-xs mx-auto mt-2 leading-relaxed font-mono">
                    Enter your name and details on the left, then click <b>Generate Digital Stamp</b> to verify the credentials live and unlock PDF exporting.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img 
              alt="SWANAYA MEDIA ENTERPRISES Logo" 
              className="h-6 w-6 opacity-60" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLvLN0WyK87c43OKVC4LepuZuHlRlflKSe_GpYVNCd8bkFspzqJKuW7EMA6PGdFynAhNcLs76lUJSUXsIRYCwX8QU9YyfgLd-6JmqmAZ5faZm99XCOF-k2lpSMSQBnNWfVnVRyOxFkOlAPnRIBeW6oCvs3_WEbYo3he7yQilJMUivbWTSqL4Q6D-OKcUhHUgDvBejJJw29CkCaW-xnJ6UgOyuCQlRXt7vT2djvgyHMyFEvrT286Wt6IlZ6k"
            />
            <p className="text-zinc-500 text-sm">
              Built by <span className="text-zinc-300 font-bold">SWANAYA MEDIA ENTERPRISES Web-Allied Technologies</span>.
            </p>
          </div>
          <div className="flex gap-8 text-zinc-500 text-sm font-medium">
            <a className="hover:text-violet-400 transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-violet-400 transition-colors" href="#">Terms of Service</a>
            <button 
              onClick={(e) => { e.preventDefault(); setShowInstructorModal(true); }} 
              className="hover:text-violet-400 transition-colors cursor-pointer bg-transparent border-none text-sm font-medium text-zinc-500"
            >
              Instructor Suite
            </button>
          </div>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center hover:border-violet-600 hover:text-violet-400 transition-all" href="#">
              <Globe className="h-4 w-4" />
            </a>
            <a className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center hover:border-violet-600 hover:text-violet-400 transition-all" href="#">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-[10px] text-zinc-600 uppercase tracking-[0.2em]">
          © 2026 SWANAYA MEDIA ENTERPRISES. All Rights Reserved.
        </div>
      </footer>

      {/* Floating AI Assistant Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => setShowChat(!showChat)}
          className="bg-violet-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-transform relative group"
        >
          <Bot className="h-6 w-6" />
          <span className="absolute right-16 bg-zinc-900 border border-zinc-800 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-medium pointer-events-none">
            Need help training?
          </span>
        </button>
      </div>

      {/* Simple Chat UI Mock */}
      {showChat && (
        <div className="fixed bottom-24 right-8 w-80 h-96 bg-zinc-900 border border-zinc-800 rounded-2xl z-50 flex flex-col shadow-2xl overflow-hidden glass-panel">
          <div className="bg-violet-600 p-4 flex justify-between items-center text-white">
            <span className="font-bold flex items-center gap-2 text-sm">
              <MessageSquare className="h-4 w-4" />
              SWANAYA AI Assistant
            </span>
            <button onClick={() => setShowChat(false)} className="text-white hover:text-zinc-200">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
            {chatMessages.map((msg, i) => (
              <div 
                key={i} 
                className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                  msg.role === "assistant" 
                    ? "bg-zinc-950 text-zinc-300 mr-auto" 
                    : "bg-violet-600 text-white ml-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="p-3 border-t border-zinc-800 bg-zinc-950 flex gap-2">
            <input 
              type="text" 
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              placeholder="Ask about courses, sandboxes..." 
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs text-white outline-none focus:border-violet-500"
            />
            <button type="submit" className="bg-violet-600 hover:bg-violet-500 text-white px-3 rounded-lg text-xs font-bold">
              Send
            </button>
          </form>
        </div>
      )}

      {/* ROI Calculator Modal */}
      {showRoiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowRoiModal(false)}></div>
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-2xl p-6 relative z-10 glass-panel">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-violet-400" />
                Training ROI Calculator
              </h3>
              <button onClick={() => setShowRoiModal(false)} className="text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Monthly Ads Spend</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-zinc-500 text-xs">$</span>
                    <input 
                      type="number" 
                      value={monthlySpend}
                      onChange={e => setMonthlySpend(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-6 pr-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Current CPA (Cost Per Acquisition)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-zinc-500 text-xs">$</span>
                    <input 
                      type="number" 
                      value={currentCpa}
                      onChange={e => setCurrentCpa(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-6 pr-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Target CPA Post-Training</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-zinc-500 text-xs">$</span>
                    <input 
                      type="number" 
                      value={targetCpa}
                      onChange={e => setTargetCpa(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-6 pr-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Estimated Conversion Rate (%)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={convRate}
                    onChange={e => setConvRate(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>

              {/* Calculations Box */}
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-3 mt-4">
                <span className="text-[10px] text-zinc-500 font-bold uppercase block">Simulated Monthly Outcomes</span>
                
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 bg-zinc-900 border border-zinc-800/60 rounded-lg">
                    <span className="text-[10px] text-zinc-500 block">Conversions</span>
                    <span className="text-sm font-mono font-bold text-white">{currentConversions} → {targetConversions}</span>
                  </div>
                  <div className="p-2.5 bg-zinc-900 border border-zinc-800/60 rounded-lg">
                    <span className="text-[10px] text-zinc-500 block">Growth</span>
                    <span className="text-sm font-mono font-bold text-[#34d399]">+{increasedConversions} ({Math.floor((targetConversions-currentConversions)/currentConversions*100) || 0}%)</span>
                  </div>
                  <div className="p-2.5 bg-zinc-900 border border-zinc-800/60 rounded-lg">
                    <span className="text-[10px] text-zinc-500 block">Saved Capital</span>
                    <span className="text-sm font-mono font-bold text-violet-400">${simulatedSaving.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowRoiModal(false)}
              className="w-full mt-5 bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg text-xs transition-all active:scale-95"
            >
              Apply Calculations to Career Plan
            </button>
          </div>
        </div>
      )}

      {/* Cohort Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowRegisterModal(false)}></div>
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl p-8 relative z-10 glass-panel">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Start Your Journey</h3>
              <button onClick={() => setShowRegisterModal(false)} className="text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex border-b border-zinc-800 mb-6">
              <button className="flex-1 pb-2 border-b-2 border-violet-500 text-violet-400 font-bold text-sm">Register</button>
              <button className="flex-1 pb-2 text-zinc-500 hover:text-zinc-300 text-sm">Login</button>
            </div>

            {registrationSuccess ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto" />
                <h4 className="text-md font-bold text-white">Application Logged</h4>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                  Excellent, you have booked a career screening call. A coordinator will email you shortly!
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <input 
                  type="text" 
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Full Name" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-violet-500 outline-none"
                  required 
                />
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Email Address" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-violet-500 outline-none"
                  required 
                />
                <button type="submit" className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg mt-2 text-sm">
                  Create Free Sandbox Account
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Instructor Modal */}
      {showInstructorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowInstructorModal(false)}></div>
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl p-8 relative z-10 glass-panel shadow-2xl">
            <div className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Lock className="h-5 w-5 text-violet-400" />
                  SME Instructor Portal
                </h3>
                <p className="text-[10px] text-zinc-400 font-mono mt-1">SWANAYA MEDIA ENTERPRISES</p>
              </div>
              <button onClick={() => setShowInstructorModal(false)} className="text-zinc-400 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Toggle tabs */}
            <div className="flex border-b border-zinc-800 mb-6">
              <button 
                onClick={() => { setInstructorMode("register"); setIsRegistrationJustSuccess(false); }}
                className={`flex-1 pb-2 font-bold text-xs uppercase tracking-wider transition-all ${instructorMode === "register" ? "border-b-2 border-violet-500 text-violet-400" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                Register
              </button>
              <button 
                onClick={() => setInstructorMode("login")}
                className={`flex-1 pb-2 font-bold text-xs uppercase tracking-wider transition-all ${instructorMode === "login" ? "border-b-2 border-violet-500 text-violet-400" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                Login
              </button>
            </div>

            {/* If successfully registered, show credit sharing widget */}
            {instructorMode === "login" && isRegistrationJustSuccess && (
              <div className="mb-6 p-4 bg-emerald-950/40 border border-emerald-800 rounded-xl space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white font-sans">Registration registered successfully!</h4>
                    <p className="text-[10px] text-zinc-400 mt-0.5 leading-relaxed">
                      Your login ID is set to your email/username. Now enter your password below to log in and start curriculum editing.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-emerald-900/40">
                  <button
                    onClick={handleInstantLoginAfterRegister}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer border-none"
                  >
                    <Unlock className="h-3.5 w-3.5" /> Log In with Registered Account (Instant Access)
                  </button>
                </div>

                {/* Credit share panel */}
                <div className="pt-3 border-t border-emerald-900/60 space-y-2">
                  <p className="text-[10px] font-bold text-amber-300 uppercase tracking-wider flex justify-between">
                    <span>🎁 Earn Credits</span>
                    <span className="text-white bg-amber-600/30 px-1.5 py-0.5 rounded font-mono">{instructorCredits} PTS</span>
                  </p>
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    Share the SWANAYA training portal link with other instructors and marketers to get more curriculum modification credits.
                  </p>
                  <button
                    onClick={handleShareApp}
                    className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 rounded-lg text-[10px] flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Share2 className="h-3.5 w-3.5" /> {isShared ? "Link Copied! (+100 Credits Earned)" : "Copy App Link & Share"}
                  </button>
                </div>
              </div>
            )}

            {instructorMode === "register" ? (
              <form onSubmit={handleInstructorRegister} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Full Instructor Name</label>
                  <input 
                    type="text" 
                    required
                    value={instructorName}
                    onChange={e => setInstructorName(e.target.value)}
                    placeholder="e.g. Professor Sarah Jenkins" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Work Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={instructorEmail}
                    onChange={e => setInstructorEmail(e.target.value)}
                    placeholder="sjenkins@swanaya.edu" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Username (Optional)</label>
                  <input 
                    type="text" 
                    value={instructorUsername}
                    onChange={e => setInstructorUsername(e.target.value)}
                    placeholder="e.g. sjenkins_sme" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Account Password</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required
                      value={instructorPassword}
                      onChange={e => setInstructorPassword(e.target.value)}
                      placeholder="••••••••" 
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 pr-10 text-xs text-white focus:border-violet-500 outline-none"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-zinc-500 hover:text-zinc-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg mt-4 text-xs tracking-wider uppercase transition-all">
                  Register Instructor Account
                </button>
              </form>
            ) : (
              <form onSubmit={handleInstructorLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Username or Email Address</label>
                  <input 
                    type="text" 
                    required
                    value={instructorLoginId}
                    onChange={e => setInstructorLoginId(e.target.value)}
                    placeholder="Enter email or username" 
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Instructor Password</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required
                      value={instructorLoginPassword}
                      onChange={e => setInstructorLoginPassword(e.target.value)}
                      placeholder="••••••••" 
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 pr-10 text-xs text-white focus:border-violet-500 outline-none"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-zinc-500 hover:text-zinc-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg mt-4 text-xs tracking-wider uppercase transition-all">
                  Sign In to Instructor Suite
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Student Enrollment & Video Guide Modal */}
      {showEnrollModal && selectedEnrollTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setShowEnrollModal(false)}></div>
          <div className="bg-zinc-950 border border-zinc-800 w-full max-w-4xl rounded-2xl relative z-10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-violet-600/10 rounded-lg text-violet-400">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-md font-bold text-white flex items-center gap-2">
                    {selectedEnrollTrack.title}
                  </h3>
                  <p className="text-[10px] text-zinc-400 font-sans tracking-wide">
                    SWANAYA MEDIA ENTERPRISES • ACADEMIC SUITE
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowEnrollModal(false)} 
                className="p-1 text-zinc-400 hover:text-white transition-colors hover:bg-zinc-800 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area - Scrollable */}
            <div className="overflow-y-auto p-6 md:p-8 flex-1">
              {!isStudentLoggedIn ? (
                /* Auth State: Student Login / Register Form */
                <div className="max-w-md mx-auto space-y-6 py-4">
                  <div className="text-center space-y-2">
                    <Lock className="h-10 w-10 text-violet-400 mx-auto" />
                    <h4 className="text-lg font-bold text-white tracking-tight">Student Authentication Required</h4>
                    <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                      Log in to your student portal to instantly enroll in this course track and access the video guides.
                    </p>
                  </div>

                  {/* Tab switches */}
                  <div className="flex border-b border-zinc-800">
                    <button
                      onClick={() => setStudentLoginTab("login")}
                      className={`flex-1 pb-2 font-bold text-xs uppercase tracking-wider transition-all ${
                        studentLoginTab === "login" ? "border-b-2 border-violet-500 text-violet-400" : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      Login
                    </button>
                    <button
                      onClick={() => setStudentLoginTab("register")}
                      className={`flex-1 pb-2 font-bold text-xs uppercase tracking-wider transition-all ${
                        studentLoginTab === "register" ? "border-b-2 border-violet-500 text-violet-400" : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      Register Account
                    </button>
                  </div>

                  {studentLoginTab === "login" ? (
                    <form onSubmit={handleStudentLoginSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Username / Student ID</label>
                        <input
                          type="text"
                          required
                          value={studentUsername}
                          onChange={e => setStudentUsername(e.target.value)}
                          placeholder="Enter your student username"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Portal Password</label>
                        <input
                          type="password"
                          required
                          value={studentPassword}
                          onChange={e => setStudentPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg text-xs tracking-wider uppercase transition-all"
                      >
                        Sign In to Student Portal
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleStudentRegisterSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={studentRegName}
                          onChange={e => setStudentRegName(e.target.value)}
                          placeholder="e.g. Alex Johnson"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Desired Username</label>
                        <input
                          type="text"
                          required
                          value={studentRegUsername}
                          onChange={e => setStudentRegUsername(e.target.value)}
                          placeholder="e.g. alexj_sme"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Secure Password</label>
                        <input
                          type="password"
                          required
                          value={studentRegPassword}
                          onChange={e => setStudentRegPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg text-xs tracking-wider uppercase transition-all"
                      >
                        Create Student Account & Sign In
                      </button>
                    </form>
                  )}

                  {/* Fast demo login */}
                  <div className="pt-4 border-t border-zinc-900 text-center">
                    <p className="text-[10px] text-zinc-500 mb-2 font-mono">DEBUG FOR TESTERS</p>
                    <button
                      type="button"
                      onClick={handleDemoStudentLogin}
                      className="text-xs text-violet-400 hover:text-violet-300 font-bold underline cursor-pointer"
                    >
                      Bypass & Instant login with demo student credentials
                    </button>
                  </div>
                </div>
              ) : !studentEnrolledTracks.includes(selectedEnrollTrack.id) ? (
                /* State 2: Logged in, but NOT enrolled in this specific course */
                <div className="max-w-lg mx-auto space-y-6 py-6 text-center">
                  <div className="w-16 h-16 bg-violet-600/10 rounded-full flex items-center justify-center mx-auto text-violet-400 border border-violet-800/30">
                    <BookOpen className="h-8 w-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white">Enroll in {selectedEnrollTrack.title}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">
                      Hello, <span className="text-violet-400 font-bold font-mono">{studentSessionName}</span>! You have successfully signed in. Take full control of this curriculum module to start watching premium video tutorials.
                    </p>
                  </div>

                  <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 space-y-3 text-left">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                      Unlimited lifetime access to all learning materials
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                      Premium split-duration video modules (Modules 2 to 6)
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                      Syllabus directed by premium consultant Aadithyan M Menon
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleEnrollInSelected}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/40"
                    >
                      Confirm Enrollment & Unlock Video Guides
                    </button>
                    <p className="text-[10px] text-zinc-500 mt-2 font-mono">100% Free for SWANAYA training partners</p>
                  </div>
                </div>
              ) : (
                /* State 3: Logged in AND enrolled! Show the course player and split modules */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Premium Simulated Video Player */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-zinc-800 group shadow-2xl">
                      
                      {/* Video Player Background Poster Image */}
                      <img 
                        src={selectedEnrollTrack.image} 
                        alt="Video Player Poster" 
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isPlayingVideo ? 'opacity-25' : 'opacity-60'}`}
                      />
                      
                      {/* Ambient Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20"></div>

                      {/* If video IS playing, show live play indicator overlay */}
                      {isPlayingVideo && (
                        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-red-600/90 text-white px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest font-mono animate-pulse shadow-md">
                          <span className="h-1.5 w-1.5 bg-white rounded-full"></span>
                          Streaming Module {activeVideoModule} Guide
                        </div>
                      )}

                      {/* Director watermark at top right */}
                      <div className="absolute top-4 right-4 z-10 bg-zinc-950/80 backdrop-blur-sm text-zinc-300 border border-zinc-800/80 px-2.5 py-1 rounded text-[9px] font-mono">
                        Director: Aadithyan M Menon
                      </div>

                      {/* Video Central Play/Pause button */}
                      <div className="absolute inset-0 flex items-center justify-center z-20">
                        <button
                          onClick={handleTogglePlayVideo}
                          className="w-16 h-16 rounded-full bg-violet-600 hover:bg-violet-500 text-white flex items-center justify-center shadow-2xl transition-all hover:scale-105 active:scale-95 group/btn"
                        >
                          {isPlayingVideo ? (
                            <span className="text-sm font-bold tracking-widest uppercase">PAUSE</span>
                          ) : (
                            <Play className="h-8 w-8 fill-current ml-1 text-white group-hover/btn:text-zinc-100" />
                          )}
                        </button>
                      </div>

                      {/* Lower Overlay Status Text */}
                      <div className="absolute bottom-12 left-4 right-4 z-10">
                        <h5 className="text-white text-xs font-bold font-sans tracking-wide">
                          {activeVideoModule === 2 && "Module 2: Campaign Setup & Split Budget Allocations"}
                          {activeVideoModule === 3 && "Module 3: High-Intent Keyword Matrix & Semantic Splits"}
                          {activeVideoModule === 4 && "Module 4: Advanced GTM Triggers & CAPI Attribution Splits"}
                          {activeVideoModule === 5 && "Module 5: Creative Copy Variation A/B Performance Splits"}
                          {activeVideoModule === 6 && "Module 6: Lifetime Value (LTV) Forecasting & Budget Scaling"}
                        </h5>
                        <p className="text-[10px] text-zinc-400 mt-1 font-mono">
                          SWANAYA Cinema Production Group • Post-Production Directed by Aadithyan M Menon
                        </p>
                      </div>

                      {/* Video Player Control Bar */}
                      <div className="absolute bottom-0 left-0 right-0 bg-zinc-950/95 border-t border-zinc-900 p-3 flex items-center justify-between gap-4 z-20 font-mono text-[10px]">
                        <button 
                          onClick={handleTogglePlayVideo}
                          className="text-violet-400 hover:text-violet-300 font-bold font-sans shrink-0"
                        >
                          {isPlayingVideo ? "|| PAUSE" : "▶ PLAY"}
                        </button>
                        
                        {/* Seekbar */}
                        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full relative overflow-hidden cursor-pointer">
                          <div 
                            className="absolute top-0 left-0 h-full bg-violet-500 rounded-full transition-all duration-300"
                            style={{ width: isPlayingVideo ? `${videoProgress + 25}%` : `${videoProgress}%` }}
                          ></div>
                        </div>

                        {/* Timing indicator */}
                        <div className="text-zinc-400 shrink-0 select-none">
                          {isPlayingVideo ? "24:12" : "04:55"} / {
                            activeVideoModule === 2 ? "45:00" :
                            activeVideoModule === 3 ? "55:00" :
                            activeVideoModule === 4 ? "50:00" :
                            activeVideoModule === 5 ? "40:00" : "60:00"
                          }
                        </div>
                      </div>
                    </div>

                    {/* Meta-details card below the player */}
                    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] font-bold text-amber-400 tracking-wider bg-amber-950/50 border border-amber-900/60 px-2 py-0.5 rounded font-mono uppercase">
                            DIRECTOR CREDITS
                          </span>
                          <h4 className="text-sm font-bold text-white mt-1.5 font-sans">Aadithyan M Menon</h4>
                          <p className="text-[10px] text-zinc-400">Lead Curriculum Architect & Director of Cinematography</p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-zinc-400 block font-mono">TOTAL DURATION</span>
                          <span className="text-xs text-white font-bold font-mono">4 Hours 10 Mins</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed pt-2 border-t border-zinc-800/60 font-sans">
                        This specialized curriculum contains 5 distinct video guides spanning <b>Module 2 through Module 6</b>. Built with high-fidelity production, it focuses on target-driven click budgets, CPA calculations, and social advertising loops designed for senior media buyers.
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Split 2-6 Modules Selection List */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-zinc-400 tracking-widest uppercase font-mono">
                        Syllabus Splits (2-6)
                      </h4>
                      <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full font-mono border border-emerald-800">
                        5 Modules
                      </span>
                    </div>

                    <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                      {[
                        {
                          num: 2,
                          title: "Campaign Setup & Split Budget Allocations",
                          duration: "45 Minutes",
                          desc: "Setting up custom bids, defining daily caps, and isolating performance-based splits."
                        },
                        {
                          num: 3,
                          title: "High-Intent Keyword Matrix & Semantic Splits",
                          duration: "55 Minutes",
                          desc: "How to group phrase matching variations to achieve high density click patterns."
                        },
                        {
                          num: 4,
                          title: "Advanced GTM Triggers & CAPI Attribution Splits",
                          duration: "50 Minutes",
                          desc: "Mapping custom events on standard domains to feedback real-time metrics safely."
                        },
                        {
                          num: 5,
                          title: "Creative Copy Variation A/B Performance Splits",
                          duration: "40 Minutes",
                          desc: "Formulating copy hooks to increase overall average CTR from 1.5% to over 4%."
                        },
                        {
                          num: 6,
                          title: "Lifetime Value (LTV) Forecasting & Budget Scaling",
                          duration: "60 Minutes",
                          desc: "How to shift budgets from slow targets to dynamic scalable engines under director guidance."
                        }
                      ].map((mod) => (
                        <button
                          key={mod.num}
                          onClick={() => {
                            setActiveVideoModule(mod.num);
                            setIsPlayingVideo(true);
                            setVideoProgress(10 * mod.num);
                          }}
                          className={`w-full text-left p-4.5 rounded-xl border transition-all duration-200 cursor-pointer block ${
                            activeVideoModule === mod.num
                              ? "bg-violet-950/30 border-violet-700/60 shadow-lg shadow-violet-950/20"
                              : "bg-zinc-900/40 border-zinc-800/70 hover:border-zinc-700 hover:bg-zinc-900/70"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1.5">
                            <span className={`text-[10px] font-bold tracking-wider font-mono uppercase ${
                              activeVideoModule === mod.num ? "text-violet-400" : "text-zinc-500"
                            }`}>
                              Module {mod.num} (SPLIT)
                            </span>
                            <span className="text-[10px] text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded font-mono border border-zinc-850">
                              ⏱ {mod.duration}
                            </span>
                          </div>
                          
                          <h5 className={`text-xs font-bold leading-snug font-sans ${
                            activeVideoModule === mod.num ? "text-white" : "text-zinc-300"
                          }`}>
                            {mod.title}
                          </h5>
                          
                          <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed font-sans">
                            {mod.desc}
                          </p>

                          {activeVideoModule === mod.num && (
                            <div className="mt-3 flex items-center gap-1.5 text-[9px] text-emerald-400 font-bold font-mono">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                              NOW PLAYING VIDEO GUIDE
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 bg-zinc-900/30 border border-zinc-800/50 rounded-xl text-center space-y-1">
                      <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono">Student ID Session</p>
                      <p className="text-[10px] text-zinc-300 font-bold font-sans">Logged in as {studentSessionName}</p>
                      <button
                        onClick={() => {
                          setIsStudentLoggedIn(false);
                          setStudentSessionName("");
                          setStudentEnrolledTracks(["google-ads"]); // reset to defaults
                        }}
                        className="text-[9px] text-red-400 hover:text-red-300 underline font-mono cursor-pointer"
                      >
                        Sign Out Student Account
                      </button>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Footer Status info */}
            <div className="bg-zinc-900 border-t border-zinc-800 px-6 py-3.5 flex justify-between items-center shrink-0 font-mono text-[9px] text-zinc-500">
              <span>SECURITY: AUTH_TOKEN_VALIDATED</span>
              <span>CURRICULUM DIRECTOR: AADITHYAN M MENON</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
