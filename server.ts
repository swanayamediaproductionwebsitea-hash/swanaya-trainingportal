import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI Website generation will fall back to rich template rendering.");
}

// In-Memory Database for Sites, Domains, and Search Console Stats
interface DNSRecord {
  type: "A" | "CNAME" | "MX" | "TXT";
  name: string;
  value: string;
  ttl: number;
}

interface StatPoint {
  date: string;
  impressions: number;
  clicks: number;
  position: number;
  ctr: number;
}

interface KeywordRanking {
  keyword: string;
  impressions: number;
  clicks: number;
  position: number;
}

interface Site {
  id: string;
  name: string;
  niche: string;
  description: string;
  domain: string | null;
  status: "draft" | "active";
  indexing: boolean;
  html: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  dnsRecords: DNSRecord[];
  stats: StatPoint[];
  keywordRankings: KeywordRanking[];
  createdAt: string;
}

// Pre-populate with some realistic mock sites to demonstrate the dashboard instantly
const initialSites: Site[] = [
  {
    id: "site-swanya-ads",
    name: "Swanaya Ads Trainer",
    niche: "Ad Education",
    description: "An elite training portal by SWANAYA MEDIA ENTERPRISES.",
    domain: "swanaya.agency",
    status: "active",
    indexing: true,
    html: `
      <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans">
        <header class="p-6 border-b border-slate-800 flex justify-between items-center">
          <div class="text-xl font-bold tracking-tight text-violet-400">SWANAYA MEDIA ENTERPRISES</div>
          <nav class="flex gap-4 text-sm text-slate-400">
            <a href="#" class="hover:text-white">Features</a>
            <a href="#" class="hover:text-white">Pricing</a>
            <a href="#" class="hover:text-white">Contact</a>
          </nav>
        </header>
        <main class="flex-1 max-w-4xl mx-auto px-6 py-16 text-center flex flex-col justify-center items-center">
          <span class="px-3 py-1 bg-violet-950/50 border border-violet-800 rounded-full text-xs text-violet-300 font-medium mb-6">Innovate • Inspire • Excel</span>
          <h1 class="text-5xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">
            Master the Art of Digital Advertising
          </h1>
          <p class="text-lg text-slate-400 max-w-xl mb-8">
            Learn high-conversion bidding algorithms, semantic keyword grouping, and advanced attribution modeling from SWANAYA MEDIA ENTERPRISES experts.
          </p>
          <div class="flex gap-4">
            <button class="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-semibold transition-all">Start Your Training</button>
            <button class="px-6 py-3 border border-slate-800 hover:bg-slate-900 rounded-lg font-semibold transition-all">View Curriculum</button>
          </div>
        </main>
        <footer class="p-6 border-t border-slate-900 text-center text-xs text-slate-600">
          © 2026 SWANAYA MEDIA ENTERPRISES. All rights reserved.
        </footer>
      </div>
    `,
    tagline: "Precision-engineered training for Google & Meta Ads",
    seoTitle: "Swanaya Ads Trainer | Master Digital Advertising & Media Buying",
    seoDescription: "Unlock expert-grade training in Google Ads and Meta Ads. Learn keywords, smart bidding, analytics setup, and performance scaling from professional marketers at SWANAYA MEDIA ENTERPRISES.",
    keywords: ["ads trainer", "google ads course", "meta ads training", "media buying academy", "digital marketing training"],
    dnsRecords: [
      { type: "A", name: "@", value: "76.76.21.21", ttl: 3600 },
      { type: "CNAME", name: "www", value: "swanaya.agency", ttl: 3600 },
      { type: "MX", name: "@", value: "mail.swanaya.agency", ttl: 14400 }
    ],
    stats: [
      { date: "2026-06-28", impressions: 1250, clicks: 120, position: 4.2, ctr: 9.6 },
      { date: "2026-06-29", impressions: 1480, clicks: 154, position: 3.9, ctr: 10.4 },
      { date: "2026-06-30", impressions: 1390, clicks: 135, position: 4.1, ctr: 9.7 },
      { date: "2026-07-01", impressions: 1650, clicks: 182, position: 3.5, ctr: 11.0 },
      { date: "2026-07-02", impressions: 1890, clicks: 215, position: 3.2, ctr: 11.3 },
      { date: "2026-07-03", impressions: 2100, clicks: 254, position: 2.8, ctr: 12.1 },
      { date: "2026-07-04", impressions: 2450, clicks: 310, position: 2.4, ctr: 12.6 }
    ],
    keywordRankings: [
      { keyword: "ads trainer", impressions: 850, clicks: 164, position: 1.2 },
      { keyword: "google ads course", impressions: 1200, clicks: 88, position: 3.5 },
      { keyword: "meta ads training", impressions: 950, clicks: 65, position: 2.9 },
      { keyword: "media buying academy", impressions: 450, clicks: 18, position: 4.8 },
      { keyword: "digital marketing training", impressions: 3200, clicks: 22, position: 8.4 }
    ],
    createdAt: "2026-06-20T12:00:00.000Z"
  }
];

