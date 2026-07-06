export interface Chapter {
  title: string;
  points: string[];
  description?: string;
  example?: string;
}

export interface Module {
  title: string;
  objective: string;
  chapters: Chapter[];
  practicalAssignment?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  iconName: "google" | "meta" | "analytics" | "website" | "domain" | "auth";
  modules: Module[];
  capstone?: {
    title: string;
    steps: string[];
    outcomes: string[];
  };
  youtubeUrl?: string;
  labAssignment?: string;
}

export const COURSES_DATA: Course[] = [
  {
    id: "course-google-ads",
    title: "Google Ads Domination Master Course",
    description: "Master digital advertising auctions, campaign planning, GA4 integration, keyword matches, and deep Search & Display network optimization.",
    duration: "8-10 Weeks",
    level: "Beginner to Advanced",
    iconName: "google",
    modules: [
      {
        title: "Module 1: Google Ads Foundation & Strategy",
        objective: "Build a strong understanding of digital advertising, Google Ads, campaign planning, and tracking.",
        chapters: [
          {
            title: "Chapter 1: Introduction to Digital Marketing",
            points: [
              "What is Digital Marketing? Understand digital mediums and online reach channels.",
              "Traditional vs Digital Marketing: Contrast print/TV with real-time analytics & targeting.",
              "Online Customer Journey: Map touchpoints from impression to conversion.",
              "Types of Digital Marketing: SEO, SEM, SMM, Content Marketing, and Affiliate.",
              "Role of Paid Advertising: How sponsored placements instantly solve organic reach limits.",
              "Marketing Funnel (TOFU, MOFU, BOFU): Structuring campaigns across Awareness, Consideration, and Decisions."
            ]
          },
          {
            title: "Chapter 2: Introduction to Google Ads",
            points: [
              "What is Google Ads? The Google self-service advertising network.",
              "Benefits of Google Ads: High commercial intent, keyword targeting, and budget flexibility.",
              "Google Ads Ecosystem: Discover cross-channel formats.",
              "Search Network: Capturing high-intent users looking for solutions.",
              "Display Network: Visual banners targeting audiences on publisher websites.",
              "YouTube Ads: In-stream and in-feed video ads driving deep brand engagement.",
              "Shopping Ads: Dynamic catalog-driven e-commerce listings.",
              "App Campaigns: Multi-channel placements promoting mobile app installs.",
              "Performance Max: Google's unified AI campaign combining all inventory."
            ]
          },
          {
            title: "Chapter 3: Understanding Google Ads Auction",
            points: [
              "How Google Ads Auction Works: Real-time second-price auctions run during query search.",
              "Ad Rank: The mathematical score determining ad position.",
              "Quality Score: Scoring system from 1 to 10 that discounts CPC costs.",
              "Expected CTR: The likelihood that a user will click your ad based on historical performance.",
              "Ad Relevance: How closely your headlines and landing page match the query.",
              "Landing Page Experience: Loading speeds, mobile responsiveness, and clean layout navigation.",
              "Impression Share: Percentage of eligible auctions won."
            ]
          },
          {
            title: "Chapter 4: Google Ads Account Setup",
            points: [
              "Google Account Creation: Linking your business email.",
              "Google Ads Account Creation: Standard vs Smart mode (always choose expert).",
              "Billing Setup: Automatic vs manual billing structures.",
              "Currency Selection: Fixed account currencies (irreversible).",
              "Payment Methods: Credit/debit cards, bank drafts, and backup cards.",
              "MCC (Manager Account): Managing multiple sub-accounts under a central agency parent.",
              "User Access & Permissions: Read-only, Standard, and Administrative access levels."
            ]
          },
          {
            title: "Chapter 5: Google Ads Interface",
            points: [
              "Dashboard Overview: Main performance charts, alerts, and recommendations.",
              "Campaigns Section: Organizing and configuring budgets.",
              "Ad Groups Section: Structuring keywords and copy variations.",
              "Ads & Assets: Managing copy headlines, descriptions, and extensions.",
              "Keywords Section: Adding search terms, negatives, and monitoring search queries.",
              "Audience Manager: Creating remarketing segments and custom affinity groups.",
              "Reports Section: Generating custom tables and pivot analysis.",
              "Recommendations: Automated machine learning optimization scores.",
              "Billing Console: Managing invoices and transaction logs."
            ]
          },
          {
            title: "Chapter 6: Google Analytics 4 Integration",
            points: [
              "What is GA4? Google's event-based user tracking platform.",
              "Linking Google Ads with GA4: Sharing performance and conversion data.",
              "Events: Auto-collected events vs custom parameters.",
              "Conversions: Registering goal-driven events in GA4.",
              "Engagement Metrics: Scroll depths, session engagement rates, and average retention times."
            ]
          },
          {
            title: "Chapter 7: Google Tag Manager",
            points: [
              "GTM Overview: Injecting and editing script containers without developer bottlenecks.",
              "Installing GTM: Injecting head and body wrapper scripts.",
              "Tags: Tracking pixels (Google Ads, Meta Pixel, Analytics).",
              "Triggers: User click rules, scroll percentages, and form submissions.",
              "Variables: Reusable data tags like click-class or transaction currency.",
              "Testing & Debug Mode: Troubleshooting tag triggers in real-time."
            ]
          },
          {
            title: "Chapter 8: Conversion Tracking",
            points: [
              "Purchase Tracking: Passing dynamic order value parameters.",
              "Form Submission Tracking: Capturing client lead completions.",
              "Phone Call Tracking: Sourcing phone clicks back to specific ad campaigns.",
              "WhatsApp Click Tracking: Registering link clicks to WhatsApp support.",
              "Lead Tracking: Tagging micro-conversions in the funnel.",
              "Enhanced Conversions: Encrypting and matching user data to improve attribution."
            ]
          },
          {
            title: "Chapter 9: Campaign Planning",
            points: [
              "Business Goals: Defining clear customer acquisition targets.",
              "KPI Selection: Deciding on target CPA, CPC limits, or target ROAS.",
              "Budget Planning: Allocating test budget and scaling limits.",
              "Competitor Research: Using spy tools and Google Auction Insights.",
              "Audience Planning: Finding client demographics and search intents."
            ]
          }
        ],
        practicalAssignment: "Create a fresh Google Ads account, link GA4, install GTM, set up purchase and lead conversion tags, and draft a structured multi-channel campaign blueprint."
      },
      {
        title: "Module 2: Google Search Ads Mastery",
        objective: "Learn to create high-performing Search campaigns that generate leads and sales.",
        chapters: [
          {
            title: "Chapter 1: Search Campaign Creation",
            points: [
              "Campaign Objective: Sales, Leads, or Website Traffic.",
              "Campaign Types: Selecting 'Search' as the network channel.",
              "Network Settings: Disabling Google Display Network in Search to protect budget.",
              "Budget Configuration: Selecting daily averages and understanding bid pacing rules."
            ]
          },
          {
            title: "Chapter 2: Keyword Research",
            points: [
              "Keyword Planner: Finding average monthly search volume and competitive bids.",
              "Long-tail Keywords: Targeting multi-word niche intents (low competition, high conversion).",
              "Commercial Intent: Distinguishing research terms from buyer terms.",
              "Search Volume & Bid Estimates: Evaluating high vs low range CPC bids."
            ]
          },
          {
            title: "Chapter 3: Keyword Match Types",
            points: [
              "Broad Match: Maximum reach using Google's broad semantic AI matching.",
              "Phrase Match: Restricting matching order using quotes syntax (\x22agency consulting\x22).",
              "Exact Match: Narrow targeting using brackets syntax ([agency consulting]).",
              "Bidding Alignment: Structuring bids based on match precision."
            ]
          },
          {
            title: "Chapter 4: Negative Keywords",
            points: [
              "Why Negatives Matter: Blocking costly and irrelevant click traffic.",
              "Building Lists: Compiling common exclusions like 'free', 'jobs', 'tutorial'.",
              "Search Term Reports: Regularly auditing actual query logs to discover new negatives."
            ]
          },
          {
            title: "Chapter 5: Ad Group Structure",
            points: [
              "Single Theme Ad Groups: Keeping keywords inside the group tightly aligned.",
              "SKAG Strategy: Single Keyword Ad Groups for high-volume high-margin priorities.",
              "Campaign Organization: Segmenting match types or products."
            ]
          },
          {
            title: "Chapter 6: Responsive Search Ads",
            points: [
              "Writing Headlines: Providing up to 15 headlines with keyword variations.",
              "Writing Descriptions: Providing 4 rich descriptions highlighting value propositions.",
              "Pinning Headlines: Controlling exact visual positions (reduces combinations but controls brand)."
            ]
          },
          {
            title: "Chapter 7: Ad Assets (Extensions)",
            points: [
              "Sitelinks: Adding 4+ links to deeper subpages.",
              "Callouts: Bullet-point statements of trust (e.g., '24/7 Support').",
              "Structured Snippets: Highlighting item catalogues, brands, or courses.",
              "Call & Location Extensions: Highlighting contact numbers and map coordinates."
            ]
          },
          {
            title: "Chapter 8: Landing Page Optimization",
            points: [
              "Landing Page Elements: Clear headline, form, benefits, and trust badges.",
              "CTA Design: Above-the-fold call to actions with bright contrast.",
              "Page Speed: Reducing scripts to minimize load bounce rate.",
              "Mobile Optimization: Streamlined scroll grids and rapid checkout."
            ]
          },
          {
            title: "Chapter 9: Bidding Strategies",
            points: [
              "Manual CPC: Maximum granular control over every keyword bid.",
              "Enhanced CPC: Allowing Google to adjust manual bids if a conversion is likely.",
              "Maximize Clicks: Automatically bidding to win maximum absolute traffic volume.",
              "Maximize Conversions: Using core machine learning to secure maximum leads.",
              "Target CPA (tCPA): Seeking conversions at a specified cost per acquisition.",
              "Target ROAS (tROAS): Adjusting bids to hit a specific revenue return percentage."
            ]
          }
        ],
        practicalAssignment: "Research 50 high-intent keywords, group them into single-theme structures, write responsive copy with 15 headlines and 4 descriptions, configure sitelink assets, and launch a search campaign."
      },
      {
        title: "Module 3: Display, YouTube & Performance Max",
        objective: "Master visual advertising, brand placements, and AI-driven multi-channel optimization.",
        chapters: [
          {
            title: "Chapter 1: Google Display Network",
            points: [
              "Display Campaign Setup: Creating visual awareness across millions of partner sites.",
              "Banner Sizes: Standard specifications like 300x250, 728x90, and 300x600.",
              "Responsive Display Ads: Uploading image segments, logos, and letting Google format layouts dynamically.",
              "Placements & Topic Targeting: Excluding spam mobile apps and selecting relevant categories."
            ]
          },
          {
            title: "Chapter 2: Audience Targeting",
            points: [
              "Affinity Audiences: Target users based on long-term lifestyle passions and hobbies.",
              "In-Market Audiences: Target users actively searching to purchase a specific service.",
              "Custom Segments: Building custom cohorts based on keywords they search on Google.",
              "Remarketing Lists: Retargeting previous website visitors to close conversion cycles."
            ]
          },
          {
            title: "Chapter 3: Banner Design",
            points: [
              "Design Principles: Clear focal point, high-contrast headline, and obvious button CTA.",
              "Image Requirements: Maintaining text limits and uploading high-resolution photography.",
              "Branding Consistency: Aligning banner colors with your website."
            ]
          },
          {
            title: "Chapter 4: YouTube Ads",
            points: [
              "Video Campaign Setup: Configured through YouTube channel linking.",
              "Skippable In-stream Ads: Skips after 5 seconds (pay only when users watch 30s or convert).",
              "Non-Skippable Ads: Forced 15-second visual messages.",
              "In-feed Video Ads: Displays as a search or suggestion thumbnail.",
              "Shorts Ads: 9:16 vertical video slots capture mobile content loops."
            ]
          },
          {
            title: "Chapter 5: Video Script Writing",
            points: [
              "The Hook: Grab absolute attention within the first 3 seconds.",
              "The Problem: Present a highly relatable user frustration.",
              "The Solution: Showcase your product/service resolving the frustration.",
              "Call To Action: Clearly state what click action the user must execute."
            ]
          },
          {
            title: "Chapter 6: Performance Max",
            points: [
              "Campaign Creation: Unified AI-driven campaign across Google's entire assets.",
              "Asset Groups: Bundling images, logos, video assets, and text headlines together.",
              "Audience Signals: Providing customer email lists or custom segments to train AI engines."
            ]
          }
        ],
        practicalAssignment: "Build an asset group for a Performance Max campaign containing 5 images, 2 videos, 5 headlines, 5 descriptions, and provide an audience signal based on a high-intent custom segment."
      },
      {
        title: "Module 4: Advanced Optimization & Analytics",
        objective: "Optimize campaigns using deep data and automation to maximize ROI.",
        chapters: [
          {
            title: "Chapter 1: Reading Campaign Reports",
            points: [
              "Key Metrics: Master metrics like CPC, CTR, Cost per Conversion, Conversion Rate, and ROAS.",
              "Dimension Reports: Analyzing hourly peak periods, geographic regions, and search partner channels."
            ]
          },
          {
            title: "Chapter 2: Budget Optimization",
            points: [
              "Shared Budgets: Combining budgets across multiple campaigns to reduce waste.",
              "Scaling Strategies: Increasing profitable budgets by 15-20% weekly to avoid breaking machine learning models."
            ]
          },
          {
            title: "Chapter 3: A/B Testing",
            points: [
              "Drafts & Experiments: Running side-by-side splits (50/50 traffic) to isolate variables.",
              "Headline & Landing Page Testing: Identifying copy combinations that deliver the lowest CPA."
            ]
          },
          {
            title: "Chapter 4: Looker Studio Dashboards",
            points: [
              "Creating Dashboards: Hooking your Google Ads account to Google Looker Studio.",
              "Visual Report Sharing: Presenting real-time ROI maps, conversion metrics, and visual scorecards directly to clients."
            ]
          }
        ],
        practicalAssignment: "Set up a Google Looker Studio client report containing interactive date ranges, search query matrices, CPC lines, and total conversion ROI blocks."
      },
      {
        title: "Module 5: Agency & Freelancing Mastery",
        objective: "Learn to acquire high-paying clients, manage client accounts, and price Google Ads services.",
        chapters: [
          {
            title: "Chapter 1: Client Acquisition & Proposals",
            points: [
              "Prospecting: Spotting local business advertisements with poor copy or broken tracking.",
              "Proposal Writing: Offering structured growth blueprints focused on metrics that matter (CPA/ROAS).",
              "Discovery Calls: Qualifying client budgets and setting realistic performance expectations."
            ]
          },
          {
            title: "Chapter 2: Auditing Client Accounts",
            points: [
              "Audit Checklist: Reviewing search term match types, conversion leaks, and bidding structures.",
              "Reporting Findings: Highlighting immediate ad-spend leaks to secure high-ticket administrative retainers."
            ]
          }
        ],
        practicalAssignment: "Perform a mock campaign audit on a poorly configured Google Ads setup and write a 3-page professional agency proposal."
      }
    ],
    capstone: {
      title: "Google Ads Capstone Project",
      steps: [
        "Select a real or simulated SME business niche.",
        "Perform standard keyword exploration and map out a target Negative Keyword list.",
        "Design responsive ad copy and draft conversion tracking rules via GTM.",
        "Launch a simulated search experiment, monitor search query reports, and optimize bidding algorithms over 14 days."
      ],
      outcomes: [
        "A live search campaign architecture fully optimized for conversion intent.",
        "An active conversion pipeline tracking micro & macro client goals.",
        "A premium client-facing Looker Studio interactive dashboard."
      ]
    }
  },
  {
    id: "course-meta-ecosystem",
    title: "Meta Ecosystem – Complete Course",
    description: "Deep dive into Facebook, Instagram, Messenger, Threads, and WhatsApp business portals. Master Ads Manager, Lookalike targeting, Pixel setups, and Lead Ads.",
    duration: "10-12 Weeks",
    level: "Beginner to Advanced",
    iconName: "meta",
    modules: [
      {
        title: "Module 1: Introduction to Meta Platforms",
        objective: "Understand the core structures, vision, and suite of family apps under the parent company Meta.",
        chapters: [
          {
            title: "Chapter 1: The Meta Business Blueprint",
            points: [
              "The Meta Family of Apps: Cohesive interactions across Facebook, Instagram, Messenger, and Threads.",
              "Rebranding to Meta: The vision of mixed reality, metaverse, and advanced AI automation.",
              "Business Opportunities: Organic reach limits vs target paid acceleration."
            ]
          }
        ]
      },
      {
        title: "Module 2: Business Pages & Organic Strategies",
        objective: "Create optimized corporate pages and build organic engagement funnels.",
        chapters: [
          {
            title: "Chapter 1: Facebook Pages & Communities",
            points: [
              "Page Optimization: Custom SEO titles, clear CTAs, complete catalogs, and review triggers.",
              "Community Groups: Driving high engagement via community groups and rules moderations."
            ]
          },
          {
            title: "Chapter 2: Instagram Growth Mechanics",
            points: [
              "Bio and Profile Branding: Profile layouts, custom links, and CTA highlights.",
              "Content Formats: Bingeable Carousel structures, interactive Stories, and Reels algorithms.",
              "Broadcast Channels: Directly updating core fanbases using voice notes, polls, and updates."
            ]
          }
        ]
      },
      {
        title: "Module 3: WhatsApp Business Portals",
        objective: "Leverage WhatsApp Business to convert leads, manage client communications, and build catalogues.",
        chapters: [
          {
            title: "Chapter 1: Client Communication and Automation",
            points: [
              "WhatsApp Profile: Setting hours of operations, map directories, and greeting automation.",
              "Catalogues: Designing visible collections and setting direct checkout buttons.",
              "Labels: Classifying chats by lead states (New Lead, Paid, Completed, Invoice Sent)."
            ]
          }
        ]
      },
      {
        title: "Module 4: Meta Ads Manager Mastery",
        objective: "Master the structure of Meta Ads Manager, objectives, audience mapping, Pixels, and advanced budget optimization.",
        chapters: [
          {
            title: "Chapter 1: Campaign Objectives & Structure",
            points: [
              "Campaign Hierarchy: Campaign (Objective) -> Ad Set (Targeting/Placements) -> Ad (Creative).",
              "Objectives: Awareness (CPM focus), Traffic (Click focus), Engagement, Leads (Instant Forms), and Sales (Direct Pixel purchases)."
            ]
          },
          {
            title: "Chapter 2: Audience Targeting Mechanics",
            points: [
              "Core Audiences: Narrow targeting by age, precise coordinates, and behavior filters.",
              "Custom Audiences: Building retargeting lists from website traffic, video viewers, or CRM customer lists.",
              "Lookalike Audiences: Scanning 1-10% of standard cohorts to find high-similarity buyers."
            ]
          },
          {
            title: "Chapter 3: Tracking with Pixel & Conversions API",
            points: [
              "Meta Pixel: Code injection, GTM configurations, and event logging.",
              "Conversions API (CAPI): Server-side tracking to resolve ad-block limits.",
              "Standard Events: Purchase, AddToCart, ViewContent, Lead, and custom conversion setups."
            ]
          },
          {
            title: "Chapter 4: Budget Optimization & Creatives",
            points: [
              "ABO vs CBO: Ad Set Budget Optimization vs Campaign Budget Optimization.",
              "Creative Frameworks: Carousels, vertical reels, and single image formats.",
              "Advantage+ Campaigns: Letting Meta AI handle creative combinations, placements, and bid distribution."
            ]
          }
        ]
      }
    ],
    capstone: {
      title: "Meta Marketing Capstone Project",
      steps: [
        "Configure and verify a Meta Pixel on a target platform.",
        "Set up a WhatsApp Business catalog with 3 customized products.",
        "Design vertical Reels creatives and launch a multi-tiered Leads campaign utilizing Facebook Instant Forms."
      ],
      outcomes: [
        "A live lead-generation system routing prospects directly to CRM.",
        "An active lookalike pipeline matching high-intent customers.",
        "Verified pixel telemetry tracking real user conversions."
      ]
    }
  },
  {
    id: "course-analytics-data",
    title: "Analytics & Data (Digital Marketing)",
    description: "Develop a data-first marketing mindset. Master Google Analytics 4 (GA4), GTM Tag setups, UTM tracking codes, and client-ready Looker Studio report designs.",
    duration: "6-8 Weeks",
    level: "Intermediate to Advanced",
    iconName: "analytics",
    modules: [
      {
        title: "Module 1: Foundations of Marketing Analytics",
        objective: "Establish core knowledge around descriptive, predictive, and diagnostic analytics.",
        chapters: [
          {
            title: "Chapter 1: Digital Metrics Framework",
            points: [
              "Traffic Metrics: Users, Engaged Sessions, Landing Pages, and Bounce Rate.",
              "Conversion Metrics: Lead forms, call clicks, shopping carts, and conversions.",
              "ROI Metrics: Calculating exact Return on Ad Spend (ROAS) and Customer Lifetime Value (LTV)."
            ]
          }
        ]
      },
      {
        title: "Module 2: Google Analytics 4 (GA4) Deep Dive",
        objective: "Configure, navigate, and analyze digital web interactions using GA4.",
        chapters: [
          {
            title: "Chapter 1: Event-Based Frameworks",
            points: [
              "Event Model: Moving from pageviews to custom event structures.",
              "Exploration Reports: Creating pathing analyses, cohort reports, and funnel leak charts."
            ]
          }
        ]
      },
      {
        title: "Module 3: Google Tag Manager (GTM) Operations",
        objective: "Build and deploy scalable tracking pixels without technical code editing delays.",
        chapters: [
          {
            title: "Chapter 1: Tags, Triggers & Variables",
            points: [
              "Tags Deployment: Activating GA4 Configuration tags and Meta conversion pixels.",
              "Triggers Mapping: Triggering on specific form successes, scroll points, and element visibility."
            ]
          }
        ]
      },
      {
        title: "Module 4: UTM & Attribution Strategies",
        objective: "Learn to trace exactly where every dollar of revenue originates.",
        chapters: [
          {
            title: "Chapter 1: UTM Parameters and Models",
            points: [
              "UTM Building: Constructing links with Source, Medium, Campaign, and Content parameters.",
              "Attribution Models: First Click vs Last Click vs Time Decay vs Data-Driven AI models."
            ]
          }
        ]
      }
    ],
    capstone: {
      title: "Data Visualization Capstone Project",
      steps: [
        "Integrate GA4 and GTM inside an active web property.",
        "Draft and publish custom events tracking outbound link clicks and scrolls.",
        "Design a beautiful, high-contrast, multi-page marketing report in Looker Studio incorporating interactive filters."
      ],
      outcomes: [
        "GTM tag structures deployed with zero javascript errors.",
        "An active GA4 telemetry stream collecting custom conversions.",
        "An interactive Looker Studio dashboard ready for client deployment."
      ]
    }
  },
  {
    id: "course-website-builder",
    title: "Website Builder Sandbox Masterclass",
    description: "Learn custom visual site construction, modular content sections, fast loading responsive grids, and semantic SEO tag integrations within SWANAYA's visual web sandbox.",
    duration: "4 Weeks",
    level: "Beginner to Intermediate",
    iconName: "website",
    modules: [
      {
        title: "Module 1: Visual Design Principles & Block Grids",
        objective: "Understand spacing, font selection hierarchy, visual consistency, and block-based web layouts.",
        chapters: [
          {
            title: "Chapter 1: Modular Blocks Structure",
            points: [
              "Visual Elements: Understanding hero sections, features grids, and call-to-actions.",
              "Typography Alignment: Pairing display headings with readable body copy styles.",
              "Responsive Constraints: Customizing widths and margins for mobile screens."
            ]
          }
        ],
        practicalAssignment: "Build an elegant, high-contrast, multi-section web layout inside the Website Builder Sandbox."
      }
    ],
    capstone: {
      title: "Visual Website Builder Capstone",
      steps: [
        "Design a custom visual layout containing at least 4 modular block sections.",
        "Verify fluid grid scaling across both mobile and wide desktop viewpoints.",
        "Add localized SEO meta titles and descriptions targeting active training keywords."
      ],
      outcomes: [
        "A fully responsive visual website blueprint.",
        "Custom semantic keywords successfully integrated into the HTML metadata.",
        "Eligible status for domain mapping and search console crawler indexing."
      ]
    }
  },
  {
    id: "course-domain-registry",
    title: "Domain Registry & DNS Infrastructure",
    description: "Master domain registration systems and DNS zones. Configure custom TLD mapping, Nameservers, A Records, CNAMEs, and MX routing paths.",
    duration: "4 Weeks",
    level: "Intermediate",
    iconName: "domain",
    modules: [
      {
        title: "Module 1: DNS Zone Files & Records Architecture",
        objective: "Configure DNS records to correctly resolve web requests to back-end container hosts.",
        chapters: [
          {
            title: "Chapter 1: The Domain Name System",
            points: [
              "TLD Registries: How ICANN delegates domain suffixes and registers ownership.",
              "DNS Records: Standardizing A records, CNAME aliases, and TXT site verification hashes.",
              "Nameserver Resolution: Tracking TTL parameters and monitoring global DNS propagation times."
            ]
          }
        ],
        practicalAssignment: "Register a practice domain and map matching A records pointing to your Sandbox container."
      }
    ],
    capstone: {
      title: "DNS Zone Mapping Capstone",
      steps: [
        "Register a custom domain suffix within the Domain Registry sandbox.",
        "Map standard A and CNAME records pointing to your active web host.",
        "Deploy MX server coordinates to route mail queries without leaks."
      ],
      outcomes: [
        "Verified custom domain mapped with 100% DNS record health.",
        "Functional CNAME redirect rules active across subdomains.",
        "Propagation checks cleared for search engine crawler eligibility."
      ]
    }
  },
  {
    id: "course-auth-registration",
    title: "Secure Identity & Registration Gate",
    description: "Build robust authentication pathways. Implement registration panels, password safety checks, token-based session persistence, and secure route barriers.",
    duration: "4 Weeks",
    level: "Intermediate to Advanced",
    iconName: "auth",
    modules: [
      {
        title: "Module 1: Authentication Logic & Gating Flow",
        objective: "Construct secure registration forms, validate password parameters, and bar unauthorized sessions.",
        chapters: [
          {
            title: "Chapter 1: Identity & Session Lifecycle",
            points: [
              "Registration Inputs: Collecting, sanitizing, and validating student registration forms.",
              "Encryption & Salting: Standard practices for hashing user passwords securely.",
              "Session Tokens: Using JWTs and cookies to verify identity across server requests."
            ]
          }
        ],
        practicalAssignment: "Build an interactive student registration form with custom password strength parameters."
      }
    ],
    capstone: {
      title: "Secure Gate Deployment Capstone",
      steps: [
        "Design a functional student registration and security gate with login fields.",
        "Apply standard alphanumeric constraints and MFA simulation rules.",
        "Restrict access to premium courses until valid credentials verify on-screen."
      ],
      outcomes: [
        "Clean, validated user registration workflow with zero session leaks.",
        "Alphanumeric password strength checks operating on all inputs.",
        "Securely gated premium curriculum sections utilizing session state."
      ]
    }
  }
];

