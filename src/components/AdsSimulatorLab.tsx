import { useState, useEffect } from "react";
import { 
  Play, CheckCircle, Lock, X, Activity, BookOpen, Search, Award, Check, 
  AlertCircle, TrendingUp, Plus, Trash2, HelpCircle, RefreshCw, Sliders, 
  Globe, Sparkles, DollarSign, Target, Users, Percent, ChevronRight, 
  ChevronLeft, FileText, MousePointerClick, Tag, Eye, Layers, ArrowRight, ShieldCheck,
  Youtube
} from "lucide-react";
import { UserProfile } from "../types";

interface AdsSimulatorLabProps {
  userProfile?: UserProfile | null;
  onRefreshProfile?: () => void;
  onClose?: () => void;
}

// Comprehensive 60-Question Quiz Data
const EXAM_MODULES = [
  {
    id: 1,
    title: "Google Ads Fundamentals & Match Types",
    questions: [
      {
        q: "Which keyword match type triggers your ad when the search query contains synonyms, misspellings, or related variations?",
        options: ["Broad Match", "Phrase Match", "Exact Match", "Negative Match"],
        answer: 0,
        desc: "Broad Match matches searches that are related to your keyword, including synonyms and misspellings."
      },
      {
        q: "If you want to target the keyword 'red sneakers' but exclude searches for 'leather red sneakers', which negative match type should you use?",
        options: ["Negative Broad Match", "Negative Phrase Match", "Negative Exact Match", "Exact Exclude"],
        answer: 1,
        desc: "Negative Phrase Match excludes searches containing the exact phrase in the specified order."
      },
      {
        q: "What is the primary formula for calculating Google Ads CTR (Click-Through Rate)?",
        options: [
          "(Clicks / Impressions) * 100",
          "(Impressions / Clicks) * 100",
          "(Conversions / Clicks) * 100",
          "(Clicks / Cost) * 100"
        ],
        answer: 0,
        desc: "CTR is calculated as Clicks divided by Impressions, multiplied by 100 to get a percentage."
      },
      {
        q: "Which campaign type in Google Ads relies heavily on automated AI bidding and assets across all of Google's channels?",
        options: ["Search Campaign", "Display Network", "Performance Max (PMax)", "Shopping Campaign"],
        answer: 2,
        desc: "Performance Max is an AI-driven campaign type that runs across Search, Display, Discover, Maps, Gmail, and YouTube."
      },
      {
        q: "What is the maximum number of headlines allowed in a standard Responsive Search Ad (RSA)?",
        options: ["3 Headlines", "5 Headlines", "10 Headlines", "15 Headlines"],
        answer: 3,
        desc: "Responsive Search Ads allow you to input up to 15 headlines for Google's ML model to rotate and test."
      },
      {
        q: "Which of the following determines your Ad Quality Score in Google Ads?",
        options: [
          "Expected CTR, Ad Relevance, and Landing Page Experience",
          "Max Bid Amount, Website Load Speed, and Social Shares",
          "Campaign Lifetime Value, Target CPA, and Keyword Volume",
          "CTR, Conversion Value, and Domain Registration Age"
        ],
        answer: 0,
        desc: "Quality Score is a diagnostic tool based on Expected CTR, Ad Relevance, and Landing Page Experience."
      },
      {
        q: "What does CPM stand for in digital advertising?",
        options: ["Cost Per Million", "Cost Per Mille (Thousand)", "Clicks Per Minute", "Conversion Performance Meter"],
        answer: 1,
        desc: "CPM represents Cost Per Mille (Mille is Latin for thousand), meaning cost per thousand impressions."
      },
      {
        q: "Which tool within Google Ads helps you research search volumes and estimate bid competition?",
        options: ["Ad Preview & Diagnosis", "Keyword Planner", "Reach Planner", "Performance Planner"],
        answer: 1,
        desc: "Keyword Planner is the official tool used to research search queries, historical volumes, and bid estimates."
      },
      {
        q: "What is a major benefit of Negative Keywords?",
        options: [
          "They increase impressions for unrelated searches",
          "They prevent irrelevant clicks, saving ad spend",
          "They automatically raise your maximum CPC bid",
          "They enable direct integration with competitor landing pages"
        ],
        answer: 1,
        desc: "Negative keywords filter out searches that are not relevant to your business, lowering wasted ad spend."
      },
      {
        q: "Which Google Ads campaign type is dedicated to driving app installs and in-app event actions?",
        options: ["App Campaign", "Demand Gen", "Performance Max", "Local Campaign"],
        answer: 0,
        desc: "App Campaigns automate targeting, bidding, and ad creation to drive app installs or in-app actions."
      }
    ]
  },
  {
    id: 2,
    title: "Meta Ads Objectives & Bidding",
    questions: [
      {
        q: "Which Meta Ads objective is optimal if you want to drive immediate purchases on an e-commerce storefront?",
        options: ["Awareness", "Traffic", "Engagement", "Sales"],
        answer: 3,
        desc: "The Sales objective is designed to find people likely to buy your products or services."
      },
      {
        q: "What is Advantage+ Campaign Budget (formerly CBO)?",
        options: [
          "Bidding at the Ad Set level independently",
          "Automated optimization of your overall budget across all ad sets",
          "A tool that guarantees a fixed $1.00 Cost Per Click",
          "An organic sharing strategy to earn ad credits"
        ],
        answer: 1,
        desc: "Advantage+ Campaign Budget dynamically distributes budget across ad sets to find the best active opportunities."
      },
      {
        q: "Which placement is exclusive to Meta's family of apps?",
        options: ["Google Maps Pins", "Instagram Reels", "YouTube Shorts", "TikTok Feed"],
        answer: 1,
        desc: "Instagram Reels is owned by Meta and represents one of their highest-growth premium vertical video placements."
      },
      {
        q: "What is the primary focus of the 'Awareness' objective?",
        options: [
          "To get as many link clicks as possible",
          "To show your ad to people most likely to remember it",
          "To collect customer phone numbers using lead forms",
          "To generate immediate catalog transactions"
        ],
        answer: 1,
        desc: "Awareness objective maximizes reach and ad recall lift, introducing your brand to new prospects."
      },
      {
        q: "What is a Lookalike Audience in Meta Ads?",
        options: [
          "An audience containing exact copies of your competitors' email lists",
          "A custom list matching users based on visual facial similarity",
          "A new audience of people who share characteristics with your existing custom customers",
          "An audience consisting solely of offline physical retail visitors"
        ],
        answer: 2,
        desc: "Lookalike Audiences allow you to reach new users whose interests and demographics match your core seed customers."
      },
      {
        q: "In Meta Ads, what defines 'Frequency'?",
        options: [
          "The speed at which users click your links",
          "The average number of times each person sees your ad",
          "The weekly scheduled delivery days of your campaign",
          "The number of ad sets active within a single ad account"
        ],
        answer: 1,
        desc: "Frequency represents average impressions divided by reach, showing how often a unique user views your ad."
      },
      {
        q: "Which format allows you to showcase 2 or more scrollable cards with unique headlines and links?",
        options: ["Single Image", "Carousel", "Collection", "Slideshow"],
        answer: 1,
        desc: "Carousel format lets you display multiple interactive cards, each featuring different products or unique features."
      },
      {
        q: "Which Meta bid strategy aims to spend your entire budget while securing the most results?",
        options: ["Highest Volume", "Cost Cap", "Bid Cap", "Target ROAS"],
        answer: 0,
        desc: "Highest Volume is Meta's default bidding strategy, designed to maximize conversions without strict price restrictions."
      },
      {
        q: "What is the purpose of Meta's 'Instant Forms' in a Leads campaign?",
        options: [
          "To redirect users immediately to a custom external calendar tool",
          "To collect contact info directly inside Facebook or Instagram without leaving the app",
          "To run real-time surveys about competitor pricing models",
          "To allow customers to download and install mobile apps instantly"
        ],
        answer: 1,
        desc: "Instant Forms are native, high-converting lead generation forms that autofill using a user's profile data."
      },
      {
        q: "What does CTR stand for in Meta's Performance Analytics?",
        options: ["Cost To Run", "Click-Through Rate", "Creative Target Reach", "Conversion Tracking Record"],
        answer: 1,
        desc: "Click-Through Rate (CTR) measures the percentage of impressions that resulted in a user click."
      }
    ]
  },
  {
    id: 3,
    title: "Conversion Tracking, Google Tag & Pixels",
    questions: [
      {
        q: "Where is the Meta Pixel base code typically installed on a website?",
        options: [
          "Inside the global footer <footer> block",
          "Within the <head> section of every webpage",
          "Directly inside the body on the index page only",
          "Inside the robots.txt file"
        ],
        answer: 1,
        desc: "The Meta Pixel base code should be pasted in the header (<head>...</head>) of all pages to track standard page views."
      },
      {
        q: "What is the role of Google Tag Manager (GTM) in tracking?",
        options: [
          "To generate organic search engine backlinks automatically",
          "To manage and deploy tracking tags without editing website source code directly",
          "To act as a central server hosting database structures",
          "To host high-definition video assets on Cloud DNS"
        ],
        answer: 1,
        desc: "GTM provides a container model allowing marketers to configure and inject tracking tags dynamically."
      },
      {
        q: "Which pixel event triggers when a customer enters their billing details but has not finalized the transaction?",
        options: ["View Content", "Add to Cart", "Initiate Checkout", "Purchase"],
        answer: 2,
        desc: "Initiate Checkout marks the phase where the customer has advanced to the checkout page but not completed payment."
      },
      {
        q: "In Google Ads, what is a Conversion Action?",
        options: [
          "A specific customer activity that you have defined as valuable to your business",
          "A process where Google translates your landing page into French",
          "When a competitor clicks your ad 10 times consecutively",
          "A manual strategy where you adjust keyword bids by 10%"
        ],
        answer: 0,
        desc: "Conversion actions represent key user milestones (e.g., purchases, form fills) that you track as key performance indicators."
      },
      {
        q: "What is Meta's Conversions API (CAPI)?",
        options: [
          "A database tool that automatically builds Facebook Groups",
          "A server-side connection that tracks events directly from your server to Meta, bypasssing browser blockers",
          "A mobile application designed to check daily Facebook notifications",
          "An API to copy ad copy templates onto third-party blogs"
        ],
        answer: 1,
        desc: "CAPI bypasses browser-side script blockers (like ad-blockers) by transmitting events directly server-to-server."
      },
      {
        q: "Which parameter must be appended to links to track detailed campaign sources in Google Analytics?",
        options: ["GTM tags", "UTM parameters (e.g., utm_source)", "CAPI headers", "DNS text records"],
        answer: 1,
        desc: "UTM (Urchin Tracking Module) codes allow web analytics tools to identify the exact origin of inbound traffic."
      },
      {
        q: "Why is deduplication important when running both the Meta Pixel and Conversions API?",
        options: [
          "To prevent duplicate counting of the exact same user transaction in reports",
          "To double the size of retargeting custom audiences",
          "To verify that your max bidding cap remains under $5.00",
          "To automatically convert US Dollars to local currencies"
        ],
        answer: 0,
        desc: "Deduplication ensures that if Meta receives both a browser pixel event and a server API event for the same transaction, it counts only once."
      },
      {
        q: "What is a dynamic conversion value?",
        options: [
          "A value that automatically scales down if impressions decline",
          "A conversion tracking setup that passes the exact shopping cart purchase price back to Google Ads",
          "A pricing strategy where you charge customers based on bid density",
          "An organic ranking algorithm matching local intent"
        ],
        answer: 1,
        desc: "Dynamic values capture and report the actual transaction totals, enabling accurate Return on Ad Spend (ROAS) analysis."
      },
      {
        q: "Which GTM component specifies WHEN a tracking tag should execute?",
        options: ["Variables", "Triggers", "Containers", "Datalayer"],
        answer: 1,
        desc: "Triggers evaluate your site conditions (e.g., click, pageview) and fire tags when those conditions are satisfied."
      },
      {
         q: "What is a Google Tag (gtag.js)?",
         options: [
           "A physical sticker sent to businesses to showcase verified Google reviews",
           "A single web tagging framework that allows you to send data to Google Ads and Google Analytics",
           "An organic indexing crawler that scans CSS directories daily",
           "A bidding strategy targeting search volumes"
         ],
         answer: 1,
         desc: "Google Tag (gtag.js) is a simplified web tagging library to route traffic telemetry to multiple Google destinations."
      }
    ]
  },
  {
    id: 4,
    title: "Audience Targeting & Retargeting",
    questions: [
      {
        q: "Which audience type includes people who have previously visited your website or interacted with your videos?",
        options: ["In-market Audience", "Affinity Audience", "Remarketing / Custom Audience", "Broad Demographic"],
        answer: 2,
        desc: "Remarketing (Google) or Custom Audiences (Meta) target users who have pre-existing interactions with your brand."
      },
      {
        q: "What is an 'Affinity Audience' in Google Ads?",
        options: [
          "Users who have shown high intent to make an immediate purchase",
          "Users categorized based on long-term lifestyle, habits, and interests",
          "Competitors bidding on identical search keyphrase terms",
          "A list of users who have opted out of all email marketing updates"
        ],
        answer: 1,
        desc: "Affinity audiences focus on lifestyle patterns and general interest profiles, such as 'Avid Photographers' or 'Gamers'."
      },
      {
        q: "In Meta Ads, which targeting method uses customer files (like email lists) to build an ad audience?",
        options: ["Core Audience", "Interest Targeting", "Custom Audience (Customer File)", "Advantage+ Detailed Placement"],
        answer: 2,
        desc: "Custom Audiences using Customer Files match uploaded email or phone databases against Meta user profiles securely."
      },
      {
        q: "What is the primary risk of targeting an extremely narrow audience size?",
        options: [
          "High frequency, high ad exhaustion, and elevated CPM costs",
          "Automatic rejection by the Search Console crawl index",
          "Lower click-through rate with high global organic volumes",
          "Difficulty setting up conversion tag triggers in Google Tag Manager"
        ],
        answer: 0,
        desc: "Very narrow audiences tire quickly (high frequency and exhaustion) and lead to higher bidding costs (CPM) as inventory is constrained."
      },
      {
        q: "Which Google targeting setting restricts ad delivery ONLY to members of your target audience segments?",
        options: ["Observation", "Targeting", "Exclusion", "Broad Match Expansion"],
        answer: 1,
        desc: "The 'Targeting' setting restricts campaign delivery strictly to matching members of selected audience lists."
      },
      {
        q: "In demographic targeting, what variables can you typically adjust?",
        options: [
          "Age, Gender, Household Income, Parental Status",
          "Search Query, DNS Server, Email Domain, Device Model",
          "Conversion Actions, Keyword Match Types, Pixel ID, Domain extension",
          "Ad Schedule, Sitelinks, Landing page CSS, Copy hooks"
        ],
        answer: 0,
        desc: "Demographic parameters focus on the personal attributes of users like age, gender, parental status, and household income."
      },
      {
        q: "What is 'Retargeting'?",
        options: [
          "Bidding on a new set of keywords after a campaign ends",
          "The process of serving ads specifically to users who previously abandoned a cart or left your website",
          "Changing your ad images to target a completely different country",
          "Filing a support claim with Meta's Business Manager"
        ],
        answer: 1,
        desc: "Retargeting uses pixels and cookies to show highly targeted ads to prospects who already know your brand."
      },
      {
        q: "Which Meta tool dynamically suggests and targets interests related to your campaign objective automatically?",
        options: ["Manual Core Placements", "Advantage+ Detailed Targeting", "Interest Explorer", "Catalog Feed Hub"],
        answer: 1,
        desc: "Advantage+ Detailed Targeting allows Meta's ML to expand targeting if it predicts it will improve performance."
      },
      {
        q: "What is the minimum audience size required for Google Search Remarketing (RLSA)?",
        options: ["100 active members", "1,000 active members", "5,000 active members", "10,000 active members"],
        answer: 1,
        desc: "Google Search RLSA campaigns require at least 1,000 active members to protect user privacy."
      },
      {
        q: "Which targeting option is best for finding people actively researching and comparing products similar to yours?",
        options: ["Demographics", "In-market Audiences", "Affinity Audiences", "Negative Keywords"],
        answer: 1,
        desc: "In-market audiences capture users currently shopping and actively researching solutions within specific categories."
      }
    ]
  },
  {
    id: 5,
    title: "Budgeting, Bids, Manual vs Automated strategies",
    questions: [
      {
        q: "Which bidding strategy should you choose if you have a strict cost per acquisition ceiling of $25 per sale?",
        options: ["Manual CPC", "Maximize Clicks", "Target CPA (Cost Per Acquisition)", "Target ROAS"],
        answer: 2,
        desc: "Target CPA prompts Google's Smart Bidding to find conversions at or below your set target acquisition cost."
      },
      {
        q: "What does ROAS stand for?",
        options: ["Return On Ad Spend", "Rate Of Acquisition Success", "Reach Of Active Search", "Return On Animated Sales"],
        answer: 0,
        desc: "ROAS stands for Return on Ad Spend, calculated as Revenue divided by Ad Spend."
      },
      {
        q: "What happens if your daily budget is too low relative to your Keyword CPC?",
        options: [
          "Your campaign will run out of budget after only a few clicks",
          "Google will automatically lower your competitor's bids",
          "Your Quality Score will increase dramatically",
          "Your Conversion Tracking Pixel will fail to trigger"
        ],
        answer: 0,
        desc: "If CPC is high and daily budget is low, campaign traffic stops once the daily budget cap is exhausted early in the day."
      },
      {
        q: "Which strategy gives the marketer total control over the absolute maximum dollar amount paid for a single click?",
        options: ["Manual CPC", "Target ROAS", "Maximize Conversions", "Performance Max Automated Bidding"],
        answer: 0,
        desc: "Manual CPC allows you to set the maximum cost-per-click bid at the individual keyword or ad group level."
      },
      {
        q: "How is 'Ad Rank' calculated in the Google Ads auction?",
        options: [
          "Bid Amount * Quality Score * Ad Assets/Context Impact",
          "Quality Score * Impressions * Website Load Speed",
          "CTR * Lifetime Value * Ad Format Size",
          "CPC Bid * Conversion Value * Total Account Budget"
        ],
        answer: 0,
        desc: "Ad Rank is calculated using bid amount, auction-time Quality Score, and ad relevance extensions."
      },
      {
        q: "What is 'Enhanced CPC' (eCPC)?",
        options: [
          "A bid strategy that doubles your budget automatically",
          "A bidding feature that adjusts your manual bids up or down based on conversion likelihood",
          "An organic crawling optimizer built for Search Console",
          "A tool that guarantees top-of-page rank for all terms"
        ],
        answer: 1,
        desc: "eCPC blends manual control with automated algorithms, raising your bid when a click is highly likely to convert."
      },
      {
        q: "What is the calculation for ROAS?",
        options: [
          "Total Conversion Value (Revenue) / Total Ad Spend",
          "Total Impressions / Total Cost",
          "Clicks / Conversions",
          "Cost Per Conversion * Frequency"
        ],
        answer: 0,
        desc: "ROAS is calculated by dividing conversion value (revenue) by ad spend. (e.g., $5,000 Revenue / $1,000 Spend = 5.0x ROAS)."
      },
      {
        q: "Which strategy is focused purely on maximizing search traffic volume within a given budget?",
        options: ["Maximize Clicks", "Maximize Conversions", "Target ROAS", "Manual CPM"],
        answer: 0,
        desc: "Maximize Clicks is a smart bidding strategy aimed at generating the maximum possible clicks within your budget limits."
      },
      {
        q: "How does bid learning phase affect new campaigns?",
        options: [
          "It locks the campaign for 30 days without serving any ads",
          "Automated bidding systems experience minor performance and cost fluctuations while collecting conversion telemetry",
          "It requires immediate billing authorization by the search console administrator",
          "It prevents any creative modifications inside Meta ad manager"
        ],
        answer: 1,
        desc: "The learning phase represents the start of a smart campaign where machine learning gathers data to optimize bids."
      },
      {
        q: "What is the benefit of setting a Bid Cap in Meta Ads?",
        options: [
          "It forces Meta to spend your budget twice as fast",
          "It restricts the maximum bid amount Meta can place in any individual ad auction",
          "It guarantees that every click leads to a cart addition",
          "It automatically links your Facebook Page to Google Analytics"
        ],
        answer: 1,
        desc: "Bid Caps keep costs in check by setting an upper limit on auction bids, preventing excessive cost per acquisition."
      }
    ]
  },
  {
    id: 6,
    title: "Performance Analytics, Metrics & ROI Optimization",
    questions: [
      {
        q: "If your campaign spends $500, gets 10,000 impressions, and generates 250 clicks, what is the Cost Per Click (CPC)?",
        options: ["$0.50", "$1.00", "$2.00", "$5.00"],
        answer: 2,
        desc: "CPC = Spend / Clicks. $500 / 250 clicks = $2.00 per click."
      },
      {
        q: "Given a campaign with $1,000 ad spend, 20 purchases, and an average purchase order value of $150. What is the ROAS?",
        options: ["1.5x", "2.0x", "3.0x", "5.0x"],
        answer: 2,
        desc: "Revenue = 20 * $150 = $3,000. ROAS = Revenue / Spend = $3,000 / $1,000 = 3.0x."
      },
      {
        q: "A high Click-Through Rate (CTR) with a very low Conversion Rate typically points to what issue?",
        options: [
          "Unappealing ad creatives with high cost per impression",
          "Compelling ad copies but poor, confusing, or mismatched landing page experiences",
          "Failure of Google Search engines to index the domain host",
          "Incorrect DNS server records at the domain registry"
        ],
        answer: 1,
        desc: "A high CTR means your ad is engaging, but low conversion means the destination landing page fails to deliver on that promise."
      },
      {
        q: "What does CPA stand for in digital marketing metric reports?",
        options: ["Cost Per Acquisition / Action", "Clicks Per Audience", "Cost Per Ad-Recall", "Conversion Performance Account"],
        answer: 0,
        desc: "CPA means Cost Per Acquisition, showing the average expense needed to acquire one conversion action."
      },
      {
        q: "How is conversion rate calculated?",
        options: [
          "(Conversions / Clicks) * 100",
          "(Clicks / Impressions) * 100",
          "(Spend / Revenue) * 100",
          "(Conversions / Impressions) * 100"
        ],
        answer: 0,
        desc: "Conversion Rate is the percentage of clicks that resulted in a tracked conversion action."
      },
      {
        q: "What does a Quality Score of 9/10 indicate in Google Ads?",
        options: [
          "The bidding price is too high",
          "The ad has very high relevance and excellent expected CTR",
          "The domain registry DNS configuration is invalid",
          "The campaign budget has been completely depleted"
        ],
        answer: 1,
        desc: "High Quality Scores (e.g. 9 or 10) mean your ad is highly relevant and provides a top-tier user experience."
      },
      {
        q: "If your CPC is $1.50 and your Conversion Rate is 10%, what is your average Cost Per Acquisition (CPA)?",
        options: ["$1.50", "$10.00", "$15.00", "$20.00"],
        answer: 2,
        desc: "At a 10% conversion rate, you need 10 clicks to get 1 conversion. 10 clicks * $1.50 CPC = $15.00 CPA."
      },
      {
        q: "Which metric is best for tracking how broad your overall campaign's visual penetration is?",
        options: ["Reach", "Frequency", "CPA", "CTR"],
        answer: 0,
        desc: "Reach measures the total number of unique users who saw your ad at least once."
      },
      {
        q: "What is an A/B split test in ad optimization?",
        options: [
          "Changing everything about a campaign at the exact same time",
          "Running two versions of an ad (with one variable changed) to measure which performs better",
          "Doubling your bids during weekends to beat competitors",
          "Exporting analytics sheets to two different devices"
        ],
        answer: 1,
        desc: "A/B testing isolates a single variable (e.g., headline, image) and splits traffic to find the winning variation."
      },
      {
        q: "What does 'Ad Exhaustion' or 'Ad Fatigue' mean?",
        options: [
          "Your campaign budget runs out of money automatically",
          "When users see the same ad too many times and CTR drops while CPA increases",
          "When Google server agents take your campaign offline for review",
          "An administrative limit on monthly ad creations"
        ],
        answer: 1,
        desc: "Ad fatigue occurs when audience frequency climbs, causing people to ignore your creatives and driving down CTR."
      }
    ]
  }
];