let sites: Site[] = [...initialSites];

// Domain extension pricing & simulation
const DOMAIN_PRICES: Record<string, string> = {
  ".com": "$11.99/yr",
  ".net": "$12.99/yr",
  ".org": "$13.99/yr",
  ".dev": "$14.99/yr",
  ".ai": "$59.99/yr",
  ".co": "$24.99/yr",
  ".agency": "$19.99/yr"
};

// API routes FIRST
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV });
});

// GET list of sites
app.get("/api/sites", (req, res) => {
  res.json({ sites });
});

// --- SWANAYA CORE USER & VIRTUAL BANKING SYSTEM ---
interface BankTransaction {
  id: string;
  type: "deposit" | "withdrawal" | "loan_disbursement" | "loan_repayment" | "conversion" | "ads_spend" | "ads_revenue";
  amount: number;
  currency: string;
  date: string;
  desc: string;
}

interface BankLoan {
  id: string;
  amount: number;
  rate: number;
  dueDate: string;
  desc: string;
  status: "active" | "paid";
}

interface UserProfile {
  id: string;
  username: string;
  name: string;
  email: string;
  quizCompleted: Record<string, boolean>;
  walletBalance: number;
  loans: BankLoan[];
  transactions: BankTransaction[];
  enrolledTracks?: string[];
  allocatedBudgets?: Record<string, number>;
}

let activeUser: UserProfile = {
  id: "user-default",
  username: "student",
  name: "John Doe (Demo Student)",
  email: "john@agency.com",
  quizCompleted: {},
  walletBalance: 25000, // starting grant dollars
  loans: [],
  transactions: [
    {
      id: "tx-init",
      type: "deposit",
      amount: 25000,
      currency: "USD",
      date: new Date().toISOString().split("T")[0],
      desc: "Initial SWANAYA Agency Setup Grant"
    }
  ],
  enrolledTracks: ["google-ads"],
  allocatedBudgets: {}
};

// GET current user profile
app.get("/api/user/profile", (req, res) => {
  res.json(activeUser);
});

// POST to update user profile (login/register/enrollment)
app.post("/api/user/profile", (req, res) => {
  const { username, name, email, enrolledTracks } = req.body;
  if (username !== undefined) activeUser.username = username;
  if (name !== undefined) activeUser.name = name;
  if (email !== undefined) activeUser.email = email;
  if (enrolledTracks !== undefined) activeUser.enrolledTracks = enrolledTracks;
  res.json({ success: true, user: activeUser });
});

// POST to submit quiz completion status
app.post("/api/user/quiz", (req, res) => {
  const { quizId, completed } = req.body;
  if (!quizId) {
    return res.status(400).json({ error: "Quiz ID is required" });
  }
  
  activeUser.quizCompleted[quizId] = !!completed;
  res.json({ success: true, quizCompleted: activeUser.quizCompleted });
});

