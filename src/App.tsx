import { useState, useEffect } from "react";
import { Site, UserProfile } from "./types";
import AdsTrainerLanding from "./components/AdsTrainerLanding";
import WebsiteBuilder from "./components/WebsiteBuilder";
import SearchConsole from "./components/SearchConsole";
import DomainRegistry from "./components/DomainRegistry";
import AdsSimulatorLab from "./components/AdsSimulatorLab";
import VirtualBankingSystem from "./components/VirtualBankingSystem";
import AdsPracticeConsole from "./components/AdsPracticeConsole";
import VideoTutorials from "./components/VideoTutorials";
import CoursesConsole from "./components/CoursesConsole";
import { Sparkles, LineChart, Globe, ArrowLeft, Layers, Play, Settings, DollarSign, CheckCircle2, Landmark, Terminal, Youtube, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [showLabs, setShowLabs] = useState(false);
  const [activeLabsTab, setActiveLabsTab] = useState<"builder" | "console" | "domain" | "ads" | "bank" | "ads_console" | "tutorials" | "courses">("builder");
  const [sites, setSites] = useState<Site[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [navigatedSiteId, setNavigatedSiteId] = useState<string | null>(null);

  // Fetch sites from server-side database
  const fetchSites = async () => {
    try {
      const response = await fetch("/api/sites");
      if (response.ok) {
        const data = await response.json();
        setSites(data.sites);
      }
    } catch (err) {
      console.error("Failed to fetch sites:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch user profile from backend
  const fetchUserProfile = async () => {
    try {
      const response = await fetch("/api/user/profile");
      if (response.ok) {
        const data = await response.json();
        setUserProfile(data);
      }
    } catch (err) {
      console.error("Failed to fetch user profile:", err);
    }
  };

  useEffect(() => {
    fetchSites();
    fetchUserProfile();
  }, []);

  const handleSiteCreated = (newSite: Site) => {
    // Append the new site to state
    setSites(prev => [...prev.filter(s => s.id !== newSite.id), newSite]);
  };

  const handleDomainRegistered = async (siteId: string, domain: string) => {
    // Optimistic state update or full refetch
    setSites(prev => prev.map(site => {
      if (site.id === siteId) {
        return {
          ...site,
          domain,
          status: "active",
          dnsRecords: [
            { type: "A", name: "@", value: "76.76.21.21", ttl: 3600 },
            { type: "CNAME", name: "www", value: domain, ttl: 3600 },
            { type: "MX", name: "@", value: `mail.${domain}`, ttl: 14400 }
          ],
          stats: [
            { date: "2026-06-28", impressions: 85, clicks: 2, position: 15.4, ctr: 2.3 },
            { date: "2026-06-29", impressions: 110, clicks: 4, position: 14.1, ctr: 3.6 },
            { date: "2026-06-30", impressions: 140, clicks: 9, position: 12.8, ctr: 6.4 },
            { date: "2026-07-01", impressions: 175, clicks: 12, position: 11.2, ctr: 6.8 },
            { date: "2026-07-02", impressions: 210, clicks: 18, position: 9.8, ctr: 8.5 },
            { date: "2026-07-03", impressions: 260, clicks: 25, position: 8.4, ctr: 9.6 },
            { date: "2026-07-04", impressions: 310, clicks: 35, position: 7.2, ctr: 11.2 }
          ]
        };
      }
      return site;
    }));

    // Trigger navigation slide to Search Console after a tiny transition
    setTimeout(() => {
      setActiveLabsTab("console");
    }, 1000);
  };

  const handleToggleIndexing = async (siteId: string, indexing: boolean) => {
    try {
      const response = await fetch(`/api/sites/${siteId}/indexing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ indexing })
      });

      if (response.ok) {
        const data = await response.json();
        // Update state
        setSites(prev => prev.map(site => site.id === siteId ? { ...site, indexing } : site));
      }
    } catch (err) {
      console.error("Failed to toggle indexing:", err);
    }
  };

  const handleUpdateDns = async (siteId: string, dnsRecords: any[]) => {
    try {
      const response = await fetch(`/api/sites/${siteId}/dns`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dnsRecords })
      });

      if (response.ok) {
        setSites(prev => prev.map(site => site.id === siteId ? { ...site, dnsRecords } : site));
      }
    } catch (err) {
      console.error("Failed to update DNS records:", err);
    }
  };

  const handleNavigateToDomainRegistry = (siteId: string) => {
    setNavigatedSiteId(siteId);
    setActiveLabsTab("domain");
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans antialiased overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!showLabs ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AdsTrainerLanding 
              userProfile={userProfile} 
              onRefreshProfile={fetchUserProfile} 
              onOpenLabs={() => setShowLabs(true)} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="labs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="pt-24 pb-16 px-6 max-w-7xl mx-auto space-y-8"
          >
            {/* Labs Banner Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
              <div className="relative z-10">
                <span className="px-2.5 py-0.5 bg-violet-950/80 border border-violet-800 text-violet-300 rounded-full text-[10px] font-mono uppercase tracking-wider block w-fit mb-2">
                  Swanaya Sandbox Core
                </span>
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                  <Layers className="h-5 w-5 text-violet-400" /> Practice Portal Labs
                </h1>
                <p className="text-zinc-400 text-xs mt-1">
                  You are inside the student sandbox environment. Build sites, manage DNS records, and audit crawlers live.
                </p>
              </div>

              {/* Dynamic Student Telemetry Widget */}
              {userProfile && (
                <div className="relative z-10 flex flex-wrap items-center gap-4 bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3 px-4 text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <DollarSign className="h-4 w-4" />
                    <span>Wallet: ${userProfile.walletBalance.toLocaleString()}</span>
                  </div>
                  <div className="hidden md:block h-4 w-px bg-zinc-800" />
                  <div className="flex items-center gap-2 text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 text-violet-400" />
                    <span>
                      Quizzes: {Object.values(userProfile.quizCompleted || {}).filter(Boolean).length}/5
                    </span>
                    <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden shrink-0">
                      <div 
                        className="h-full bg-violet-500 rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min(100, (Object.values(userProfile.quizCompleted || {}).filter(Boolean).length / 5) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setShowLabs(false)}
                className="relative z-10 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" /> Exit Labs Workspace
              </button>
            </div>

            {/* Sliding Tab Selector (Sliding bar listed with each sandbox tool) */}
            <div className="relative bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-2 shadow-xl grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5 max-w-6xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 to-indigo-600/5 rounded-2xl pointer-events-none"></div>
              
              <button
                onClick={() => setActiveLabsTab("builder")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "builder" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "builder" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Sparkles className="h-3.5 w-3.5" />
                <span>Website Builder</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("console")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "console" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "console" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <LineChart className="h-3.5 w-3.5" />
                <span>Search Console</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("domain")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "domain" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "domain" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Globe className="h-3.5 w-3.5" />
                <span>Domain Registry</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("ads")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "ads" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "ads" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Settings className="h-3.5 w-3.5" />
                <span>Ads Simulator</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("bank")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "bank" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "bank" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Landmark className="h-3.5 w-3.5" />
                <span>Virtual Banking</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("ads_console")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "ads_console" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "ads_console" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Terminal className="h-3.5 w-3.5" />
                <span>Ads Console</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("tutorials")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "tutorials" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "tutorials" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Youtube className="h-3.5 w-3.5 text-rose-500" />
                <span>Video Tutorials</span>
              </button>

              <button
                onClick={() => setActiveLabsTab("courses")}
                className={`relative py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 overflow-hidden ${activeLabsTab === "courses" ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {activeLabsTab === "courses" && (
                  <motion.div
                    layoutId="sliding-pill"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
                <span>Admin & Courses</span>
              </button>
            </div>

            {/* Render Active Lab Panel */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl min-h-[500px]">
              {isLoading ? (
                <div className="min-h-[400px] flex flex-col justify-center items-center text-center space-y-4">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-4 border-violet-900/30"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-t-violet-400 animate-spin"></div>
                  </div>
                  <p className="text-xs font-mono text-zinc-500">Retrieving sandbox configurations...</p>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {activeLabsTab === "builder" && (
                    <motion.div
                      key="builder-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <WebsiteBuilder 
                        sites={sites}
                        onSiteCreated={handleSiteCreated}
                        onNavigateToDomain={handleNavigateToDomainRegistry}
                      />
                    </motion.div>
                  )}

                  {activeLabsTab === "console" && (
                    <motion.div
                      key="console-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <SearchConsole 
                        sites={sites}
                        onToggleIndexing={handleToggleIndexing}
                      />
                    </motion.div>
                  )}

                  {activeLabsTab === "domain" && (
                    <motion.div
                      key="domain-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <DomainRegistry 
                        sites={sites}
                        initialSelectedSiteId={navigatedSiteId}
                        onDomainRegistered={handleDomainRegistered}
                        onUpdateDns={handleUpdateDns}
                      />
                    </motion.div>
                  )}

                  {activeLabsTab === "ads" && (
                    <motion.div
                      key="ads-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <AdsSimulatorLab 
                        userProfile={userProfile} 
                        onRefreshProfile={fetchUserProfile} 
                        onClose={() => setShowLabs(false)} 
                      />
                    </motion.div>
                  )}

                  {activeLabsTab === "bank" && (
                    <motion.div
                      key="bank-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <VirtualBankingSystem 
                        userProfile={userProfile} 
                        onRefreshProfile={fetchUserProfile} 
                      />
                    </motion.div>
                  )}

                  {activeLabsTab === "ads_console" && (
                    <motion.div
                      key="ads-console-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <AdsPracticeConsole 
                        userProfile={userProfile} 
                        onRefreshProfile={fetchUserProfile} 
                      />
                    </motion.div>
                  )}

                  {activeLabsTab === "tutorials" && (
                    <motion.div
                      key="tutorials-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <VideoTutorials userProfile={userProfile} />
                    </motion.div>
                  )}

                  {activeLabsTab === "courses" && (
                    <motion.div
                      key="courses-view"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <CoursesConsole userProfile={userProfile} onRefreshProfile={fetchUserProfile} />
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
