export interface DNSRecord {
  type: "A" | "CNAME" | "MX" | "TXT";
  name: string;
  value: string;
  ttl: number;
}

export interface StatPoint {
  date: string;
  impressions: number;
  clicks: number;
  position: number;
  ctr: number;
}

export interface KeywordRanking {
  keyword: string;
  impressions: number;
  clicks: number;
  position: number;
}

export interface Site {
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

export interface DomainResult {
  domain: string;
  available: boolean;
  price: string;
  tld: string;
}

export interface DomainCheckResponse {
  searched: string;
  sld: string;
  requestedTld: string | null;
  results: DomainResult[];
}

export interface BankTransaction {
  id: string;
  type: "deposit" | "withdrawal" | "loan_disbursement" | "loan_repayment" | "conversion" | "ads_spend" | "ads_revenue";
  amount: number;
  currency: string;
  date: string;
  desc: string;
}

export interface BankLoan {
  id: string;
  amount: number;
  rate: number;
  dueDate: string;
  desc: string;
  status: "active" | "paid";
}

export interface UserProfile {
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