// POST to record general bank transactions (deposit / withdrawal / conversion / spend)
app.post("/api/user/bank/transaction", (req, res) => {
  const { type, amount, currency, desc } = req.body;
  
  if (!type || amount === undefined || !currency) {
    return res.status(400).json({ error: "Type, amount, and currency are required." });
  }

  const numericAmount = Number(amount);
  if (isNaN(numericAmount) || numericAmount < 0) {
    return res.status(400).json({ error: "Amount must be a valid positive number." });
  }

  // Adjust balance
  if (type === "deposit" || type === "ads_revenue") {
    activeUser.walletBalance += numericAmount;
  } else if (type === "withdrawal" || type === "ads_spend") {
    if (activeUser.walletBalance < numericAmount) {
      return res.status(400).json({ error: "Insufficient funds in virtual agency wallet." });
    }
    activeUser.walletBalance -= numericAmount;
  } else if (type === "conversion") {
    // simulated conversion does not alter core USD balance unless specified. For training simulation, we log it
    // let's assume we spent USD to get other currency, e.g. converting 1000 USD
    if (activeUser.walletBalance < numericAmount) {
      return res.status(400).json({ error: "Insufficient funds to perform currency conversion." });
    }
    activeUser.walletBalance -= numericAmount;
  }

  const transaction: BankTransaction = {
    id: `tx-${Date.now()}`,
    type,
    amount: numericAmount,
    currency,
    date: new Date().toISOString().split("T")[0],
    desc: desc || `Virtual ${type} transaction`
  };

  activeUser.transactions.unshift(transaction);
  res.json({ success: true, walletBalance: activeUser.walletBalance, transactions: activeUser.transactions });
});

// POST to request a business/advertising credit loan
app.post("/api/user/bank/loan/request", (req, res) => {
  const { amount, rate, desc } = req.body;

  const numericAmount = Number(amount);
  if (!numericAmount || isNaN(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ error: "Loan amount must be a positive number." });
  }

  // Cap loans to maintain training realism
  if (numericAmount > 100000) {
    return res.status(400).json({ error: "Maximum advertising loan amount from SWANAYA Allied Bank is $100,000." });
  }

  const interestRate = Number(rate) || 5; // default 5%
  const today = new Date();
  const nextMonth = new Date(today.setMonth(today.getMonth() + 1));
  const dueDateStr = nextMonth.toISOString().split("T")[0];

  const newLoan: BankLoan = {
    id: `loan-${Date.now()}`,
    amount: numericAmount,
    rate: interestRate,
    dueDate: dueDateStr,
    desc: desc || "Sandbox Campaign Advertising Credit Loan",
    status: "active"
  };

  activeUser.loans.push(newLoan);
  
  // Add funds to wallet balance
  activeUser.walletBalance += numericAmount;

  // Record transaction
  const transaction: BankTransaction = {
    id: `tx-${Date.now()}`,
    type: "loan_disbursement",
    amount: numericAmount,
    currency: "USD",
    date: new Date().toISOString().split("T")[0],
    desc: `Disbursed loan: ${newLoan.desc} (${interestRate}% interest)`
  };

  activeUser.transactions.unshift(transaction);
  res.json({ success: true, walletBalance: activeUser.walletBalance, loans: activeUser.loans, transactions: activeUser.transactions });
});