export function getChapterDetails(courseId: string, moduleTitle: string, chapter: Chapter) {
  // Use explicit values if they exist
  if (chapter.description && chapter.example) {
    return {
      description: chapter.description,
      example: chapter.example
    };
  }

  let description = "";
  let example = "";
  const title = chapter.title.toLowerCase();

  if (courseId === "course-google-ads") {
    if (title.includes("digital marketing")) {
      description = "Digital marketing leverages internet-connected devices and web browsers to deliver highly targeted commercial communications. Unlike legacy offline print, radio, and television, digital marketing introduces closed-loop attribution models, permitting advertisers to track a prospect's complete journey from the initial ad click to final invoice payment in real time.";
      example = "A local plumbing service shifts 80% of its budget from local yellow pages directory printing to Google Local Services Search Ads. They implement UTM tag parameters on click targets, allowing their desk receptionists to instantly log which customer calls originated from specific active ad groups. Within 30 days, cost-per-acquisition is slashed by 45%.";
    } else if (title.includes("auction") || title.includes("quality score")) {
      description = "The Google Ads auction runs dynamically every single time a search query is submitted. Google determines which ads to display and their exact positioning by calculating Ad Rank, a mathematical product of your maximum CPC bid, real-time Quality Score (expected CTR, ad relevance, and landing page quality), and ad asset extensions. This ensures that the highest-bidding ad does not always win the top position if its relevance is poor, keeping search results highly relevant to users.";
      example = "A premium boutique shoe brand bids $2.50 maximum CPC with a perfect Quality Score of 10/10 (highly optimized ad copy, fast load speed). A competitor bids $4.00 maximum CPC with a poor Quality Score of 4/10. Google calculates Ad Rank scores and places the boutique brand in the absolute top position at an actual cost-per-click of only $1.70, while the competitor is pushed to a lower position and pays their full $4.00 bid.";
    } else if (title.includes("keyword research") || title.includes("match types")) {
      description = "Keyword strategy is the architecture of search intent. It segment queries into Broad Match (high volume, low precision), Phrase Match (controlled variations in quotes), and Exact Match (absolute precision in brackets). Aligning keyword choices with deep buyer intent avoids spending budget on informational queries and focuses budget strictly on commercial-intent and transactional terms.";
      example = "An enterprise SaaS platform targeting HR managers bids on [hr software for enterprise] using Exact Match to capture decision-makers ready to purchase. They simultaneously run broad match on 'employee onboarding best practices' with a separate low-bid campaign to capture top-of-funnel leads, routing them to a free checklist download page rather than a high-friction sales page.";
    } else if (title.includes("negative")) {
      description = "Negative keywords act as the primary defense shield against budget waste in search campaigns. By defining negative keywords, you instruct Google's crawler to immediately exclude your ads from matching search queries that contain those terms. This is particularly vital when using Broad or Phrase match types where semantic variations can trigger ads for irrelevant or low-intent queries.";
      example = "A high-end luxury real estate agency bidding on 'homes for sale in Miami' adds a comprehensive negative keyword list containing terms like 'free', 'cheap', 'rent', 'hud', 'jobs', 'foreclosure', and 'repairs'. This prevents their premium luxury search ads from displaying to users looking for budget apartments or employment, saving thousands of dollars in wasted click spend.";
    } else if (title.includes("bidding strategies") || title.includes("bidding")) {
      description = "Modern bidding has transitioned from manual click pacing to AI-driven Smart Bidding. Google utilizes millions of contextual signals—such as user device, browser, location, time-of-day, and historic browser search history—to automatically adjust bids in real-time. Bidding models include Maximize Conversions (volume-focused), Target CPA (cost-controlled), and Target ROAS (return-on-investment focused).";
      example = "An e-commerce store with a target profit margin of 40% implements a Target ROAS (tROAS) bidding strategy set at 350%. Google's bidding algorithm automatically analyzes browser telemetry and increases bids for high-income metropolitan shoppers during evening hours while suppressing bids during working hours, stabilizing the average return at 355% over a 30-day run.";
    } else if (title.includes("conversion tracking") || title.includes("conversion")) {
      description = "Conversion tracking maps user clicks to high-value actions such as lead form completions, checkout transitions, and calls. By setting up conversion values, you feed direct telemetry back to the bidding algorithm, enabling automatic ad optimization for sales volume rather than generic traffic volumes.";
      example = "A private dental clinic installs call-conversion tracking. Every phone call from ads lasting longer than 60 seconds is counted as a conversion. The system automatically shifts daily budget away from generic keywords like 'dentist reviews' to transactional keywords like 'emergency wisdom tooth extraction'.";
    } else if (title.includes("tag manager") || title.includes("gtm")) {
      description = "Google Tag Manager separates analytics configuration from physical codebase deployments. It utilizes a centralized data layer and tags container, enabling rapid, non-technical creation of trigger parameters based on scroll depth, form success, or button interaction.";
      example = "A news publication deploys GTM to track article depth. They configure a trigger that fires when scroll distance hits 50% and 90%. GA4 registers these parameters automatically, identifying which editors produce the most engaging long-form materials.";
    } else if (title.includes("landing page")) {
      description = "Landing page optimization converts raw traffic to customers. It demands fast loading speeds, mobile-first design, trust signals like user testimonials, and a prominent call-to-action above the fold to minimize bounce-rate leaks.";
      example = "An auto-insurance broker redesigns their sign-up form from a single long page of 20 fields to a multi-step interactive wizard of 4 fields per step. The layout changes boost their conversion rate from 2.1% to 8.4% instantly.";
    } else {
      description = `This chapter details critical configurations in the Google Ads ecosystem. Understanding how to structure, monitor, and refine these parameters allows digital marketers to capture high-intent commercial traffic, optimize Quality Scores, and maximize the efficiency of every ad dollar spent.`;
      example = `Real-World Setup: A B2B consultancy configures this lesson's exact steps to run a targeted campaign. By aligning ad copy directly with search intent and filtering out broad irrelevant queries, they secure a steady stream of highly qualified commercial leads at a stable target acquisition cost.`;
    }
  } else if (courseId === "course-meta-ecosystem") {
    if (title.includes("pixel") || title.includes("conversions api")) {
      description = "The Meta Pixel and Conversions API (CAPI) form the bedrock of Meta tracking. While the pixel is a client-side browser script susceptible to adblockers and cookie restrictions, the Conversions API is a direct server-to-server connection. Combining both methods allows advertisers to match offline events, combat web-browser tracking limitations, and build accurate custom audiences for retargeting.";
      example = "An online cosmetics Shopify store implements dual tracking: Meta browser pixel plus server-side Conversions API. When a user checks out, Shopify sends a duplicate transaction event containing hashed email data directly from its server to Meta. Meta deduplicates the event, scoring a 9.8/10 Event Quality Match, enabling highly precise Lookalike Audience generation.";
    } else if (title.includes("audience") || title.includes("targeting") || title.includes("lookalike")) {
      description = "Meta's core strength is interest and behavioral targeting, combined with powerful lookalike modeling. Lookalike Audiences leverage Meta's deep machine learning to analyze your existing customer base (source seeds) and find millions of users who exhibit near-identical behavioral patterns, scroll habits, and purchase interests.";
      example = "A subscription box service uploads a list of their top 1,000 active, high-LTV subscribers as a seed list. They generate a 1% Lookalike Audience in the United States, targeting approximately 2.4 million closely matched profiles. Launching a lifestyle video ad to this lookalike cohort yields an immediate 3.2x return on ad spend (ROAS).";
    } else if (title.includes("whatsapp") || title.includes("messenger") || title.includes("threads")) {
      description = "Meta's messaging ecosystem (WhatsApp Business and Messenger) allows brands to build conversational commerce funnels. This shifts customer journeys from high-friction landing pages to familiar, instant interactive messaging environments. By utilizing automated chatbots, personalized catalogs, and instant reply macros, brands can capture leads and close sales in real time.";
      example = "A regional educational center runs Meta Lead Ads that direct users to open a WhatsApp conversation. Upon clicking the ad, a pre-written WhatsApp template opens on the user's phone saying: 'Hi, I'm interested in the autumn digital marketing bootcamp.' An automated WhatsApp Business bot immediately replies with course details and a payment link, increasing enrollment by 60%.";
    } else if (title.includes("budget") || title.includes("abo") || title.includes("cbo")) {
      description = "Campaign Budget Optimization (CBO) uses Meta's machine learning engine to dynamically distribute budget across active ad sets. This ensures your budget flows automatically to ad sets delivering the lowest-cost conversions, reducing campaign fatigue and manual oversight bottlenecks.";
      example = "A gym franchise runs CBO with three target segments: local residents, fitness enthusiasts, and weightloss audiences. Rather than capping budget at the adset level, the algorithm automatically funnels 70% of the daily budget to the weightloss audience on days when conversion prices drop, slashing lead costs.";
    } else {
      description = `This chapter outlines critical architectures within the Meta Family of Apps. By mastering these ad sets, creative configurations, and pixel events, you learn to target users based on lifestyle demographics, interest clusters, and behavioral tracking trends to drive high-margin social conversions.`;
      example = `Case Study: A direct-to-consumer apparel start-up deploys these exact ad creative guidelines, utilizing dynamic re-engagement sets and video Reels. They successfully scale daily order volume from 10 to 120 orders while keeping acquisition costs under $18 per customer.`;
    }
  } else if (courseId === "course-analytics-data") {
    if (title.includes("ga4") || title.includes("event-based")) {
      description = "Google Analytics 4 (GA4) represents a paradigm shift from traditional session-and-pageview tracking to an event-based measurement model. In GA4, every interaction (page view, button click, video view, scroll) is logged as an independent event with its own set of descriptive parameters. This provides a unified view of user behavior across websites and mobile apps, offering deep exploration and pathing analyses.";
      example = "An educational portal tracks student engagement by setting up custom event logging in GA4. Rather than just recording page loads, they track 'lesson_completed', 'video_watched_75%', and 'quiz_submitted' as custom events. They use the GA4 Funnel Exploration tool to pinpoint exactly which module has the highest drop-off rate, optimizing that specific content.";
    } else if (title.includes("gtm") || title.includes("tag manager")) {
      description = "Google Tag Manager (GTM) is a secure, tag-management system that allows marketers to deploy and update tracking pixels (GA4, Google Ads, Meta Pixel, Hotjar) without editing website source code. This eliminates the dependency on web developer release cycles, allowing for rapid tags, triggers, and variables deployments directly from a central web console.";
      example = "A lead generation website wants to track when users click on their phone number. Inside GTM, they create a trigger configured to fire when a click occurs on URLs starting with 'tel:'. They link this trigger to a GA4 Event Tag called 'phone_click'. They publish the container, and within 5 minutes, phone call interactions are successfully logged in GA4.";
    } else if (title.includes("utm") || title.includes("attribution")) {
      description = "UTM parameters are query tags appended to destination URLs to track the exact source, medium, campaign, and content of inbound web traffic. Combined with attribution models—which define how credit for a conversion is distributed among multiple touchpoints—UTM tracking ensures that multi-touch customer journeys are accurately mapped to high-performing traffic channels.";
      example = "A software firm runs a multi-channel summer promotion. They publish a link to a landing page on LinkedIn, Facebook, and via email. By adding specific UTM parameters (e.g., utm_source=linkedin&utm_medium=organic_social&utm_campaign=summer_promo), they can view their GA4 Acquisition report and see that while email drove the most traffic, LinkedIn organic posts drove the highest quality leads.";
    } else {
      description = `This chapter explores the analytics workflows of digital marketing. Mastering these tag deployments, metric definitions, and conversion parameter configurations ensures that every marketing decision is backed by high-quality, verified data and clear multi-channel attribution.`;
      example = `Practical Setup: An enterprise e-commerce platform integrates GTM variables to pass purchase details directly to GA4. They construct a real-time analytics loop that tracks average basket values and identifies traffic bottlenecks, boosting conversion rates by 18%.`;
    }
  } else {
    description = `Deep conceptual breakdown of digital analytics and campaign operations. This curriculum guides you through the technical setups, standard metrics, and strategic parameters required to manage professional corporate marketing infrastructures.`;
    example = `Operational Example: A marketing team implements this exact lesson architecture to build a secure, stable, and highly performant campaign framework, ensuring absolute reporting accuracy and steady scaling limits.`;
  }

  return {
    description,
    example
  };
}

