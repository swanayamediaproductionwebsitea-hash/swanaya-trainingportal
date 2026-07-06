import React, { useState } from "react";
import { 
  Play, BookOpen, Clock, Tag, Search, Filter, X, ArrowUpRight, 
  Sparkles, CheckCircle2, ChevronRight, HelpCircle, FileText, Youtube
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile } from "../types";

interface TutorialVideo {
  id: string;
  title: string;
  desc: string;
  youtubeId: string;
  category: "Google Ads" | "Meta Ads" | "SEO & Dev" | "Domain Strategies";
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  studyGuide: {
    overview: string;
    keyTakeaways: string[];
    technicalSetup: string[];
    deepDive: string;
  };
}

const VIDEO_QUIZ_MAPPING: Record<string, string> = {
  "tut-1": "g1", // Mastering Search Keyword Match Types
  "tut-2": "g2", // Demystifying Google Ad Rank & Quality Score
  "tut-3": "m1", // Choosing the Best Meta Ads Objective
  "tut-4": "m2", // Advantage+ Campaign Budget Optimization
};

const TUTORIAL_VIDEOS: TutorialVideo[] = [
  {
    id: "tut-1",
    title: "Mastering Search Keyword Match Types",
    desc: "Understand how Google Search matches user queries with broad, phrase, and exact keywords to control campaign ad-spend.",
    youtubeId: "qLIsT4N9r_A",
    category: "Google Ads",
    duration: "11 mins",
    difficulty: "Beginner",
    studyGuide: {
      overview: "Keyword match types dictate how closely the search query must align with your designated keywords before Google triggers your ad. Selecting the correct combination is key to balancing reach and conversion efficiency.",
      keyTakeaways: [
        "Broad Match uses semantic AI models to connect queries to loose keyword associations.",
        "Phrase Match keeps target word groups together with quotes, allowing leading and trailing terms.",
        "Exact Match protects narrow-intent targets using bracket syntax."
      ],
      technicalSetup: [
        "Set broad keywords without syntax (e.g., agency consulting).",
        "Add quotes for phrase matching (e.g., \"agency consulting\").",
        "Encapsulate with square brackets for exact matching (e.g., [agency consulting])."
      ],
      deepDive: "To prevent broad match from burning high-intensity startup capital, maintain a comprehensive negative keyword dictionary (using the -keyword notation). Regularly audit your search terms reports inside the Google Search Console simulator to spot irrelevant query matches."
    }
  },
  {
    id: "tut-2",
    title: "Demystifying Google Ad Rank & Quality Score",
    desc: "Analyze the mathematical formula Google uses to decide ad placements and learn how Quality Score discounts your CPC.",
    youtubeId: "J3fVp6G60E0",
    category: "Google Ads",
    duration: "14 mins",
    difficulty: "Intermediate",
    studyGuide: {
      overview: "Your Google Ads placement is governed by Ad Rank, a metric refreshed during every search auction. Ad Rank is not a simple bidding metric; it combines capital with creative relevance.",
      keyTakeaways: [
        "Ad Rank is computed as: Max CPC Bid × Quality Score + Ad Extensions factor.",
        "Quality Score scores 1 to 10 across: Expected CTR, Ad Relevance, and Landing Page Experience.",
        "A 10/10 Quality Score yields an automatic 50% discount on standard bid rates."
      ],
      technicalSetup: [
        "Align main headlines with high-volume search queries.",
        "Ensure your target landing pages match ad copy keywords.",
        "Speed up mobile landing pages to maximize 'Landing Page Experience' scores."
      ],
      deepDive: "Because Google runs on a second-price auction system, you only pay the minimum required to beat the competitor immediately below you. Optimizing landing page speed and mobile responsiveness directly boosts your quality rating, allowing you to consistently outrank multi-million dollar budgets at a fraction of the cost."
    }
  },
  {
    id: "tut-3",
    title: "Choosing the Best Meta Ads Objective",
    desc: "Discover Meta's machine learning funnel and how choosing Sales vs. Leads vs. Traffic shapes conversion paths.",
    youtubeId: "aP8mO7fXpOk",
    category: "Meta Ads",
    duration: "9 mins",
    difficulty: "Beginner",
    studyGuide: {
      overview: "Choosing your Meta campaign objective instructs Meta's algorithm on which user profiles to prioritize. Setting the wrong target is one of the most common causes of negative ROI.",
      keyTakeaways: [
        "Traffic objective delivers clickers, not necessarily buyers or converters.",
        "Leads objective optimizes for user data capture using dynamic Instant Forms.",
        "Sales objective leverages deep pixel integration to pursue high-converting purchasing profiles."
      ],
      technicalSetup: [
        "For lead acquisition, configure a Meta Instant Form with customized verification questions.",
        "For e-commerce, choose 'Sales' and assign the 'Purchase' standard event parameter.",
        "Verify your pixel is firing successfully using our Meta Telemetry Stream."
      ],
      deepDive: "If you prioritize 'Traffic' in hopes that customers will purchase organically, the algorithm will deliver cheap clicks from historical link-clickers. If you want sales, choose Sales—Meta will immediately search for high-intent shoppers within your target custom audiences."
    }
  },
  {
    id: "tut-4",
    title: "Advantage+ Campaign Budget Optimization",
    desc: "Harness Meta's artificial intelligence layer to distribute spending across top-performing ad creatives dynamically.",
    youtubeId: "T_8R-GgYgNo",
    category: "Meta Ads",
    duration: "12 mins",
    difficulty: "Intermediate",
    studyGuide: {
      overview: "Advantage+ Campaign Budget Optimization (CBO) shifts management controls from ad-sets to the master campaign layer, letting Meta's core AI handle real-time balance distributions.",
      keyTakeaways: [
        "CBO eliminates the need to manually move budget between different audience sets.",
        "Meta's AI automatically shifts capital to ad-sets delivering the lowest Cost Per Acquisition (CPA).",
        "It prevents budget fatigue by maintaining overall stable delivery rates."
      ],
      technicalSetup: [
        "Toggle 'Advantage+ Campaign Budget' to ON during campaign set-up.",
        "Provide 3-5 distinct creative angles inside each ad group.",
        "Ensure the learning phase stays un-interrupted by avoiding frequent bid changes."
      ],
      deepDive: "When implementing CBO, avoid the temptation to pause poorly delivering ad sets immediately. Meta's algorithm shifts budget away from weak performers automatically. Let the campaign gather at least 50 conversion events so its machine-learning weights can fully optimize."
    }
  },
  {
    id: "tut-5",
    title: "Organic CTR & Search Position Strategy",
    desc: "Unlock the relationship between Google Search Console CTR tables, average SERP rankings, and landing page layouts.",
    youtubeId: "rM83eH1z4x0",
    category: "SEO & Dev",
    duration: "16 mins",
    difficulty: "Advanced",
    studyGuide: {
      overview: "Optimizing organic search traffic requires understanding Click-Through Rate (CTR) curves on the Search Engine Results Pages (SERPs). Ranking #1 isn't the final milestone; you must convince users to click.",
      keyTakeaways: [
        "The first organic spot absorbs over 30% of total search click volume.",
        "Rankings are highly fluid and fluctuate based on personalized query locations.",
        "Schema markup and engaging Meta Titles directly influence searcher attention."
      ],
      technicalSetup: [
        "Implement JSON-LD Schema markup on key product pages.",
        "Craft custom meta titles containing secondary high-intent keywords.",
        "Monitor search query statistics using our Interactive Search Console heatmap."
      ],
      deepDive: "To diagnose weak performance, search for keywords with high impressions but low click ratios. This indicates that while your page ranks high, your meta titles or description snippets fail to captivate searcher attention. Re-evaluate your messaging or add structured review stars to win the search click."
    }
  },
  {
    id: "tut-6",
    title: "Domain Selection & TLD Authority Mechanics",
    desc: "Evaluate TLD trust metrics, custom prefix layouts, and DNS settings to protect and build brand domain authority.",
    youtubeId: "zC3u_qM4zQY",
    category: "Domain Strategies",
    duration: "10 mins",
    difficulty: "Advanced",
    studyGuide: {
      overview: "Domain configurations establish your digital authority footprint. Custom TLD prefixes, security protocols, and fast hosting response direct search crawler crawlabiliity.",
      keyTakeaways: [
        "Standard TLDs (.com, .org) maintain premium baseline authority trust.",
        "Custom prefixes (.agency, .academy) provide highly branded keyword paths.",
        "DNS TTL values control how quickly domain records propagate globally."
      ],
      technicalSetup: [
        "Register descriptive prefixes using our Domain Registry system.",
        "Verify MX and TXT records to authenticate your brand email deliverability.",
        "Setup HTTPS protocols immediately to satisfy Google crawling rules."
      ],
      deepDive: "When choosing domain names, aim for clarity over brevity. Search crawlers evaluate keywords located inside the domain itself. However, ensure your branding remains unique to prevent legal disputes or brand diluting matches from direct competitors."
    }
  }
];