// POST to repay a business loan
app.post("/api/user/bank/loan/repay", (req, res) => {
  const { loanId } = req.body;
  if (!loanId) {
    return res.status(400).json({ error: "Loan ID is required to process repayment." });
  }

  const loanIndex = activeUser.loans.findIndex(l => l.id === loanId && l.status === "active");
  if (loanIndex === -1) {
    return res.status(404).json({ error: "Active loan not found." });
  }

  const loan = activeUser.loans[loanIndex];
  const interest = loan.amount * (loan.rate / 100);
  const totalRepayment = loan.amount + interest;

  if (activeUser.walletBalance < totalRepayment) {
    return res.status(400).json({ 
      error: `Insufficient virtual funds. Total repayment is $${totalRepayment.toLocaleString()} ($${loan.amount.toLocaleString()} principal + $${interest.toLocaleString()} interest).` 
    });
  }

  activeUser.walletBalance -= totalRepayment;
  activeUser.loans[loanIndex].status = "paid";

  // Record transaction
  const transaction: BankTransaction = {
    id: `tx-${Date.now()}`,
    type: "loan_repayment",
    amount: totalRepayment,
    currency: "USD",
    date: new Date().toISOString().split("T")[0],
    desc: `Fully repaid loan principal + interest: ${loan.desc}`
  };

  activeUser.transactions.unshift(transaction);
  res.json({ success: true, walletBalance: activeUser.walletBalance, loans: activeUser.loans, transactions: activeUser.transactions });
});

// POST to allocate campaign budget
app.post("/api/user/bank/allocate", (req, res) => {
  const { projectId, amount, desc } = req.body;
  if (!projectId || amount === undefined) {
    return res.status(400).json({ error: "Project ID and amount are required." });
  }

  const numericAmount = Number(amount);
  if (isNaN(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ error: "Allocation amount must be a positive number." });
  }

  if (activeUser.walletBalance < numericAmount) {
    return res.status(400).json({ error: "Insufficient funds in virtual agency wallet to allocate budget." });
  }

  if (!activeUser.allocatedBudgets) {
    activeUser.allocatedBudgets = {};
  }

  activeUser.walletBalance -= numericAmount;
  activeUser.allocatedBudgets[projectId] = (activeUser.allocatedBudgets[projectId] || 0) + numericAmount;

  // Record transaction
  const transaction: BankTransaction = {
    id: `tx-${Date.now()}`,
    type: "ads_spend",
    amount: numericAmount,
    currency: "USD",
    date: new Date().toISOString().split("T")[0],
    desc: desc || `Budget allocation to Campaign Project: ${projectId}`
  };

  activeUser.transactions.unshift(transaction);
  res.json({ success: true, walletBalance: activeUser.walletBalance, allocatedBudgets: activeUser.allocatedBudgets, transactions: activeUser.transactions });
});

// POST to release campaign budget back to wallet
app.post("/api/user/bank/release", (req, res) => {
  const { projectId, amount } = req.body;
  if (!projectId || amount === undefined) {
    return res.status(400).json({ error: "Project ID and amount are required." });
  }

  const numericAmount = Number(amount);
  if (isNaN(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ error: "Release amount must be a positive number." });
  }

  const currentAllocated = activeUser.allocatedBudgets?.[projectId] || 0;
  if (currentAllocated < numericAmount) {
    return res.status(400).json({ error: "Cannot release more than the currently allocated budget." });
  }

  activeUser.allocatedBudgets[projectId] = currentAllocated - numericAmount;
  activeUser.walletBalance += numericAmount;

  // Record transaction
  const transaction: BankTransaction = {
    id: `tx-${Date.now()}`,
    type: "deposit",
    amount: numericAmount,
    currency: "USD",
    date: new Date().toISOString().split("T")[0],
    desc: `Released budget back to wallet from Project: ${projectId}`
  };

  activeUser.transactions.unshift(transaction);
  res.json({ success: true, walletBalance: activeUser.walletBalance, allocatedBudgets: activeUser.allocatedBudgets, transactions: activeUser.transactions });
});