export default function AdsSimulatorLab({ userProfile, onRefreshProfile, onClose }: AdsSimulatorLabProps) {
  // Navigation & View Modes
  const [activePlatform, setActivePlatform] = useState<"google" | "meta" | "quizzes" | "exam">("google");

  // Sync completions from backend userProfile
  useEffect(() => {
    if (userProfile?.quizCompleted) {
      const subComp: Record<string, boolean> = {};
      const examComp: Record<number, boolean> = {};
      
      Object.entries(userProfile.quizCompleted).forEach(([quizId, isCompleted]) => {
        if (isCompleted) {
          if (quizId.startsWith("exam_mod_")) {
            const modId = parseInt(quizId.replace("exam_mod_", ""), 10);
            if (!isNaN(modId)) {
              examComp[modId] = true;
            }
          } else {
            subComp[quizId] = true;
          }
        }
      });
      
      setSubmoduleSubmitted(prev => ({ ...prev, ...subComp }));
      setExamSubmitted(prev => ({ ...prev, ...examComp }));
    }
  }, [userProfile]);

  // Google Ads Simulator States
  const [gStep, setGStep] = useState<number>(1);
  const [gAccountName, setGAccountName] = useState("Swanya Enterprises Portfolio");
  const [gCampaignType, setGCampaignType] = useState("Search");
  const [gCampaignName, setGCampaignName] = useState("SME High-Performance Search 2026");
  const [gGoal, setGGoal] = useState("Sales");
  const [gBudget, setGBudget] = useState(150);
  const [gBidStrategy, setGBidStrategy] = useState("Maximize Conversions");
  const [gTargetCpa, setGTargetCpa] = useState(25);
  const [gKeywordsInput, setGKeywordsInput] = useState('"media agency"\n"digital training"\n[swanaya media]\nmarketing solutions');
  const [gMatchTesterInput, setGMatchTesterInput] = useState("");
  const [gHeadline1, setGHeadline1] = useState("Swanaya Media Enterprises");
  const [gHeadline2, setGHeadline2] = useState("Advanced Digital Ads Training");
  const [gHeadline3, setGHeadline3] = useState("Boost Your Performance ROI");
  const [gDesc1, setGDesc1] = useState("Master Google Ads and Facebook campaigns in a high-fidelity simulated sandbox environment.");
  const [gDesc2, setGDesc2] = useState("Join thousands of certified media buyers today. Syllabus directed by Aadithyan M Menon.");
  const [gAssetSitelinks, setGAssetSitelinks] = useState("Sitelink 1: Practice Labs, Sitelink 2: Case Studies");
  const [gAudienceSegment, setGAudienceSegment] = useState("In-market: Business Services & Digital Education");
  const [gConversionAction, setGConversionAction] = useState("Ecom Purchase Tracking");
  
  // Google Campaign Run Sandbox Outputs
  const [isGRunning, setIsGRunning] = useState(false);
  const [gImpressions, setGImpressions] = useState(0);
  const [gClicks, setGClicks] = useState(0);
  const [gCtr, setGCtr] = useState(0);
  const [gCpc, setGCpc] = useState(0);
  const [gConversions, setGConversions] = useState(0);
  const [gCpa, setGCpa] = useState(0);
  const [gRoas, setGRoas] = useState(0);
  const [gQualityScore, setGQualityScore] = useState(8);

  // Meta Ads Simulator States
  const [mStep, setMStep] = useState<number>(1);
  const [mPortfolioName, setMPortfolioName] = useState("Swanaya Brand Manager");
  const [mObjective, setMObjective] = useState("Sales");
  const [mCampaignName, setMCampaignName] = useState("Meta Sales Advantage+ Conversion");
  const [mBudgetOpt, setMBudgetOpt] = useState(true);
  const [mBudget, setMBudget] = useState(200);
  const [mAudienceInterest, setMAudienceInterest] = useState("Marketing, Social Advertising, Small Business Owners");
  const [mPlacementFeed, setMPlacementFeed] = useState(true);
  const [mPlacementReels, setMPlacementReels] = useState(true);
  const [mPlacementAudience, setMPlacementAudience] = useState(false);
  const [mCreativeType, setMCreativeType] = useState("Carousel");
  const [mPrimaryText, setMPrimaryText] = useState("Scale your business using expert Facebook & Instagram campaigns! Real-time telemetry.");
  const [mHeadline, setMHeadline] = useState("Swanaya Marketing Mastery Certification");
  const [mPixelId, setMPixelId] = useState("pixel_sme_773091");
  const [pixelLog, setPixelLog] = useState<string[]>([]);
  
  // Meta Campaign Run Sandbox Outputs
  const [isMRunning, setIsMRunning] = useState(false);
  const [mReach, setMReach] = useState(0);
  const [mImpressions, setMImpressions] = useState(0);
  const [mClicks, setMClicks] = useState(0);
  const [mConversions, setMConversions] = useState(0);
  const [mCpr, setMCpr] = useState(0);
  const [mRoas, setMRoas] = useState(0);

  // Practice Quizzes States (1 question check per sub-module/topic)
  const [submoduleAnswers, setSubmoduleAnswers] = useState<Record<string, number>>({});
  const [submoduleSubmitted, setSubmoduleSubmitted] = useState<Record<string, boolean>>({});
  const [activeStudyTab, setActiveStudyTab] = useState<Record<string, "video" | "reading">>({});

  // Final 60-Question Course Exam States
  const [currentExamModuleIndex, setCurrentExamModuleIndex] = useState(0);
  const [userExamAnswers, setUserExamAnswers] = useState<Record<string, number>>({}); // key: "modId-qIdx"
  const [examSubmitted, setExamSubmitted] = useState<Record<number, boolean>>({});
  const [showCertificate, setShowCertificate] = useState(false);
  const [studentCertName, setStudentCertName] = useState("");
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState(false);

  // Simulate Google Ads Keyword parsing
  const parsedKeywords = gKeywordsInput
    .split("\n")
    .map(k => k.trim())
    .filter(k => k.length > 0)
    .map(k => {
      let type = "Broad Match";
      let clean = k;
      if (k.startsWith('"') && k.endsWith('"')) {
        type = "Phrase Match";
        clean = k.slice(1, -1);
      } else if (k.startsWith("[") && k.endsWith("]")) {
        type = "Exact Match";
        clean = k.slice(1, -1);
      } else if (k.startsWith("-")) {
        type = "Negative Keyword";
        clean = k.slice(1);
      }
      // procedurally generate stats
      let volume = Math.abs(clean.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 25) * 450 + 200;
      let estCpc = ((volume % 500) / 100 + 1.25).toFixed(2);
      return { keyword: k, clean, type, volume, estCpc };
    });

  // Calculate overall stats for final certificate evaluation
  const totalQuestionsAnswered = Object.keys(userExamAnswers).length;
  const examScoring = EXAM_MODULES.map(mod => {
    let score = 0;
    mod.questions.forEach((q, qidx) => {
      const userAns = userExamAnswers[`${mod.id}-${qidx}`];
      if (userAns !== undefined && userAns === q.answer) {
        score++;
      }
    });
    return { modId: mod.id, title: mod.title, score, total: mod.questions.length };
  });
  const totalCorrectAnswers = examScoring.reduce((acc, m) => acc + m.score, 0);
  const globalExamScorePercent = Math.round((totalCorrectAnswers / 60) * 100);

  // Trigger Google Campaign Simulation Run
  const handleRunGoogleSim = async () => {
    if (userProfile && userProfile.walletBalance < gBudget) {
      alert(`Insufficient funds in your agency wallet to run this campaign! This run requires $${gBudget.toLocaleString()} in your balance. Request an Allied Bank Business Credit Loan in your course training portal to unlock instant campaign funding!`);
      return;
    }

    // Deduct ad spend
    try {
      await fetch("/api/user/bank/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "ads_spend",
          amount: gBudget,
          currency: "USD",
          desc: `Google Ads Auction Run: ${gCampaignName}`
        })
      });
      if (onRefreshProfile) onRefreshProfile();
    } catch (err) {
      console.error("Failed to record ad spend transaction:", err);
    }

    setIsGRunning(true);
    let currentImp = 0;
    const interval = setInterval(() => {
      currentImp += Math.round(Math.random() * 250) + 100;
      setGImpressions(currentImp);
      
      // Calculate derived stats
      const ctrVal = gCampaignType === "Search" ? 4.8 : gCampaignType === "Performance Max" ? 6.2 : 2.5;
      const calculatedClicks = Math.round(currentImp * (ctrVal / 100));
      setGClicks(calculatedClicks);

      const calculatedCtr = parseFloat(ctrVal.toFixed(2));
      setGCtr(calculatedCtr);

      const computedCpc = gBidStrategy === "Manual CPC" ? 1.50 : 2.25;
      setGCpc(computedCpc);

      const convRate = gCampaignType === "Search" ? 0.035 : 0.048;
      const calculatedConvs = Math.round(calculatedClicks * convRate);
      setGConversions(calculatedConvs);

      const totalCost = calculatedClicks * computedCpc;
      const computedCpa = calculatedConvs > 0 ? parseFloat((totalCost / calculatedConvs).toFixed(2)) : 0;
      setGCpa(computedCpa);

      const roasVal = gCampaignType === "Performance Max" ? 4.5 : 3.2;
      setGRoas(roasVal);

      // Procedural Quality Score update
      const len1 = gHeadline1.length + gHeadline2.length;
      const qs = len1 > 35 && gDesc1.length > 50 ? 9 : 7;
      setGQualityScore(qs);

      if (currentImp > 8000) {
        clearInterval(interval);
        setIsGRunning(false);

        // Credit ad revenue on successful run completion
        const earnedRevenue = Math.round(gBudget * roasVal);
        fetch("/api/user/bank/transaction", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "ads_revenue",
            amount: earnedRevenue,
            currency: "USD",
            desc: `Google Ads Conversion returns: ${gCampaignName} (${roasVal}x ROAS)`
          })
        })
        .then(() => {
          if (onRefreshProfile) onRefreshProfile();
        })
        .catch(err => console.error("Failed to deposit conversion returns:", err));
      }
    }, 150);
  };

  // Trigger Meta Campaign Simulation Run
  const handleRunMetaSim = async () => {
    if (userProfile && userProfile.walletBalance < mBudget) {
      alert(`Insufficient funds in your agency wallet to run this campaign! This run requires $${mBudget.toLocaleString()} in your balance. Request an Allied Bank Business Credit Loan in your course training portal to unlock instant campaign funding!`);
      return;
    }

    // Deduct ad spend
    try {
      await fetch("/api/user/bank/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "ads_spend",
          amount: mBudget,
          currency: "USD",
          desc: `Meta Ads Funnel Run: ${mCampaignName}`
        })
      });
      if (onRefreshProfile) onRefreshProfile();
    } catch (err) {
      console.error("Failed to record Meta ad spend transaction:", err);
    }

    setIsMRunning(true);
    let currentReach = 0;
    const interval = setInterval(() => {
      currentReach += Math.round(Math.random() * 300) + 150;
      setMReach(currentReach);

      const currentImp = Math.round(currentReach * 1.35);
      setMImpressions(currentImp);

      const clickRate = mCreativeType === "Carousel" ? 0.028 : 0.018;
      const calculatedClicks = Math.round(currentImp * clickRate);
      setMClicks(calculatedClicks);

      const convRate = mObjective === "Sales" ? 0.032 : 0.012;
      const calculatedConvs = Math.round(calculatedClicks * convRate);
      setMConversions(calculatedConvs);

      const totalSpend = calculatedClicks * 0.85;
      const computedCpr = calculatedConvs > 0 ? parseFloat((totalSpend / calculatedConvs).toFixed(2)) : 0.95;
      setMCpr(computedCpr);

      const computedRoas = mObjective === "Sales" ? 4.1 : 1.8;
      setMRoas(computedRoas);

      if (currentReach > 9000) {
        clearInterval(interval);
        setIsMRunning(false);

        // Credit ad revenue on successful run completion
        const earnedRevenue = Math.round(mBudget * computedRoas);
        fetch("/api/user/bank/transaction", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "ads_revenue",
            amount: earnedRevenue,
            currency: "USD",
            desc: `Meta Ads conversion returns: ${mCampaignName} (${computedRoas}x ROAS objective)`
          })
        })
        .then(() => {
          if (onRefreshProfile) onRefreshProfile();
        })
        .catch(err => console.error("Failed to deposit conversion returns:", err));
      }
    }, 150);
  };

  // Simulated Conversion Event logger
  const triggerPixelEvent = (eventName: string, params: any) => {
    const timestamp = new Date().toLocaleTimeString();
    const logStr = `[${timestamp}] Pixel ID: ${mPixelId} - Event: "${eventName}" fired! Payload: ${JSON.stringify(params)}`;
    setPixelLog(prev => [logStr, ...prev]);
  };

  return (
    <div className="space-y-8 bg-zinc-950 text-zinc-100 rounded-2xl border border-zinc-800/80 p-6 md:p-8 relative overflow-hidden">
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-violet-900/10 via-zinc-950/40 to-zinc-950 pointer-events-none"></div>

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-zinc-800/80 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-violet-500/10 border border-violet-500/30 text-violet-400 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold">
              Premium Lab Unlock
            </span>
            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold">
              Director Signed
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
            <Layers className="h-6 w-6 text-violet-400 animate-pulse" />
            SWANAYA Google Ads + Meta Ads Practice Labs
          </h2>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
            Configure accounts, manage broad/phrase keywords, setup meta pixel event tracking logs, and practice on a high-fidelity live sandbox curriculum directed by senior consultant <b className="text-violet-300 font-sans">Aadithyan M Menon</b>.
          </p>
        </div>

        {onClose && (
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-300 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <X className="h-4 w-4" /> Close Sandbox
          </button>
        )}
      </div>

      {/* Slide Navigation Pill Selector */}
      <div className="relative bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-2 flex justify-between items-stretch gap-1 md:gap-4 max-w-3xl mx-auto relative z-10">
        <button
          onClick={() => setActivePlatform("google")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs md:text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider ${
            activePlatform === "google" 
              ? "bg-violet-600 text-white shadow-lg shadow-violet-950/40" 
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Search className="h-4 w-4 shrink-0" />
          <span>Google Ads Sandbox</span>
        </button>

        <button
          onClick={() => setActivePlatform("meta")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs md:text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider ${
            activePlatform === "meta" 
              ? "bg-violet-600 text-white shadow-lg shadow-violet-950/40" 
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Globe className="h-4 w-4 shrink-0" />
          <span>Meta Ads Sandbox</span>
        </button>

        <button
          onClick={() => setActivePlatform("quizzes")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs md:text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider ${
            activePlatform === "quizzes" 
              ? "bg-violet-600 text-white shadow-lg shadow-violet-950/40" 
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>Submodule Checks</span>
        </button>

        <button
          onClick={() => setActivePlatform("exam")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs md:text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider ${
            activePlatform === "exam" 
              ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/40" 
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Award className="h-4 w-4 shrink-0" />
          <span>60-Quiz Core Exam</span>
        </button>
      </div>

      {/* Main Sandbox Interactive Frame */}
      <div className="relative z-10">

        {/* 1. GOOGLE ADS SIMULATOR WORKSPACE */}
        {activePlatform === "google" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Submodule Multi-Step Wizard Settings (1 to 11 components) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Steps Progress Indicator */}
              <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[10px] font-mono text-violet-400 uppercase font-bold">
                    Submodule Configuration Steps ({gStep} / 11)
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    SME Google Ads Core Architecture
                  </span>
                </div>
                <div className="grid grid-cols-11 gap-1.5">
                  {Array.from({ length: 11 }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setGStep(idx + 1)}
                      className={`h-2 rounded transition-all ${
                        gStep === idx + 1 
                          ? "bg-violet-500 ring-2 ring-violet-400/30" 
                          : gStep > idx + 1 
                            ? "bg-emerald-500" 
                            : "bg-zinc-800"
                      }`}
                      title={`Step ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Multi-step form content based on gStep */}
              <div className="bg-zinc-900/20 border border-zinc-800 rounded-2xl p-6 space-y-6">
                
                {gStep === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Layers className="h-4 w-4 text-violet-400" />
                      1. Account & Campaign Structure Setup
                    </div>
                    <p className="text-xs text-zinc-400">
                      The highest levels of structure in Google Ads dictate how budgets are authorized and shared.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Google Ads Portfolio Name</label>
                        <input 
                          type="text" 
                          value={gAccountName} 
                          onChange={e => setGAccountName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Target Billing Account Reference</label>
                        <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none">
                          <option>SWANAYA CORPORATE POST-PAID (ID: 991-204-18)</option>
                          <option>Virtual Sandboxed Demo Account</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Target className="h-4 w-4 text-violet-400" />
                      2. Campaign Types Picker
                    </div>
                    <p className="text-xs text-zinc-400">
                      Choose which format fits your target advertising goals best.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: "Search", title: "Search Campaign", desc: "Text ads matching search keywords on google.com" },
                        { id: "Display", title: "Display Campaign", desc: "Visual image banner ads across global partner websites" },
                        { id: "Performance Max", title: "Performance Max (PMax)", desc: "AI-optimized automated assets on YouTube, Maps, Gmail" },
                        { id: "Video", title: "Video Campaign", desc: "Interactive video overlay guides inside YouTube streams" }
                      ].map(type => (
                        <button
                          key={type.id}
                          onClick={() => setGCampaignType(type.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            gCampaignType === type.id 
                              ? "bg-violet-950/20 border-violet-500 text-white" 
                              : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                          }`}
                        >
                          <h4 className="text-xs font-bold mb-1">{type.title}</h4>
                          <p className="text-[10px] text-zinc-500 leading-normal">{type.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {gStep === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Sliders className="h-4 w-4 text-violet-400" />
                      3. Campaign Level Settings
                    </div>
                    <p className="text-xs text-zinc-400">
                      Specify locations, default networks, languages, and custom objectives.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Campaign Name Identifier</label>
                        <input 
                          type="text" 
                          value={gCampaignName} 
                          onChange={e => setGCampaignName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Goal Objective</label>
                          <select 
                            value={gGoal} 
                            onChange={e => setGGoal(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                          >
                            <option value="Sales">Drive Sales</option>
                            <option value="Leads">Drive Lead Form Signs</option>
                            <option value="Traffic">Maximize Website Traffic</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Target Geolocation</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none">
                            <option>All United States & Canada</option>
                            <option>SWANAYA Media Regions (South Asia / India)</option>
                            <option>Global Web Audience</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 4 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Tag className="h-4 w-4 text-violet-400" />
                      4. High-Performance Keywords & Match Types
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Enter keywords with Google Ads punctuation delimiters: <b className="text-white">"keyword"</b> for Phrase match, <b className="text-white">[keyword]</b> for Exact match, or prefix with <b className="text-white">-</b> for negative exclusion.
                    </p>
                    <div>
                      <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Keywords Input Panel (one per line)</label>
                      <textarea
                        rows={4}
                        value={gKeywordsInput}
                        onChange={e => setGKeywordsInput(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none font-mono"
                        placeholder="e.g. [swanaya training]&#10;&quot;digital media&quot;&#10;-free course"
                      />
                    </div>

                    {/* Parser telemetry panel */}
                    <div className="bg-zinc-950 border border-zinc-850 rounded-xl p-4 space-y-2">
                      <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Matched Parser Outputs</h5>
                      <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1 text-[11px]">
                        {parsedKeywords.map((p, idx) => (
                          <div key={idx} className="flex justify-between items-center py-1 border-b border-zinc-900/60">
                            <span className="font-mono text-violet-300">{p.clean}</span>
                            <div className="flex gap-2">
                              <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-[9px] rounded font-semibold text-zinc-400">{p.type}</span>
                              <span className="text-emerald-400 font-mono">${p.estCpc} CPC</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 5 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <FileText className="h-4 w-4 text-violet-400" />
                      5. Responsive Search Ad Copy Builder
                    </div>
                    <p className="text-xs text-zinc-400">
                      Construct compelling display headlines and body copy.
                    </p>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Headline 1</label>
                          <input 
                            type="text" 
                            maxLength={30}
                            value={gHeadline1} 
                            onChange={e => setGHeadline1(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-850 rounded p-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Headline 2</label>
                          <input 
                            type="text" 
                            maxLength={30}
                            value={gHeadline2} 
                            onChange={e => setGHeadline2(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-850 rounded p-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Headline 3</label>
                          <input 
                            type="text" 
                            maxLength={30}
                            value={gHeadline3} 
                            onChange={e => setGHeadline3(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-850 rounded p-2 text-xs text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Description line 1 (Max 90 chars)</label>
                          <input 
                            type="text" 
                            maxLength={90}
                            value={gDesc1} 
                            onChange={e => setGDesc1(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-850 rounded p-2.5 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Description line 2 (Max 90 chars)</label>
                          <input 
                            type="text" 
                            maxLength={90}
                            value={gDesc2} 
                            onChange={e => setGDesc2(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-850 rounded p-2.5 text-xs text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Google Ad Preview Widget */}
                    <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 block font-mono mb-2 uppercase">Google Search Results ad preview</span>
                      <div className="space-y-1">
                        <div className="text-[11px] text-zinc-400 font-sans flex items-center gap-1">
                          <span>Ad</span> • <span>www.swanayamedia.com/academy</span>
                        </div>
                        <h4 className="text-sm text-violet-400 font-sans hover:underline font-medium leading-snug">
                          {gHeadline1} | {gHeadline2} | {gHeadline3}
                        </h4>
                        <p className="text-[11.5px] text-zinc-400 leading-relaxed font-sans">
                          {gDesc1} {gDesc2}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 6 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Plus className="h-4 w-4 text-violet-400" />
                      6. Campaign Assets & Extensions Setup
                    </div>
                    <p className="text-xs text-zinc-400">
                      Extensions enrich search ads to display contact phone numbers, sitelinks, and promo deals.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Sitelink Extensions List</label>
                        <input 
                          type="text" 
                          value={gAssetSitelinks} 
                          onChange={e => setGAssetSitelinks(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Structured Snippet Values</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Services: Media Buying, Conversion Rate Audits, SEO"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 7 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Users className="h-4 w-4 text-violet-400" />
                      7. Audience Segments Targeting
                    </div>
                    <p className="text-xs text-zinc-400">
                      Pinpoint users based on active purchase searches and historic lifestyle affinity profiles.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Target Audience Profile</label>
                        <input 
                          type="text" 
                          value={gAudienceSegment} 
                          onChange={e => setGAudienceSegment(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div className="p-3.5 bg-zinc-950 border border-zinc-850 rounded-xl space-y-2">
                        <span className="text-[10px] text-zinc-500 uppercase font-mono block">Recommended Core Audiences</span>
                        <div className="flex flex-wrap gap-2 text-[10px]">
                          <span className="bg-zinc-900 border border-zinc-800 px-2 py-1 rounded text-zinc-300">In-market: Business Training</span>
                          <span className="bg-zinc-900 border border-zinc-800 px-2 py-1 rounded text-zinc-300">Affinity: Tech Enthusiasts</span>
                          <span className="bg-zinc-900 border border-zinc-800 px-2 py-1 rounded text-zinc-300">Remarketing: Past Site Visitors</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 8 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <DollarSign className="h-4 w-4 text-violet-400" />
                      8. Smart Bidding Strategies
                    </div>
                    <p className="text-xs text-zinc-400">
                      Determine how Google's machine learning optimizes bids for keyword auctions.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: "Maximize Conversions", title: "Maximize Conversions", desc: "Spend overall budget to buy as many actions as possible" },
                        { id: "Target CPA", title: "Target CPA", desc: "Automate bids aiming for a ceiling acquisition price limit" },
                        { id: "Maximize Clicks", title: "Maximize Clicks", desc: "Set bids to deliver maximum search click volumes" },
                        { id: "Manual CPC", title: "Manual CPC Setup", desc: "Fully manage individual bid pricing values yourself" }
                      ].map(bid => (
                        <button
                          key={bid.id}
                          onClick={() => setGBidStrategy(bid.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            gBidStrategy === bid.id 
                              ? "bg-violet-950/20 border-violet-500 text-white" 
                              : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                          }`}
                        >
                          <h4 className="text-xs font-bold mb-1">{bid.title}</h4>
                          <p className="text-[10px] text-zinc-500 leading-normal">{bid.desc}</p>
                        </button>
                      ))}
                    </div>

                    {gBidStrategy === "Target CPA" && (
                      <div className="pt-2 animate-fadeIn">
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Target CPA Limit ($)</label>
                        <input
                          type="number"
                          value={gTargetCpa}
                          onChange={e => setGTargetCpa(Number(e.target.value))}
                          className="w-32 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}

                {gStep === 9 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Activity className="h-4 w-4 text-violet-400" />
                      9. Conversion Tracking Action setup
                    </div>
                    <p className="text-xs text-zinc-400">
                      Link campaign clicks back to high-value actions on Swanaya's website.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Conversion Name Action</label>
                        <input 
                          type="text" 
                          value={gConversionAction} 
                          onChange={e => setGConversionAction(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Default Value Category</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none">
                            <option>Dynamic Purchase Price values ($150 Avg)</option>
                            <option>Static Constant value ($1.00 fixed)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Attribution Logic Model</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none">
                            <option>Data-Driven Attribution (Recommended)</option>
                            <option>Last Click Standard</option>
                            <option>Linear Distributed</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 10 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Globe className="h-4 w-4 text-violet-400" />
                      10. Google Tag Manager Container Sandbox
                    </div>
                    <p className="text-xs text-zinc-400">
                      Simulate injecting tracking codes directly into Swanaya sandbox sites.
                    </p>
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-3">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">CONTAINER STATUS: INITIALIZED</span>
                        <span className="text-[9px] text-zinc-500 font-mono">GTM-SME2026</span>
                      </div>
                      
                      <div className="p-3 bg-zinc-900/60 rounded border border-zinc-800 text-[11px] font-mono space-y-1">
                        <div className="text-zinc-500">// Google Tag Gtag Initialization Script</div>
                        <div className="text-violet-300">gtag('config', 'AW-993710283');</div>
                        <div className="text-emerald-400">gtag('event', 'conversion', {'{'} 'send_to': '{gConversionAction}' {'}'});</div>
                      </div>

                      <div className="text-[10px] text-zinc-500 leading-normal">
                        This block executes automatically whenever high-intent users land on your simulated domain's checkout pages.
                      </div>
                    </div>
                  </div>
                )}

                {gStep === 11 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      11. Live Campaign Telemetry Run
                    </div>
                    <p className="text-xs text-zinc-400">
                      Launch your virtual Google Ads campaign and inspect real-time performance telemetry.
                    </p>
                    
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl flex flex-col items-center justify-center text-center py-8 space-y-4">
                      {isGRunning ? (
                        <div className="space-y-3">
                          <div className="relative w-12 h-12 mx-auto">
                            <div className="absolute inset-0 rounded-full border-4 border-violet-900/30"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-t-violet-400 animate-spin"></div>
                          </div>
                          <p className="text-xs font-mono text-zinc-400">Streaming live performance metrics...</p>
                        </div>
                      ) : (
                        <div className="space-y-4 w-full">
                          <div className="p-4 bg-violet-950/20 border border-violet-800/40 rounded-xl text-left space-y-2">
                            <h4 className="text-xs font-bold text-white">Simulation Setup Ready:</h4>
                            <p className="text-[11px] text-zinc-400 leading-normal">
                              <b>Campaign Name:</b> {gCampaignName} <br />
                              <b>Match Strategy:</b> {gCampaignType} using {parsedKeywords.length} active keywords <br />
                              <b>Bidding Ceiling:</b> {gBidStrategy} ($ {gBudget} / day)
                            </p>
                          </div>
                          <button
                            onClick={handleRunGoogleSim}
                            className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg text-xs tracking-wider uppercase transition-all"
                          >
                            🚀 Trigger Virtual Auction Run
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>

              {/* Navigation controls for step */}
              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setGStep(prev => Math.max(1, prev - 1))}
                  disabled={gStep === 1}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs font-bold rounded-xl transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ← Previous Module
                </button>
                <span className="text-[11px] text-zinc-500 font-mono font-bold uppercase">
                  Google Ads Configuration
                </span>
                <button
                  onClick={() => setGStep(prev => Math.min(11, prev + 1))}
                  disabled={gStep === 11}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  Next Module →
                </button>
              </div>

            </div>

            {/* Right Column: Google Real-time Reports Dashboard */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-5">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Metrics Dashboard</h3>
                    <p className="text-[9px] text-zinc-400 font-mono">LIVE CAMPAIGN TELEMETRY</p>
                  </div>
                  <span className={`h-2.5 w-2.5 rounded-full ${gImpressions > 0 ? "bg-emerald-400 animate-pulse" : "bg-zinc-600"}`} />
                </div>

                <div className="space-y-3.5">
                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850">
                    <span className="text-[9px] text-zinc-500 font-mono uppercase block">Total Impressions</span>
                    <span className="text-lg font-black font-mono text-white mt-1 block">
                      {gImpressions.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850">
                    <span className="text-[9px] text-zinc-500 font-mono uppercase block">Virtual Click Volume</span>
                    <span className="text-lg font-black font-mono text-violet-400 mt-1 block">
                      {gClicks.toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Click CTR (%)</span>
                      <span className="text-sm font-bold font-mono text-white mt-0.5 block">
                        {gCtr}%
                      </span>
                    </div>
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Average CPC</span>
                      <span className="text-sm font-bold font-mono text-emerald-400 mt-0.5 block">
                        ${gCpc.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Conversions</span>
                      <span className="text-sm font-bold font-mono text-white mt-0.5 block">
                        {gConversions}
                      </span>
                    </div>
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Cost Per Action</span>
                      <span className="text-sm font-bold font-mono text-rose-400 mt-0.5 block">
                        ${gCpa}
                      </span>
                    </div>
                  </div>

                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">ROAS Return Index</span>
                      <span className="text-md font-bold text-white mt-0.5 block">{gRoas}x</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Quality Score</span>
                      <span className="text-md font-bold text-amber-400 mt-0.5 block">{gQualityScore}/10</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-zinc-950/80 rounded-xl border border-zinc-850/60 text-center text-[10px] text-zinc-500 leading-normal">
                  Values are procedurally updated based on keyword density, matching types, and overall target bidding settings.
                </div>
              </div>
            </div>

          </div>
        )}


        {/* 2. META ADS SIMULATOR WORKSPACE */}
        {activePlatform === "meta" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Submodule Multi-Step Wizard Settings (1 to 10 components) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Steps Progress Indicator */}
              <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[10px] font-mono text-violet-400 uppercase font-bold">
                    Submodule Configuration Steps ({mStep} / 10)
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    SME Meta Ads Core Architecture
                  </span>
                </div>
                <div className="grid grid-cols-10 gap-2">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMStep(idx + 1)}
                      className={`h-2 rounded transition-all ${
                        mStep === idx + 1 
                          ? "bg-violet-500 ring-2 ring-violet-400/30" 
                          : mStep > idx + 1 
                            ? "bg-emerald-500" 
                            : "bg-zinc-800"
                      }`}
                      title={`Step ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Multi-step form content based on mStep */}
              <div className="bg-zinc-900/20 border border-zinc-800 rounded-2xl p-6 space-y-6">
                
                {mStep === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Layers className="h-4 w-4 text-violet-400" />
                      1. Meta Business Portfolio Manager
                    </div>
                    <p className="text-xs text-zinc-400">
                      Meta utilizes Business portfolios to link ad accounts, catalogs, Instagram handles, and conversion pixel events.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Business Manager Portfolio Name</label>
                        <input 
                          type="text" 
                          value={mPortfolioName} 
                          onChange={e => setMPortfolioName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Target Ad Account</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white outline-none">
                            <option>Swanaya Ad Account (ID: 104-582-11)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Facebook page source</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white outline-none">
                            <option>SWANAYA Media Enterprises (Official Page)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Target className="h-4 w-4 text-violet-400" />
                      2. Campaign Objectives Matrix
                    </div>
                    <p className="text-xs text-zinc-400">
                      Determine what your campaign is designed to maximize.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: "Sales", title: "Sales Objective", desc: "Find people likely to purchase your courses, items, or services" },
                        { id: "Leads", title: "Leads Generation", desc: "Collect emails and contacts using custom Instant native forms" },
                        { id: "Traffic", title: "Website Traffic", desc: "Direct massive user volumes to specific external URLs" },
                        { id: "Awareness", title: "Brand Awareness", desc: "Maximize unique reach and boost visual brand recall lift" }
                      ].map(obj => (
                        <button
                          key={obj.id}
                          onClick={() => setMObjective(obj.id)}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            mObjective === obj.id 
                              ? "bg-violet-950/20 border-violet-500 text-white" 
                              : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                          }`}
                        >
                          <h4 className="text-xs font-bold mb-1">{obj.title}</h4>
                          <p className="text-[10px] text-zinc-500 leading-normal">{obj.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {mStep === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Sliders className="h-4 w-4 text-violet-400" />
                      3. Campaign Level Budget & Testing
                    </div>
                    <p className="text-xs text-zinc-400">
                      Configure Advantage+ Campaign Budgeting to dynamically allocate daily spends across high-performing ad sets automatically.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Meta Campaign Identifier</label>
                        <input 
                          type="text" 
                          value={mCampaignName} 
                          onChange={e => setMCampaignName(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>

                      <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-xs font-bold text-white">Advantage+ Campaign Budget Optimization</h4>
                            <p className="text-[10px] text-zinc-500">Machine learning distributes budgets automatically</p>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={mBudgetOpt}
                            onChange={e => setMBudgetOpt(e.target.checked)}
                            className="h-4 w-4 rounded bg-zinc-900 accent-violet-500 cursor-pointer"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div>
                            <label className="block text-[10px] text-zinc-500 mb-1">Daily Cap ($)</label>
                            <input 
                              type="number" 
                              value={mBudget} 
                              onChange={e => setMBudget(Number(e.target.value))}
                              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs text-white outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-zinc-500 mb-1">A/B Testing Splits</label>
                            <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs text-white outline-none">
                              <option>Deactivated</option>
                              <option>Creative Split (Headline A vs B)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 4 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Users className="h-4 w-4 text-violet-400" />
                      4. Ad Set Audience Demographics
                    </div>
                    <p className="text-xs text-zinc-400">
                      Structure detailed interest targeting, demographic age constraints, and lookalike list exclusions.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Detailed Interests & Behaviors targeting</label>
                        <input 
                          type="text" 
                          value={mAudienceInterest} 
                          onChange={e => setMAudienceInterest(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Age Limits</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white">
                            <option>18 - 55+ Years</option>
                            <option>21 - 45 Years</option>
                            <option>25 - 65+ Years</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Genders</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white">
                            <option>All Genders</option>
                            <option>Male</option>
                            <option>Female</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] text-zinc-500 uppercase mb-1">Lookalikes (LAL)</label>
                          <select className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white">
                            <option>None (Core Interests)</option>
                            <option>1% LAL (Past Buyers)</option>
                            <option>5% LAL (Past Buyers)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 5 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Sliders className="h-4 w-4 text-violet-400" />
                      5. Automated Placements Selection
                    </div>
                    <p className="text-xs text-zinc-400">
                      Determine exactly where your visual creatives appear inside Meta's platform network.
                    </p>
                    <div className="space-y-3">
                      <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-white flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-violet-400"></span>
                            Facebook Feed placement
                          </label>
                          <input 
                            type="checkbox" 
                            checked={mPlacementFeed}
                            onChange={e => setMPlacementFeed(e.target.checked)}
                            className="h-4 w-4 rounded accent-violet-500 cursor-pointer"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-white flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-violet-400"></span>
                            Instagram Reels & Stories
                          </label>
                          <input 
                            type="checkbox" 
                            checked={mPlacementReels}
                            onChange={e => setMPlacementReels(e.target.checked)}
                            className="h-4 w-4 rounded accent-violet-500 cursor-pointer"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-white flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-violet-400"></span>
                            Audience Network partner apps
                          </label>
                          <input 
                            type="checkbox" 
                            checked={mPlacementAudience}
                            onChange={e => setMPlacementAudience(e.target.checked)}
                            className="h-4 w-4 rounded accent-violet-500 cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 6 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <FileText className="h-4 w-4 text-violet-400" />
                      6. Creative Formats Studio
                    </div>
                    <p className="text-xs text-zinc-400">
                      Choose single visual layout or multi-image carousel blocks.
                    </p>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        {["Carousel", "Single Image/Video"].map(format => (
                          <button
                            key={format}
                            onClick={() => setMCreativeType(format)}
                            className={`p-4 rounded-xl border text-left transition-all ${
                              mCreativeType === format 
                                ? "bg-violet-950/20 border-violet-500 text-white" 
                                : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                            }`}
                          >
                            <h4 className="text-xs font-bold mb-1">{format}</h4>
                            <p className="text-[10px] text-zinc-500">Standard Meta Ad Format</p>
                          </button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Primary Display Text (Meta Main Copy)</label>
                          <textarea 
                            rows={2}
                            value={mPrimaryText} 
                            onChange={e => setMPrimaryText(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Ad Headline Banner</label>
                          <input 
                            type="text" 
                            value={mHeadline} 
                            onChange={e => setMHeadline(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 7 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Globe className="h-4 w-4 text-violet-400" />
                      7. Meta Pixel Configuration
                    </div>
                    <p className="text-xs text-zinc-400">
                      Configure your local Meta Pixel script tracker to report client-side actions.
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-mono uppercase mb-1">Pixel Identification Code (Pixel ID)</label>
                        <input 
                          type="text" 
                          value={mPixelId} 
                          onChange={e => setMPixelId(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-white focus:border-violet-500 outline-none font-mono"
                        />
                      </div>
                      <div className="p-3.5 bg-zinc-950 border border-zinc-850 rounded-xl">
                        <span className="text-[10px] text-zinc-500 uppercase font-mono block mb-2">Browser base installation script</span>
                        <div className="text-[11px] font-mono text-violet-300 bg-zinc-900 p-2.5 rounded border border-zinc-850">
                          fbq('init', '{mPixelId}');<br />
                          fbq('track', 'PageView');
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 8 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Activity className="h-4 w-4 text-violet-400" />
                      8. Conversion Tracking Events Simulator
                    </div>
                    <p className="text-xs text-zinc-400">
                      Instantly simulate the fire payload of standard conversion metrics on checkout.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { name: "PageView", params: { path: "/home" } },
                        { name: "ViewContent", params: { product_name: "Ads Mastery Suite" } },
                        { name: "AddToCart", params: { value: 150, currency: "USD" } },
                        { name: "Purchase", params: { value: 150, currency: "USD", order_id: "sme_order_110" } }
                      ].map(ev => (
                        <button
                          key={ev.name}
                          onClick={() => triggerPixelEvent(ev.name, ev.params)}
                          className="p-3 bg-zinc-950 border border-zinc-850 hover:border-violet-500 rounded-xl text-center text-xs font-bold text-zinc-300 hover:text-white transition-all cursor-pointer"
                        >
                          ⚡ Fire {ev.name}
                        </button>
                      ))}
                    </div>

                    {/* Live events stream logs */}
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-zinc-500 uppercase">Live Meta Pixel event logs stream</span>
                        <button 
                          onClick={() => setPixelLog([])}
                          className="text-violet-400 hover:underline"
                        >
                          Clear Logs
                        </button>
                      </div>
                      <div className="max-h-32 overflow-y-auto text-[10px] font-mono space-y-1 pr-1 bg-zinc-900/60 p-2.5 rounded border border-zinc-800">
                        {pixelLog.length === 0 ? (
                          <div className="text-zinc-600 text-center py-4 italic">// No events fired yet. Click options above to trigger...</div>
                        ) : (
                          pixelLog.map((log, lidx) => (
                            <div key={lidx} className="text-emerald-400 border-b border-zinc-950/40 pb-1">
                              {log}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {mStep === 9 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <Sliders className="h-4 w-4 text-violet-400" />
                      9. Meta Conversions API (CAPI) Integration
                    </div>
                    <p className="text-xs text-zinc-400">
                      Transmit transactions server-to-server automatically to prevent loss of attribution due to browser ad-blockers.
                    </p>
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          CAPI ENDPOINT CONNECTED
                        </span>
                        <span className="text-zinc-500">API_VERSION: v18.0</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                        Deduplication payload checks are compiled automatically. Meta uses the unique <b className="text-white">event_id</b> identifier parameter shared between browser pixels and cloud backend APIs to isolate duplicate entries.
                      </p>
                    </div>
                  </div>
                )}

                {mStep === 10 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold text-sm">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      10. Live Meta Funnel Run
                    </div>
                    <p className="text-xs text-zinc-400">
                      Launch your virtual Meta Ads campaign and inspect organic flow performance telemetry.
                    </p>
                    
                    <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl flex flex-col items-center justify-center text-center py-8 space-y-4">
                      {isMRunning ? (
                        <div className="space-y-3">
                          <div className="relative w-12 h-12 mx-auto">
                            <div className="absolute inset-0 rounded-full border-4 border-violet-900/30"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-t-violet-400 animate-spin"></div>
                          </div>
                          <p className="text-xs font-mono text-zinc-400">Streaming live Meta Performance reports...</p>
                        </div>
                      ) : (
                        <div className="space-y-4 w-full">
                          <div className="p-4 bg-violet-950/20 border border-violet-800/40 rounded-xl text-left space-y-2">
                            <h4 className="text-xs font-bold text-white">Ad Creative Setup compiled:</h4>
                            <p className="text-[11px] text-zinc-400 leading-normal">
                              <b>Ad Account:</b> {mPortfolioName} <br />
                              <b>Target Placement:</b> Feed/Reels Split <br />
                              <b>Advantage Cap:</b> $ {mBudget} / day
                            </p>
                          </div>
                          <button
                            onClick={handleRunMetaSim}
                            className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-lg text-xs tracking-wider uppercase transition-all"
                          >
                            🚀 Trigger Virtual Meta Auction Run
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>

              {/* Navigation controls for step */}
              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setMStep(prev => Math.max(1, prev - 1))}
                  disabled={mStep === 1}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs font-bold rounded-xl transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  ← Previous Module
                </button>
                <span className="text-[11px] text-zinc-500 font-mono font-bold uppercase">
                  Meta Ads Configuration
                </span>
                <button
                  onClick={() => setMStep(prev => Math.min(10, prev + 1))}
                  disabled={mStep === 10}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  Next Module →
                </button>
              </div>

            </div>

            {/* Right Column: Meta Real-time Reports Dashboard */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 space-y-5">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Meta Metrics Dashboard</h3>
                    <p className="text-[9px] text-zinc-400 font-mono">LIVE CAMPAIGN TELEMETRY</p>
                  </div>
                  <span className={`h-2.5 w-2.5 rounded-full ${mReach > 0 ? "bg-emerald-400 animate-pulse" : "bg-zinc-600"}`} />
                </div>

                <div className="space-y-3.5">
                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850">
                    <span className="text-[9px] text-zinc-500 font-mono uppercase block">Estimated Reach</span>
                    <span className="text-lg font-black font-mono text-white mt-1 block">
                      {mReach.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850">
                    <span className="text-[9px] text-zinc-500 font-mono uppercase block">Total Impressions</span>
                    <span className="text-lg font-black font-mono text-violet-400 mt-1 block">
                      {mImpressions.toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Ad Frequency</span>
                      <span className="text-sm font-bold font-mono text-white mt-0.5 block">
                        {mReach > 0 ? (mImpressions / mReach).toFixed(2) : "0.00"}
                      </span>
                    </div>
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Link Clicks</span>
                      <span className="text-sm font-bold font-mono text-emerald-400 mt-0.5 block">
                        {mClicks.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Conversions</span>
                      <span className="text-sm font-bold font-mono text-white mt-0.5 block">
                        {mConversions}
                      </span>
                    </div>
                    <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Cost Per Result</span>
                      <span className="text-sm font-bold font-mono text-rose-400 mt-0.5 block">
                        ${mCpr}
                      </span>
                    </div>
                  </div>

                  <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-850 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Advantage+ ROAS</span>
                      <span className="text-md font-bold text-white mt-0.5 block">{mRoas}x</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-zinc-500 font-mono uppercase block">Format Setup</span>
                      <span className="text-xs font-bold text-amber-400 mt-0.5 block font-mono">{mCreativeType}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-zinc-950/80 rounded-xl border border-zinc-850/60 text-center text-[10px] text-zinc-500 leading-normal">
                  Calculated dynamically from placement triggers, detailed audience interests, and creative copy parameters.
                </div>
              </div>
            </div>

          </div>
        )}


        {/* 3. SUBMODULE Practice Quiz Checks (1 question each for modules to test students) */}
        {activePlatform === "quizzes" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="text-center space-y-2">
              <span className="px-2.5 py-1 bg-violet-600/10 border border-violet-800 text-violet-400 text-[10px] rounded-full uppercase tracking-widest font-mono">
                Interactive Topic Checks
              </span>
              <h3 className="text-xl font-bold text-white">Submodule Flash Quizzes</h3>
              <p className="text-xs text-zinc-400">
                Quick 1-question concept testers embedded into each curriculum milestone. Answer correctly to verify learning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  id: "g1",
                  title: "Google Match Types Checker",
                  q: "Which keyword notation specifies an Exact Match keyword in Google Ads?",
                  options: ["[keyword]", "\"keyword\"", "-keyword", "+keyword"],
                  ans: 0,
                  desc: "Square brackets specify Exact Match, matching only searches with the exact meaning.",
                  youtubeId: "qLIsT4N9r_A",
                  blogTitle: "Mastering Search Keyword Match Types: The Ultimate Guide",
                  blogContent: [
                    "Search engine marketing is governed by how precisely your keywords align with user intent. Google Ads provides three main match types, each serving a distinct level of target control and campaign volume:",
                    "🔑 Broad Match (Default): Captures search queries containing misspellings, synonyms, related searches, and relevant variations. While it yields maximum exposure, it requires strict Negative Keyword supervision to prevent budget drain on unrelated queries.",
                    "📌 Phrase Match (Syntax: \"keyword\"): Triggers ads only when the user's query matches the exact phrase sequence or matches close variations containing synonyms, but maintains the core meaning of the phrase. Additional words can precede or follow.",
                    "🎯 Exact Match (Syntax: [keyword]): The most precise targeting tool. Your ad is only displayed when the user's query exactly matches the keyword phrase or shares the same immediate semantic intent, filtering out external fluff and maximizing CTR."
                  ]
                },
                {
                  id: "g2",
                  title: "Google Ad Rank Calculation",
                  q: "If two competitors bid identical CPC amounts, what determines whose ad ranks higher?",
                  options: [
                    "Whichever account has higher Quality Score and Asset Relevance",
                    "Whichever company has longer domain name length",
                    "The business located closer to Mountain View California",
                    "Random rotation generated each hour"
                  ],
                  ans: 0,
                  desc: "Quality score and ad assets/context determine rank when bids are equal.",
                  youtubeId: "J3fVp6G60E0",
                  blogTitle: "Demystifying Google Ad Rank & Quality Score Mechanics",
                  blogContent: [
                    "Google Ads runs a continuous, lightning-fast second-price auction for every search query. Ranking is not purely a game of deep pockets; it's decided by Ad Rank.",
                    "📊 The Ad Rank Formula: Ad Rank is calculated using your Max CPC Bid, your Quality Score (Expected CTR, Ad Relevance, and Landing Page Experience), and the contextual thresholds of the search query.",
                    "🌟 Quality Score Breakdown: Expected CTR measures how likely searchers are to click your ad. Ad Relevance assesses if your copy matches the query theme. Landing Page Experience judges the page loading speed, safety, navigation, and content alignment.",
                    "💡 The Bid Discount: Better Quality Scores directly decrease your Actual CPC costs. An advertiser with a $2.00 bid and a 10/10 Quality Score can easily outrank an advertiser with a $5.00 bid and a 3/10 Quality Score."
                  ]
                },
                {
                  id: "m1",
                  title: "Meta Campaign Objectives",
                  q: "Which Meta objective is best suited for building an email database using forms inside Facebook?",
                  options: ["Traffic", "Leads", "Engagement", "Awareness"],
                  ans: 1,
                  desc: "Leads objective unlocks native Instant Forms for fast data capture.",
                  youtubeId: "aP8mO7fXpOk",
                  blogTitle: "Choosing the Optimal Meta Ads Campaign Objective",
                  blogContent: [
                    "Meta's optimization algorithm is incredibly powerful but relies entirely on the directive you feed it. Selecting the correct Campaign Objective dictates who sees your ads and how Meta evaluates success.",
                    "📣 Awareness & Traffic: Awareness maximizes raw impressions and reach, while Traffic focuses purely on landing page link clicks. Use these for content amplification and broad brand visibility.",
                    "🤝 Engagement & Leads: Engagement optimizes for video views, likes, comments, and direct messages. The Leads objective is specifically engineered for high-intent customer acquisition, unlocking Meta's native Instant Forms.",
                    "💰 Sales (Conversions): Built exclusively for e-commerce. Meta targets profiles with high likelihood to trigger a Purchase custom pixel event. This objective is the foundation of scale for DTC and shop brands."
                  ]
                },
                {
                  id: "m2",
                  title: "Meta Advantage+ Strategy",
                  q: "What does Campaign Budget Optimization (Advantage+) do dynamically?",
                  options: [
                    "Distributes daily budget across ad sets based on real-time conversion opportunity",
                    "Raises your product prices on the shop to match bids",
                    "Switches your graphics from videos to carousel files",
                    "Saves ad templates as drafts in local storage"
                  ],
                  ans: 0,
                  desc: "Advantage+ Campaign Budgeting manages distributions to top-performing sets.",
                  youtubeId: "T_8R-GgYgNo",
                  blogTitle: "Advantage+ Campaign Budget Optimization (CBO) Demystified",
                  blogContent: [
                    "Advantage+ represents Meta's artificial intelligence and machine learning layer, transitioning manual audience dials into dynamic, automated campaigns.",
                    "🧠 Dynamic Budget Distribution: With Advantage+ Campaign Budget Optimization (CBO), you set a single master budget at the campaign level. Meta's AI monitors your ad sets in real time, shifting capital instantly to high-converting segments.",
                    "🎨 Advantage+ Creative & Placements: Automatically optimizes images/videos for different formats (Reels, Feed, Stories) and brightens colors or adds music based on individual viewer preferences.",
                    "🛡️ Best Practice: Give the machine learning algorithm ample room to test. Avoid making frequent manual adjustments during the 'Learning Phase' (usually first 50 conversions) to let pixel data stabilize."
                  ]
                }
              ].map(quiz => {
                const isCompletedOnServer = !!userProfile?.quizCompleted?.[quiz.id];
                const isSubmitted = submoduleSubmitted[quiz.id] || isCompletedOnServer;
                const selected = submoduleAnswers[quiz.id] !== undefined 
                  ? submoduleAnswers[quiz.id] 
                  : (isCompletedOnServer ? quiz.ans : undefined);
                const isCorrect = selected === quiz.ans;

                return (
                  <div key={quiz.id} className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-3.5">
                    <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
                      <span className="text-xs font-bold text-white">{quiz.title}</span>
                      {isSubmitted && (
                        <span className={`text-[10px] font-mono font-bold uppercase ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-sans font-medium">{quiz.q}</p>

                    <div className="space-y-2">
                      {quiz.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          disabled={isSubmitted}
                          onClick={() => setSubmoduleAnswers(prev => ({ ...prev, [quiz.id]: optIdx }))}
                          className={`w-full text-left p-2.5 rounded text-xs transition-all flex justify-between items-center border ${
                            selected === optIdx 
                              ? "bg-violet-950/40 border-violet-500 text-white" 
                              : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                          }`}
                        >
                          <span>{opt}</span>
                          {selected === optIdx && <Check className="h-3.5 w-3.5 text-violet-400 shrink-0" />}
                        </button>
                      ))}
                    </div>

                    {!isSubmitted ? (
                      <button
                        onClick={async () => {
                          if (selected !== undefined) {
                            setSubmoduleSubmitted(prev => ({ ...prev, [quiz.id]: true }));
                            try {
                              await fetch("/api/user/quiz", {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ quizId: quiz.id, completed: true })
                              });
                              if (onRefreshProfile) onRefreshProfile();
                            } catch (e) {
                              console.error(e);
                            }
                          }
                        }}
                        className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <div className="space-y-3.5 pt-3.5 border-t border-zinc-850">
                        <div className="text-[10px] text-zinc-400 bg-zinc-950/60 p-3 rounded-lg leading-relaxed border border-zinc-900">
                          <strong className="text-white block mb-1">✓ Correct Explanation:</strong>
                          {quiz.desc}
                        </div>

                        {/* Premium Study Resource Section */}
                        <div className="bg-zinc-950 border border-zinc-850/80 rounded-xl p-3.5 space-y-3">
                          <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                            <span className="text-[11px] font-bold text-violet-400 flex items-center gap-1.5 uppercase tracking-wider font-mono">
                              <BookOpen className="h-3.5 w-3.5" /> Post-Quiz Study Material
                            </span>
                            <span className="text-[8px] bg-violet-500/10 text-violet-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                              Unlocked
                            </span>
                          </div>

                          {/* Resource Switch Tabs */}
                          <div className="grid grid-cols-2 gap-1.5 p-1 bg-zinc-900 rounded-lg">
                            <button
                              onClick={() => setActiveStudyTab(prev => ({ ...prev, [quiz.id]: "video" }))}
                              className={`py-1 rounded text-[9px] font-bold uppercase tracking-wide transition-all flex items-center justify-center gap-1 ${
                                (activeStudyTab[quiz.id] || "video") === "video"
                                  ? "bg-zinc-800 text-white shadow-sm"
                                  : "text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              <Youtube className="h-3 w-3 text-rose-500" />
                              Video Lesson
                            </button>
                            <button
                              onClick={() => setActiveStudyTab(prev => ({ ...prev, [quiz.id]: "reading" }))}
                              className={`py-1 rounded text-[9px] font-bold uppercase tracking-wide transition-all flex items-center justify-center gap-1 ${
                                activeStudyTab[quiz.id] === "reading"
                                  ? "bg-zinc-800 text-white shadow-sm"
                                  : "text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              <FileText className="h-3 w-3 text-indigo-400" />
                              Read Article
                            </button>
                          </div>

                          {/* Tab Content */}
                          {(activeStudyTab[quiz.id] || "video") === "video" ? (
                            <div className="space-y-2">
                              {/* Visual Embed Video Player */}
                              <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-850 bg-zinc-950 shadow-inner group">
                                <iframe
                                  width="100%"
                                  height="100%"
                                  src={`https://www.youtube.com/embed/${quiz.youtubeId}`}
                                  title={quiz.blogTitle}
                                  frameBorder="0"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  allowFullScreen
                                  className="absolute inset-0 w-full h-full"
                                />
                              </div>
                              <div className="flex items-center justify-between text-[9px] text-zinc-500 px-1">
                                <span>Platform Video Tutorial</span>
                                <a 
                                  href={`https://www.youtube.com/watch?v=${quiz.youtubeId}`} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-violet-400 hover:underline flex items-center gap-0.5"
                                >
                                  Open in YouTube ↗
                                </a>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1 select-text scrollbar-thin">
                              <h5 className="text-[11px] font-bold text-white tracking-tight border-b border-zinc-900 pb-1">
                                {quiz.blogTitle}
                              </h5>
                              <div className="space-y-2 text-[10px] text-zinc-400 leading-relaxed">
                                {quiz.blogContent.map((paragraph, pIdx) => {
                                  if (paragraph.startsWith("🔑") || paragraph.startsWith("📌") || paragraph.startsWith("🎯") || paragraph.startsWith("📊") || paragraph.startsWith("🌟") || paragraph.startsWith("💡") || paragraph.startsWith("📣") || paragraph.startsWith("🤝") || paragraph.startsWith("💰") || paragraph.startsWith("🧠") || paragraph.startsWith("🎨") || paragraph.startsWith("🛡️")) {
                                    return (
                                      <div key={pIdx} className="bg-zinc-900/40 p-2 rounded border border-zinc-900 text-zinc-300">
                                        {paragraph}
                                      </div>
                                    );
                                  }
                                  return (
                                    <p key={pIdx} className="font-sans">
                                      {paragraph}
                                    </p>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}


        {/* 4. THE COMPREHENSIVE 60-QUESTION CERTIFICATION CORE EXAM */}
        {activePlatform === "exam" && (
          <div className="space-y-6 max-w-4xl mx-auto">
            
            {/* Exam Intro Block */}
            <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold">
                  Swanaya Certification Portal
                </span>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  SWANAYA Media Premium Marketer Exam
                </h3>
                <p className="text-xs text-zinc-400 leading-normal">
                  Answer <b>exactly 60 questions</b> split into 6 structured curriculum modules. <br />
                  Score <b>70% or higher (42 correct answers)</b> to generate your Graduation Certificate signed by Aadithyan M Menon.
                </p>
              </div>

              {/* Real-time Telemetry Progression Ring */}
              <div className="bg-zinc-950 border border-zinc-800/80 p-4 rounded-xl flex items-center gap-4 shrink-0">
                <div className="text-center font-mono">
                  <span className="text-xs text-zinc-500 block uppercase">Answered</span>
                  <span className="text-lg font-black text-white">{totalQuestionsAnswered} / 60</span>
                </div>
                <div className="h-8 w-px bg-zinc-800"></div>
                <div className="text-center font-mono">
                  <span className="text-xs text-zinc-500 block uppercase">Passing Score</span>
                  <span className="text-lg font-black text-emerald-400">42 PTS</span>
                </div>
              </div>
            </div>

            {/* Exam Segment Horizontal Switcher */}
            <div className="flex border-b border-zinc-800 overflow-x-auto pb-1 gap-2">
              {EXAM_MODULES.map((mod, idx) => {
                const isModSubmitted = examSubmitted[mod.id];
                const answeredInMod = mod.questions.filter((_, qidx) => userExamAnswers[`${mod.id}-${qidx}`] !== undefined).length;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setCurrentExamModuleIndex(idx)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                      currentExamModuleIndex === idx
                        ? "bg-violet-600 text-white"
                        : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <span>Part {mod.id}</span>
                    <span className="text-[10px] bg-zinc-950 text-zinc-400 px-1.5 py-0.5 rounded-full">
                      {answeredInMod} / 10
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Exam Questions Container */}
            <div className="bg-zinc-900/20 border border-zinc-800 rounded-2xl p-6 space-y-8">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <h4 className="text-xs font-black text-violet-400 uppercase tracking-widest font-mono">
                  Module {EXAM_MODULES[currentExamModuleIndex].id}: {EXAM_MODULES[currentExamModuleIndex].title}
                </h4>
                <span className="text-[10px] text-zinc-500 font-mono">10 Multi-Choice Questions</span>
              </div>

              <div className="space-y-8">
                {EXAM_MODULES[currentExamModuleIndex].questions.map((q, qidx) => {
                  const globalKey = `${EXAM_MODULES[currentExamModuleIndex].id}-${qidx}`;
                  const isCompletedOnServer = !!userProfile?.quizCompleted?.[`exam_mod_${EXAM_MODULES[currentExamModuleIndex].id}`];
                  const isSubmitted = examSubmitted[EXAM_MODULES[currentExamModuleIndex].id] || isCompletedOnServer;
                  const selectedVal = userExamAnswers[globalKey] !== undefined 
                    ? userExamAnswers[globalKey] 
                    : (isCompletedOnServer ? q.answer : undefined);
                  const isAnswerCorrect = selectedVal === q.answer;

                  return (
                    <div key={qidx} className="space-y-3.5 pb-6 border-b border-zinc-900/60 last:border-none last:pb-0">
                      <div className="flex gap-2.5 items-start">
                        <span className="h-5 w-5 rounded-full bg-zinc-800 text-zinc-400 flex items-center justify-center text-[10px] font-bold font-mono shrink-0 mt-0.5">
                          {qidx + 1}
                        </span>
                        <h5 className="text-xs font-semibold text-zinc-200 leading-relaxed font-sans">
                          {q.q}
                        </h5>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-7">
                        {q.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            disabled={isSubmitted}
                            onClick={() => setUserExamAnswers(prev => ({ ...prev, [globalKey]: oIdx }))}
                            className={`w-full text-left p-3 rounded-lg text-xs transition-all flex justify-between items-center border ${
                              selectedVal === oIdx
                                ? "bg-violet-950/40 border-violet-500 text-white"
                                : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                            }`}
                          >
                            <span>{opt}</span>
                            {selectedVal === oIdx && <Check className="h-3.5 w-3.5 text-violet-400 shrink-0" />}
                          </button>
                        ))}
                      </div>

                      {isSubmitted && (
                        <div className="pl-7 pt-2.5">
                          <div className={`p-3 rounded-xl text-[10.5px] leading-relaxed font-sans ${
                            isAnswerCorrect ? "bg-emerald-950/20 border border-emerald-900/60 text-emerald-300" : "bg-red-950/20 border border-red-900/60 text-red-300"
                          }`}>
                            <div className="flex items-center gap-1.5 font-bold mb-1">
                              {isAnswerCorrect ? (
                                <span className="flex items-center gap-1">✓ Correct Answer</span>
                              ) : (
                                <span className="flex items-center gap-1">✗ Incorrect Answer (Correct option: {q.options[q.answer]})</span>
                              )}
                            </div>
                            <b>Curriculum Explanation:</b> {q.desc}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Module Grading Action */}
              <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
                <span className="text-[10px] text-zinc-500 font-mono">
                  You must answer all 10 questions before submitting this module.
                </span>
                
                {!examSubmitted[EXAM_MODULES[currentExamModuleIndex].id] && !userProfile?.quizCompleted?.[`exam_mod_${EXAM_MODULES[currentExamModuleIndex].id}`] ? (
                  <button
                    onClick={async () => {
                      // Check if all 10 answered in this module
                      const currentModId = EXAM_MODULES[currentExamModuleIndex].id;
                      const answeredAll = EXAM_MODULES[currentExamModuleIndex].questions.every((_, qidx) => {
                        return userExamAnswers[`${currentModId}-${qidx}`] !== undefined;
                      });
                      if (!answeredAll) {
                        alert("Please answer all 10 questions in this module before submitting for evaluation!");
                        return;
                      }
                      setExamSubmitted(prev => ({ ...prev, [currentModId]: true }));

                      try {
                        await fetch("/api/user/quiz", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ quizId: `exam_mod_${currentModId}`, completed: true })
                        });
                        if (onRefreshProfile) onRefreshProfile();
                      } catch (e) {
                        console.error("Failed to submit exam completion:", e);
                      }
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer border-none"
                  >
                    Grade Module {EXAM_MODULES[currentExamModuleIndex].id} Answers
                  </button>
                ) : (
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 font-sans">
                    <CheckCircle className="h-4 w-4" /> Module Graded Successfully
                  </span>
                )}
              </div>
            </div>

            {/* Certification Generation Block (Unlocked when all 6 modules are submitted) */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 text-center space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                SME Graduation Certificate Authorization
              </h4>
              <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
                Once you have submitted and graded all 6 curriculum modules (60 questions), enter your student name below to issue your graduation credentials live.
              </p>

              <div className="max-w-md mx-auto space-y-3 pt-2">
                <input
                  type="text"
                  value={studentCertName}
                  onChange={e => setStudentCertName(e.target.value)}
                  placeholder="Enter Student Name for Certificate (e.g. Johnathan Doe)"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-center text-white focus:border-violet-500 outline-none font-sans font-semibold uppercase tracking-wider"
                />

                <button
                  onClick={() => {
                    if (!studentCertName.trim()) {
                      alert("Please type your name as you wish it to appear on the certificate.");
                      return;
                    }
                    const submittedAll = EXAM_MODULES.every(mod => examSubmitted[mod.id]);
                    if (!submittedAll) {
                      alert("You must grade all 6 exam modules (60 questions) to authorize the certificate generator!");
                      return;
                    }
                    
                    setIsGeneratingCertificate(true);
                    setTimeout(() => {
                      setIsGeneratingCertificate(false);
                      setShowCertificate(true);
                    }, 1500);
                  }}
                  className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg"
                >
                  {isGeneratingCertificate ? "Generating Certificate Metadata..." : "Authorize & View Digital Certificate"}
                </button>
              </div>

              <div className="flex justify-center gap-6 text-[10px] text-zinc-500 font-mono">
                <span>Total Correct: {totalCorrectAnswers} / 60</span>
                <span>•</span>
                <span>Current Score: {globalExamScorePercent}%</span>
                <span>•</span>
                <span>Passing Mark: 70%</span>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Graduation Certificate Overlay Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setShowCertificate(false)}></div>
          <div className="bg-zinc-950 border-4 border-double border-zinc-800 w-full max-w-3xl rounded-3xl p-8 relative z-10 shadow-2xl space-y-8 max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button 
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Certificate Frame Layout */}
            <div className="border border-zinc-800 rounded-xl p-8 md:p-12 relative overflow-hidden bg-zinc-900/20 text-center space-y-6">
              
              {/* Dynamic Watermark and Borders */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-violet-500/5 via-transparent to-transparent pointer-events-none"></div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-violet-400 tracking-widest uppercase font-bold">
                  SWANAYA MEDIA ENTERPRISES
                </span>
                <p className="text-[9px] text-zinc-500 font-mono">CORPORATE TRAINING PORTAL WORKSPACE</p>
                
                <div className="flex justify-center pt-2">
                  <div className="p-3 bg-violet-600/10 rounded-full text-violet-400 border border-violet-800/30">
                    <ShieldCheck className="h-10 w-10 animate-pulse" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl md:text-3xl font-serif text-white tracking-wide uppercase font-bold">
                  Certificate of Course Completion
                </h2>
                <p className="text-xs text-zinc-400 italic">
                  This academic credential validates that the named scholar has achieved mastery in search match algorithms and pixels tracking models:
                </p>
              </div>

              <div className="py-2">
                <h3 className="text-2xl md:text-3xl font-sans font-black text-violet-400 tracking-widest uppercase border-b-2 border-zinc-800 pb-3 max-w-md mx-auto">
                  {studentCertName}
                </h3>
              </div>

              <div className="space-y-2 max-w-lg mx-auto">
                <p className="text-xs text-zinc-300 leading-relaxed font-sans font-medium">
                  Having finalized exactly <b>60 evaluation questions</b> with an overall cumulative passing telemetry score of <b className="text-emerald-400 font-mono">{globalExamScorePercent}%</b>. Validated on Google Ads Responsive layouts and simulated GTM pixels telemetry.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-zinc-900">
                <div className="text-left font-mono">
                  <span className="text-[8px] text-zinc-500 uppercase block">Verification ID</span>
                  <span className="text-[10px] text-zinc-300 font-bold font-mono">sme-grad-{Math.floor(Math.random() * 90000) + 10000}</span>
                </div>
                <div className="text-right font-sans">
                  <span className="text-[8px] text-zinc-500 uppercase block">Curriculum Director Signature</span>
                  <span className="text-[11px] text-violet-300 font-serif italic block font-bold mt-1">Aadithyan M Menon</span>
                  <p className="text-[8px] text-zinc-500 uppercase mt-0.5">Swanaya Media Enterprises</p>
                </div>
              </div>

            </div>

            <div className="text-center">
              <button
                onClick={() => window.print()}
                className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all"
              >
                Print / Download PDF Certificate
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