export default function VideoTutorials({ userProfile }: { userProfile: UserProfile | null }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeVideo, setActiveVideo] = useState<TutorialVideo | null>(null);

  // Filter videos
  const filteredVideos = TUTORIAL_VIDEOS.filter(video => {
    const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          video.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ["All", "Google Ads", "Meta Ads", "SEO & Dev", "Domain Strategies"];

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-violet-500/10 rounded-lg text-violet-400">
              <Youtube className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">SWANAYA SME Media Buying Academy</h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Deepen your ad-buying mastery. View professional video tutorials and follow along with structured technical guides.
          </p>
        </div>
      </div>

      {/* Search & Filter bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-950/60 p-4 border border-zinc-800 rounded-2xl">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? "bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-600/15"
                  : "bg-zinc-900/50 border-zinc-800/80 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search core concepts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 transition-all font-mono"
          />
        </div>
      </div>

      {/* Grid of Tutorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => {
          const quizId = VIDEO_QUIZ_MAPPING[video.id];
          const isQuizCompleted = quizId && userProfile?.quizCompleted?.[quizId];
          return (
            <motion.div
              key={video.id}
              layoutId={`card-${video.id}`}
              onClick={() => setActiveVideo(video)}
              className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl overflow-hidden cursor-pointer group hover:border-zinc-700/80 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Premium Video Thumbnail Simulation */}
                <div className="relative aspect-video bg-zinc-900 border-b border-zinc-800/50 overflow-hidden">
                  <img 
                    src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  
                  {/* Visual Overlay elements */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-85" />
                  
                  {/* Duration Tag */}
                  <div className="absolute bottom-2.5 right-2.5 bg-zinc-950/90 border border-zinc-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold text-zinc-300 flex items-center gap-1">
                    <Clock className="h-3 w-3 text-violet-400" />
                    <span>{video.duration}</span>
                  </div>

                  {/* Categories and Difficulty */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap">
                    <span className="bg-violet-600/95 border border-violet-500/40 px-2 py-0.5 rounded text-[9px] font-mono font-extrabold text-white uppercase tracking-wider">
                      {video.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-extrabold uppercase tracking-wider border ${
                      video.difficulty === "Beginner" 
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : video.difficulty === "Intermediate"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                    }`}>
                      {video.difficulty}
                    </span>
                    {isQuizCompleted && (
                      <span className="bg-emerald-600/95 border border-emerald-500/40 px-2 py-0.5 rounded text-[9px] font-mono font-extrabold text-white uppercase tracking-wider flex items-center gap-0.5 shadow-md shadow-emerald-950/40">
                        <CheckCircle2 className="h-2.5 w-2.5 text-emerald-200" />
                        <span>Quiz Passed</span>
                      </span>
                    )}
                  </div>

                  {/* Big Center Play Button Hover Effect */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-violet-600/90 text-white rounded-full p-3 shadow-xl transform scale-90 group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300 border border-violet-500/30">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                  </div>
                </div>

                {/* Text metadata */}
                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors tracking-tight line-clamp-1">
                    {video.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-normal line-clamp-2">
                    {video.desc}
                  </p>
                </div>
              </div>

              {/* Bottom study CTA bar */}
              <div className="px-5 pb-5 pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5 text-violet-400" /> Study Guide Available
                </span>
                <span className="text-violet-400 font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  Watch Lesson <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* No results state */}
      {filteredVideos.length === 0 && (
        <div className="border border-dashed border-zinc-800 rounded-2xl p-12 text-center text-zinc-500 font-mono text-xs">
          No training guides matching search parameters. Try adjusting filters.
        </div>
      )}

      {/* Multi-mode interactive modal overlay */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            
            {/* Modal Body Card */}
            <motion.div
              layoutId={`card-${activeVideo.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[90vh] md:h-[82vh]"
            >
              
              {/* Modal header/close bar */}
              <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-800 px-5 py-4 shrink-0">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="bg-violet-500/15 text-violet-400 px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border border-violet-500/10">
                      {activeVideo.category}
                    </span>
                    <span className="text-zinc-500 text-[10px] font-mono">Difficulty: {activeVideo.difficulty}</span>
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-white tracking-tight">{activeVideo.title}</h3>
                </div>

                <button
                  onClick={() => setActiveVideo(null)}
                  className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-all"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* YouTube Video Player Embed */}
                <div className="space-y-1.5">
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-inner group">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${activeVideo.youtubeId}`}
                      title={activeVideo.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 px-1 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-violet-400" /> Video Duration: {activeVideo.duration}
                    </span>
                    <a 
                      href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-violet-400 hover:underline flex items-center gap-0.5"
                    >
                      Open in external tab ↗
                    </a>
                  </div>
                </div>

                {/* Read-Along Study Text Section (Situation: directly below player) */}
                <div className="space-y-5 border-t border-zinc-900 pt-5">
                  
                  {/* Overview Card */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-violet-400" /> Study Lesson Overview
                    </h4>
                    <p className="text-xs text-zinc-300 leading-relaxed font-sans bg-zinc-900/30 border border-zinc-900/80 p-3.5 rounded-xl select-text">
                      {activeVideo.studyGuide.overview}
                    </p>
                  </div>

                  {/* Split key points and technical checks */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Key Takeaways */}
                    <div className="bg-zinc-900/20 border border-zinc-900 p-4 rounded-xl space-y-3">
                      <h5 className="text-[11px] font-mono uppercase tracking-wider text-violet-400 font-extrabold flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-violet-400" /> Core Takeaways
                      </h5>
                      <ul className="space-y-2">
                        {activeVideo.studyGuide.keyTakeaways.map((item, index) => (
                          <li key={index} className="text-xs text-zinc-400 flex items-start gap-2 leading-relaxed">
                            <span className="text-violet-500 font-mono mt-0.5">•</span>
                            <span className="font-sans select-text">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Step-by-Step Technical Setup */}
                    <div className="bg-zinc-900/20 border border-zinc-900 p-4 rounded-xl space-y-3">
                      <h5 className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-extrabold flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-emerald-400" /> Setup & Checklist
                      </h5>
                      <ul className="space-y-2">
                        {activeVideo.studyGuide.technicalSetup.map((item, index) => (
                          <li key={index} className="text-xs text-zinc-400 flex items-start gap-2 leading-relaxed">
                            <span className="text-emerald-500 font-mono mt-0.5">{index + 1}.</span>
                            <span className="font-sans select-text">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Detailed Analysis Deep-dive */}
                  <div className="space-y-2 bg-gradient-to-r from-violet-950/10 to-transparent border-l-2 border-violet-500 p-4 rounded-r-xl">
                    <h5 className="text-[11px] font-mono uppercase tracking-wider text-white font-extrabold flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-violet-400" /> Advanced Agency Blueprint
                    </h5>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans select-text">
                      {activeVideo.studyGuide.deepDive}
                    </p>
                  </div>

                </div>

              </div>

              {/* Modal footer status bar */}
              <div className="bg-zinc-900 border-t border-zinc-800 px-5 py-3 shrink-0 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>SWANAYA Certified Media Buying System v2026.7</span>
                <span className="text-zinc-400">Lesson ID: {activeVideo.id}</span>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