// POST to toggle indexing
app.post("/api/sites/:id/indexing", (req, res) => {
  const { id } = req.params;
  const { indexing } = req.body;
  const siteIndex = sites.findIndex(s => s.id === id);
  if (siteIndex === -1) {
    return res.status(404).json({ error: "Site not found" });
  }

  sites[siteIndex].indexing = indexing;
  // If indexing is turned on and it has a domain, generate some stats if they don't exist
  if (indexing && sites[siteIndex].domain && sites[siteIndex].stats.length === 0) {
    // Generate active stats
    sites[siteIndex].stats = [
      { date: "2026-06-28", impressions: 120, clicks: 5, position: 12.4, ctr: 4.1 },
      { date: "2026-06-29", impressions: 145, clicks: 8, position: 11.8, ctr: 5.5 },
      { date: "2026-06-30", impressions: 180, clicks: 12, position: 10.5, ctr: 6.6 },
      { date: "2026-07-01", impressions: 210, clicks: 16, position: 9.2, ctr: 7.6 },
      { date: "2026-07-02", impressions: 245, clicks: 22, position: 8.5, ctr: 8.9 },
      { date: "2026-07-03", impressions: 310, clicks: 31, position: 7.1, ctr: 10.0 },
      { date: "2026-07-04", impressions: 380, clicks: 42, position: 6.2, ctr: 11.0 }
    ];
    sites[siteIndex].keywordRankings = sites[siteIndex].keywords.map(kw => ({
      keyword: kw,
      impressions: Math.floor(Math.random() * 200) + 50,
      clicks: Math.floor(Math.random() * 20) + 1,
      position: parseFloat((Math.random() * 8 + 2).toFixed(1))
    }));
  }

  res.json({ success: true, site: sites[siteIndex] });
});

// POST to update DNS records
app.post("/api/sites/:id/dns", (req, res) => {
  const { id } = req.params;
  const { dnsRecords } = req.body;
  const siteIndex = sites.findIndex(s => s.id === id);
  if (siteIndex === -1) {
    return res.status(404).json({ error: "Site not found" });
  }

  sites[siteIndex].dnsRecords = dnsRecords;
  res.json({ success: true, site: sites[siteIndex] });
});

// POST to register/assign domain
app.post("/api/sites/:id/register-domain", (req, res) => {
  const { id } = req.params;
  const { domain } = req.body;
  const siteIndex = sites.findIndex(s => s.id === id);
  if (siteIndex === -1) {
    return res.status(404).json({ error: "Site not found" });
  }

  // Check if domain is already taken
  const domainTaken = sites.some(s => s.domain?.toLowerCase() === domain.toLowerCase() && s.id !== id);
  if (domainTaken) {
    return res.status(400).json({ error: "Domain is already registered by another site." });
  }

  sites[siteIndex].domain = domain;
  sites[siteIndex].status = "active";
  
  // Create default DNS records pointing to Swanya Host
  sites[siteIndex].dnsRecords = [
    { type: "A", name: "@", value: "76.76.21.21", ttl: 3600 },
    { type: "CNAME", name: "www", value: domain, ttl: 3600 },
    { type: "MX", name: "@", value: `mail.${domain}`, ttl: 14400 }
  ];

  // If indexing is true, set up default stats
  if (sites[siteIndex].indexing) {
    sites[siteIndex].stats = [
      { date: "2026-06-28", impressions: 85, clicks: 2, position: 15.4, ctr: 2.3 },
      { date: "2026-06-29", impressions: 110, clicks: 4, position: 14.1, ctr: 3.6 },
      { date: "2026-06-30", impressions: 140, clicks: 9, position: 12.8, ctr: 6.4 },
      { date: "2026-07-01", impressions: 175, clicks: 12, position: 11.2, ctr: 6.8 },
      { date: "2026-07-02", impressions: 210, clicks: 18, position: 9.8, ctr: 8.5 },
      { date: "2026-07-03", impressions: 260, clicks: 25, position: 8.4, ctr: 9.6 },
      { date: "2026-07-04", impressions: 310, clicks: 35, position: 7.2, ctr: 11.2 }
    ];
    sites[siteIndex].keywordRankings = sites[siteIndex].keywords.map(kw => ({
      keyword: kw,
      impressions: Math.floor(Math.random() * 120) + 30,
      clicks: Math.floor(Math.random() * 12) + 1,
      position: parseFloat((Math.random() * 9 + 3).toFixed(1))
    }));
  }

  res.json({ success: true, site: sites[siteIndex] });
});

// POST to delete a site
app.delete("/api/sites/:id", (req, res) => {
  const { id } = req.params;
  sites = sites.filter(s => s.id !== id);
  res.json({ success: true });
});

// POST check domain availability
app.post("/api/domains/check", (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Invalid domain name" });
  }

  // Normalize input (remove spaces, lowercase, clean extension if any)
  let cleanName = name.trim().toLowerCase().replace(/\s+/g, "");
  // Strip http, www
  cleanName = cleanName.replace(/^(https?:\/\/)?(www\.)?/, "");

  // If no extension, recommend some
  const parts = cleanName.split(".");
  let sld = parts[0];
  let requestedTld = parts.length > 1 ? `.${parts.slice(1).join(".")}` : null;

  if (!sld) {
    return res.json({ available: false, results: [] });
  }

  const tlds = [".com", ".dev", ".ai", ".co", ".agency", ".net"];
  const results = tlds.map(tld => {
    const fullDomain = `${sld}${tld}`;
    // A domain is available if it isn't registered in our memory
    const isTaken = sites.some(s => s.domain?.toLowerCase() === fullDomain);
    return {
      domain: fullDomain,
      available: !isTaken,
      price: DOMAIN_PRICES[tld] || "$12.00/yr",
      tld
    };
  });

  res.json({
    searched: cleanName,
    sld,
    requestedTld,
    results
  });
});

// POST to generate instant website using Gemini
app.post("/api/generate-website", async (req, res) => {
  const { name, niche, description, primaryColor, theme } = req.body;

  if (!name || !niche) {
    return res.status(400).json({ error: "Business Name and Niche are required." });
  }

  const prompt = `
    You are an expert web designer and copywriter. Create a complete, highly polished, fully responsive, self-contained single-page HTML landing page for a business.
    
    BUSINESS NAME: ${name}
    NICHE: ${niche}
    DESCRIPTION: ${description || "A cutting-edge business in this space."}
    PRIMARY ACCENT COLOR PREFERENCE: ${primaryColor || "violet"}
    COLOR THEME: ${theme || "dark"}

    REQUIREMENTS:
    1. Deliver a stunning, modern landing page with professional layout, high-contrast spacing, gorgeous typography, and beautiful layout components.
    2. It MUST be a single self-contained HTML body string (no <html>, <head>, or <body> wrappers, just direct divs/headers/main/footers that can be rendered inside an iframe).
    3. Use standard Tailwind CSS utility classes for styling. We will render it in an environment that has Tailwind CSS configured. Do not write raw <style> blocks.
    4. Provide actual, extremely realistic, highly persuasive landing page content. DO NOT write placeholder text or generic lorem ipsum. Deliver brilliant Headlines, Value Propositions, Bullet Points, a Features Grid, a Testimonials section, a pricing/cta card, and a Lead Capture Form.
    5. The layout must feel modern, utilizing custom Tailwind classes (e.g., border color variations, rich gradients, spacing). Make it feel incredibly premium.
    6. Include icons from standard layouts (or write SVG icons representing professional assets if needed). Since we will render this as HTML, you can write beautiful styled inline SVGs or clean text representations.
    7. Ensure high readability and sufficient color contrast.
    
    In addition to the HTML, suggest SEO metadata including:
    - seoTitle: A punchy, highly optimized search engine title (under 60 chars)
    - seoDescription: An optimized meta description (under 160 chars)
    - keywords: 5-6 realistic target keywords for Google Ads and search indexing
    - tagline: A single ultra-clear marketing tagline

    Return your response strictly in JSON format matching the schema.
  `;

  try {
    if (ai) {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              html: {
                type: Type.STRING,
                description: "The complete, styled Tailwind CSS landing page HTML code. No outer html/head/body tags."
              },
              tagline: {
                type: Type.STRING,
                description: "A punchy marketing tagline."
              },
              seoTitle: {
                type: Type.STRING,
                description: "SEO optimized browser title (under 60 characters)."
              },
              seoDescription: {
                type: Type.STRING,
                description: "SEO optimized meta description (under 160 characters)."
              },
              keywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "5-6 target keywords for search engines and ad campaigns."
              }
            },
            required: ["html", "tagline", "seoTitle", "seoDescription", "keywords"]
          }
        }
      });

      const resultText = response.text?.trim() || "{}";
      const data = JSON.parse(resultText);

      // Save to in-memory database
      const newSite: Site = {
        id: `site-${Date.now()}`,
        name,
        niche,
        description: description || "",
        domain: null,
        status: "draft",
        indexing: true, // Default to indexed to show off search console
        html: data.html,
        tagline: data.tagline,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        keywords: data.keywords,
        dnsRecords: [],
        stats: [], // Stats appear once domain is linked
        keywordRankings: [],
        createdAt: new Date().toISOString()
      };

      sites.push(newSite);

      return res.json({ success: true, site: newSite });
    } else {
      // Fallback template when no Gemini key is set
      console.log("No Gemini API key. Generating fallback template.");
      const mockKeywords = [name.toLowerCase(), niche.toLowerCase(), `${name.toLowerCase()} services`, `best ${niche.toLowerCase()}`, `${niche.toLowerCase()} agency`];
      const mockTagline = `The Ultimate Platform for ${niche}`;
      const mockHtml = `
        <div class="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between font-sans">
          <header class="p-6 border-b border-zinc-800 flex justify-between items-center">
            <div class="text-xl font-bold tracking-tight text-violet-400">${name}</div>
            <nav class="flex gap-4 text-sm text-zinc-400">
              <a href="#" class="hover:text-white">Services</a>
              <a href="#" class="hover:text-white">Case Studies</a>
              <a href="#" class="hover:text-white">Pricing</a>
            </nav>
          </header>
          <main class="flex-1 max-w-4xl mx-auto px-6 py-16 flex flex-col justify-center items-center text-center">
            <span class="px-3 py-1 bg-violet-950 border border-violet-800 text-violet-300 rounded-full text-xs font-semibold mb-6 uppercase tracking-wider">Welcome to ${name}</span>
            <h1 class="text-5xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Elevate Your ${niche} Operations
            </h1>
            <p class="text-lg text-zinc-400 max-w-xl mb-10 leading-relaxed">
              ${description || `Discover premier ${niche} services custom-built to accelerate your scaling and maximize efficiency.`}
            </p>
            <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-8 max-w-md w-full mb-10">
              <h3 class="text-lg font-bold mb-4">Request a Demo</h3>
              <form class="space-y-4" onsubmit="event.preventDefault(); alert('Demo request submitted!')">
                <input type="text" placeholder="Your Name" class="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm focus:border-violet-500 outline-none" required />
                <input type="email" placeholder="Your Email" class="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm focus:border-violet-500 outline-none" required />
                <button type="submit" class="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-bold transition-all text-sm">Submit Request</button>
              </form>
            </div>
          </main>
          <footer class="p-6 border-t border-zinc-900 text-center text-xs text-zinc-600">
            © 2026 ${name}. Built instantly with Swanya Instant Builder.
          </footer>
        </div>
      `;

      const newSite: Site = {
        id: `site-${Date.now()}`,
        name,
        niche,
        description: description || "",
        domain: null,
        status: "draft",
        indexing: true,
        html: mockHtml,
        tagline: mockTagline,
        seoTitle: `${name} | Premier ${niche} Solutions`,
        seoDescription: description || `Experience high-performance solutions for your ${niche} needs with ${name}. Built for scaling and absolute reliability.`,
        keywords: mockKeywords,
        dnsRecords: [],
        stats: [],
        keywordRankings: [],
        createdAt: new Date().toISOString()
      };

      sites.push(newSite);
      return res.json({ success: true, site: newSite, fallback: true });
    }
  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    res.status(500).json({ error: "Failed to instantly build website. " + error.message });
  }
});

// Start server in an async context to support Vite middleware await and avoid CJS top-level await limitations
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
