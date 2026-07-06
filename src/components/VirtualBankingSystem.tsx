import React, { useState } from "react";
import { 
  Wallet, DollarSign, ArrowUpRight, ArrowDownLeft, TrendingUp, 
  Plus, Clock, ShieldCheck, CreditCard, Activity, RefreshCw, FileText,
  AlertCircle, HelpCircle, Sparkles, CheckCircle2, ChevronDown, ChevronUp, Landmark
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile, BankTransaction, BankLoan } from "../types";

interface VirtualBankingSystemProps {
  userProfile: UserProfile | null;
  onRefreshProfile: () => void;
}

// Pre-defined Campaign Projects that students can allocate budgets to
const DEFAULT_CAMPAIGN_PROJECTS = [
  {
    id: "g-search-brand",
    name: "Google Search: Core Brand Protection",
    channel: "Google Ads",
    type: "Search",
    status: "Active",
    desc: "Defend Swanya brand keywords and capture high-intent traffic."
  },
  {
    id: "m-retargeting",
    name: "Meta Advantage+: Dynamic Retargeting Funnel",
    channel: "Meta Ads",
    type: "Conversion Carousel",
    status: "Active",
    desc: "Re-engage website visitors with carousel creatives and pixel triggers."
  },
  {
    id: "g-pmax-ecom",
    name: "Google PMax: Smart Retail & Inventory",
    channel: "Google Ads",
    type: "Performance Max",
    status: "Active",
    desc: "AI-driven automated placements across YouTube, Gmail, Maps and Search."
  },
  {
    id: "m-lookalike",
    name: "Meta Brand: 1% Lookalike Expansion",
    channel: "Meta Ads",
    type: "Lookalike Audience",
    status: "Active",
    desc: "Acquire high-value custom audiences mimicking existing top customers."
  },
  {
    id: "linkedin-b2b",
    name: "LinkedIn: Executive Lead Gen",
    channel: "LinkedIn Ads",
    type: "Lead Gen Form",
    status: "Setup",
    desc: "Target decision-makers and technology executives in direct niches."
  }
];

export default function VirtualBankingSystem({ userProfile, onRefreshProfile }: VirtualBankingSystemProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "allocations" | "loans" | "history">("dashboard");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Deposit Form State
  const [depositAmount, setDepositAmount] = useState("");
  const [depositDesc, setDepositDesc] = useState("Venture Capital Infusion");

  // Allocate Budget Form State
  const [selectedProjectId, setSelectedProjectId] = useState(DEFAULT_CAMPAIGN_PROJECTS[0].id);
  const [allocateAmount, setAllocateAmount] = useState("");
  const [releaseAmount, setReleaseAmount] = useState("");

  // Loan Request State
  const [loanAmount, setLoanAmount] = useState("");
  const [loanDesc, setLoanDesc] = useState("Scale Q3 Search Ad Inventory");
  const [loanRate, setLoanRate] = useState("5"); // 5% standard interest

  // Utility to clear messages
  const clearMessages = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  // 1. Submit Virtual Deposit
  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) {
      setErrorMsg("Please enter a valid deposit amount.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/user/bank/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "deposit",
          amount: amount,
          currency: "USD",
          desc: depositDesc || "Self-Funded Deposit"
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to make virtual deposit.");
      }

      setSuccessMsg(`Successfully deposited $${amount.toLocaleString()} into your agency wallet!`);
      setDepositAmount("");
      onRefreshProfile();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. Allocate Budget to Campaign Project
  const handleAllocateBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    const amount = parseFloat(allocateAmount);
    if (isNaN(amount) || amount <= 0) {
      setErrorMsg("Please enter a valid allocation amount.");
      return;
    }

    const project = DEFAULT_CAMPAIGN_PROJECTS.find(p => p.id === selectedProjectId);
    const projectName = project ? project.name : selectedProjectId;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/user/bank/allocate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: selectedProjectId,
          amount: amount,
          desc: `Budget allocation to: ${projectName}`
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to allocate budget.");
      }

      setSuccessMsg(`Successfully allocated $${amount.toLocaleString()} to ${projectName}.`);
      setAllocateAmount("");
      onRefreshProfile();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Release Budget from Campaign Project back to core wallet
  const handleReleaseBudget = async (projectId: string, amountToRelease: number) => {
    clearMessages();
    if (amountToRelease <= 0) {
      setErrorMsg("Allocation must be greater than zero to release.");
      return;
    }

    const project = DEFAULT_CAMPAIGN_PROJECTS.find(p => p.id === projectId);
    const projectName = project ? project.name : projectId;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/user/bank/release", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          amount: amountToRelease
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to release budget.");
      }

      setSuccessMsg(`Released $${amountToRelease.toLocaleString()} back into core wallet from ${projectName}.`);
      onRefreshProfile();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. Request Business Credit Loan from Allied Bank
  const handleRequestLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    const amount = parseFloat(loanAmount);
    if (isNaN(amount) || amount <= 0) {
      setErrorMsg("Please enter a valid loan request amount.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/user/bank/loan/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount,
          rate: parseFloat(loanRate) || 5,
          desc: loanDesc || "Ad Campaign Business Expansion Credit"
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Loan request denied.");
      }

      setSuccessMsg(`SWANAYA Allied Bank approved your request! $${amount.toLocaleString()} disbursed immediately.`);
      setLoanAmount("");
      onRefreshProfile();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 5. Repay Active Business Loan
  const handleRepayLoan = async (loanId: string) => {
    clearMessages();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/user/bank/loan/repay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ loanId })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to repay loan.");
      }

      setSuccessMsg("Loan successfully repaid in full with interest!");
      onRefreshProfile();
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!userProfile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center text-zinc-500 font-mono text-xs">
        <RefreshCw className="h-6 w-6 animate-spin text-violet-500 mb-2" />
        Loading virtual banking database...
      </div>
    );
  }

  const walletBalance = userProfile.walletBalance || 0;
  const transactions = userProfile.transactions || [];
  const loans = userProfile.loans || [];
  const allocatedBudgets = userProfile.allocatedBudgets || {};

  // Calculate stats
  const totalAllocated = Object.values(allocatedBudgets).reduce((a, b) => a + b, 0);
  const activeLoans = loans.filter(l => l.status === "active");
  const totalDebt = activeLoans.reduce((acc, l) => acc + (l.amount * (1 + l.rate / 100)), 0);

  return (
    <div className="space-y-6">
      {/* Banking Hub Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-400">
              <Landmark className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">SWANAYA Allied Bank & Campaign Treasury</h2>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            Sandbox Banking Facility & Advertising Budget Allocator for SME Certified Media Buyers.
          </p>
        </div>

        {/* Quick Tabs */}
        <div className="flex bg-zinc-950 border border-zinc-800 rounded-xl p-1 shrink-0 text-[10px] md:text-xs">
          {[
            { id: "dashboard", label: "Overview & Deposit" },
            { id: "allocations", label: "Campaign Budgets" },
            { id: "loans", label: "Allied Credit Facility" },
            { id: "history", label: "Ledger History" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                clearMessages();
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === tab.id 
                  ? "bg-zinc-800 text-white" 
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <AnimatePresence mode="wait">
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="bg-red-500/10 border border-red-500/30 text-red-400 p-3.5 rounded-xl flex items-start gap-2.5 text-xs font-mono"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Transaction Denied:</span> {errorMsg}
            </div>
          </motion.div>
        )}

        {successMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3.5 rounded-xl flex items-start gap-2.5 text-xs font-mono"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">System Log:</span> {successMsg}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overview Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Core Wallet */}
        <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl p-5 overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.02] text-white pointer-events-none group-hover:scale-110 transition-all duration-300">
            <Wallet className="h-32 w-32" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Available Capital</span>
            <Wallet className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white mt-3 select-all">
            ${walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono mt-2">
            <ShieldCheck className="h-3 w-3 text-emerald-500" />
            <span>Secured Virtual Funds</span>
          </div>
        </div>

        {/* Campaign Budgets */}
        <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl p-5 overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.02] text-white pointer-events-none group-hover:scale-110 transition-all duration-300">
            <Activity className="h-32 w-32" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Allocated to Campaigns</span>
            <Sparkles className="h-4 w-4 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white mt-3">
            ${totalAllocated.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono mt-2">
            <span>Locked in {Object.keys(allocatedBudgets).filter(k => allocatedBudgets[k] > 0).length} Campaign Sets</span>
          </div>
        </div>

        {/* Loan Liabilities */}
        <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl p-5 overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.02] text-white pointer-events-none group-hover:scale-110 transition-all duration-300">
            <CreditCard className="h-32 w-32" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Outstanding Debt</span>
            <Landmark className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-white mt-3">
            ${totalDebt.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono mt-2">
            <span className="text-amber-500">{activeLoans.length} active business credits</span>
          </div>
        </div>
      </div>

      {/* Main Tab Renderings */}
      <div className="bg-[#0c0c0f]/80 border border-zinc-800/80 rounded-2xl p-6">
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Quick Deposit Form */}
            <div className="space-y-4">
              <div className="flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                <ArrowUpRight className="h-4 w-4 text-emerald-400" />
                <h3 className="font-bold text-white text-sm uppercase tracking-wide">Capital Influx Injection</h3>
              </div>
              <p className="text-xs text-zinc-500">
                Replenish your corporate agency balance to scale experimental bidding models. Deposits are backed by Swanya Enterprises Sandbox Treasury.
              </p>

              <form onSubmit={handleDeposit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">Deposit Value (USD)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-zinc-500 font-mono text-sm">$</span>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g. 10000"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-7 pr-4 text-white text-xs font-mono focus:outline-none focus:border-emerald-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">funding source / description</label>
                  <select
                    value={depositDesc}
                    onChange={(e) => setDepositDesc(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2 text-white text-xs font-mono focus:outline-none focus:border-emerald-500/50"
                  >
                    <option value="Direct VC Sandbox Allocation">Direct VC Sandbox Allocation</option>
                    <option value="SME Academy Practice Refill">SME Academy Practice Refill</option>
                    <option value="Quarterly Ad-Spend Refunding">Quarterly Ad-Spend Refunding</option>
                    <option value="Client Escrow Injection">Client Escrow Injection</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Deposit Instant Funds
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right: Quick Action Banner or Live Advice */}
            <div className="bg-gradient-to-br from-violet-950/20 to-indigo-950/20 border border-violet-900/30 rounded-2xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-violet-400">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">Interactive Media Buying Tips</span>
                </div>
                <h4 className="text-sm font-bold text-white">How is balance used in simulation labs?</h4>
                <ul className="space-y-2 text-xs text-zinc-400 font-sans list-disc list-inside">
                  <li>Each Google & Meta auction runs in real-time, deducting the campaign's micro-budget from your core wallet balance.</li>
                  <li>A campaign's **ROAS (Return on Ad Spend)** returns multiplier conversions, depositing earned revenues instantly back into your wallet!</li>
                  <li>Keep campaign projects funded by allocating specific budgets. Try to maintain positive cash flows or leverage credit loans to survive highly competitive bidding tests.</li>
                </ul>
              </div>

              <div className="border-t border-violet-900/20 pt-4 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500">Current Track Focus</span>
                <span className="text-violet-400 font-bold uppercase">{userProfile.enrolledTracks?.[0] || "google-ads"}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "allocations" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-sm uppercase tracking-wide flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-violet-400" /> Active Campaign Project Allocations
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Hold and distribute budget slices directly to virtual campaign projects.
                </p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs font-mono flex items-center gap-2">
                <span className="text-zinc-500">Liquid Wallet:</span>
                <span className="text-emerald-400 font-bold">${walletBalance.toLocaleString()}</span>
              </div>
            </div>

            {/* Allocation Form & Campaign List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Form to Allocate Budget */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Distribute New Budget</h4>
                <form onSubmit={handleAllocateBudget} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">Select Campaign Project</label>
                    <select
                      value={selectedProjectId}
                      onChange={(e) => setSelectedProjectId(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-white text-xs font-mono focus:outline-none focus:border-violet-500/50"
                    >
                      {DEFAULT_CAMPAIGN_PROJECTS.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.channel})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">Allocation Amount (USD)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-zinc-500 font-mono text-sm">$</span>
                      <input
                        type="number"
                        required
                        min="1"
                        placeholder="e.g. 5000"
                        value={allocateAmount}
                        onChange={(e) => setAllocateAmount(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 pl-7 pr-4 text-white text-xs font-mono focus:outline-none focus:border-violet-500/50"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Inject Campaign Budget
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Right Column: List of Projects with Budgets */}
              <div className="lg:col-span-2 space-y-3">
                {DEFAULT_CAMPAIGN_PROJECTS.map(proj => {
                  const currentAllocatedAmount = allocatedBudgets[proj.id] || 0;

                  return (
                    <div 
                      key={proj.id} 
                      className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-zinc-700/80 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                            proj.channel === "Google Ads" 
                              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                              : proj.channel === "Meta Ads"
                              ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                              : "bg-zinc-800 text-zinc-400"
                          }`}>
                            {proj.channel}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500">{proj.type}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white">{proj.name}</h4>
                        <p className="text-[11px] text-zinc-500 leading-normal max-w-md">{proj.desc}</p>
                      </div>

                      <div className="flex items-center gap-4 justify-between sm:justify-end border-t sm:border-t-0 border-zinc-900 pt-3 sm:pt-0 shrink-0">
                        <div className="text-right">
                          <div className="text-[9px] font-mono uppercase text-zinc-500">Allocated Budget</div>
                          <div className="text-sm font-extrabold text-white font-mono">
                            ${currentAllocatedAmount.toLocaleString()}
                          </div>
                        </div>

                        {currentAllocatedAmount > 0 && (
                          <button
                            onClick={() => handleReleaseBudget(proj.id, currentAllocatedAmount)}
                            disabled={isSubmitting}
                            className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-red-400 text-[10px] font-bold uppercase tracking-wider p-2 px-3 rounded-lg transition-all"
                            title="Release whole budget back to core wallet"
                          >
                            Release All
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === "loans" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-sm uppercase tracking-wide flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-amber-500" /> Allied Bank Credit & Loans Facility
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Access instant advertising credit loans. Standard rates apply, with dues tracking back to the active corporate profile.
                </p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs font-mono flex items-center gap-2">
                <span className="text-zinc-500">Debt Liabilities:</span>
                <span className="text-amber-500 font-bold">${totalDebt.toLocaleString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Loan Request Form */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Request Business Line</h4>
                
                <form onSubmit={handleRequestLoan} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">Requested Credit (Max $100K)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-zinc-500 font-mono text-sm">$</span>
                      <input
                        type="number"
                        required
                        min="1000"
                        max="100000"
                        placeholder="e.g. 25000"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 pl-7 pr-4 text-white text-xs font-mono focus:outline-none focus:border-amber-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">Interest rate option</label>
                    <select
                      value={loanRate}
                      onChange={(e) => setLoanRate(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-white text-xs font-mono focus:outline-none focus:border-amber-500/50"
                    >
                      <option value="5">5% Monthly Interest (Standard Corp)</option>
                      <option value="8">8% Flexible Term Credit</option>
                      <option value="3">3% Startup Micro-Grant Rate</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5">Campaign Purpose Description</label>
                    <input
                      type="text"
                      placeholder="e.g. PMax Campaign Expansion Credit"
                      value={loanDesc}
                      onChange={(e) => setLoanDesc(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-white text-xs font-mono focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        Request & Disburse Loan
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Right Column: Active and Paid Loan List */}
              <div className="lg:col-span-2 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">Corporate Credit History</h4>

                {loans.length === 0 ? (
                  <div className="bg-zinc-950/30 border border-zinc-800 border-dashed rounded-xl p-10 text-center text-zinc-500 font-mono text-xs">
                    No active loans or lines of credit on file.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                    {loans.map(loan => {
                      const totalDue = loan.amount + (loan.amount * (loan.rate / 100));

                      return (
                        <div 
                          key={loan.id} 
                          className={`border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                            loan.status === "active" 
                              ? "bg-zinc-950 border-amber-500/20 hover:border-amber-500/40" 
                              : "bg-zinc-950/40 border-zinc-800 opacity-60"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded ${
                                loan.status === "active" ? "bg-amber-500/10 text-amber-400" : "bg-zinc-800 text-zinc-500"
                              }`}>
                                {loan.status === "active" ? "Active Line" : "Paid & Closed"}
                              </span>
                              <span className="text-[10px] text-zinc-500 font-mono">Rate: {loan.rate}%</span>
                            </div>
                            <h4 className="text-xs font-bold text-white">{loan.desc}</h4>
                            <div className="text-[10px] text-zinc-500 font-mono">Due Date: {loan.dueDate}</div>
                          </div>

                          <div className="flex items-center gap-4 justify-between sm:justify-end border-t sm:border-t-0 border-zinc-900 pt-3 sm:pt-0 shrink-0 font-mono">
                            <div className="text-right">
                              <div className="text-[9px] uppercase text-zinc-500">Repayment Total</div>
                              <div className="text-sm font-extrabold text-white">
                                ${totalDue.toLocaleString()}
                              </div>
                            </div>

                            {loan.status === "active" && (
                              <button
                                onClick={() => handleRepayLoan(loan.id)}
                                disabled={isSubmitting}
                                className="bg-amber-600 hover:bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider p-2 px-3 rounded-lg transition-all"
                              >
                                Pay Now
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-sm uppercase tracking-wide flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-emerald-400" /> Transaction Ledger History
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Full auditing history of virtual wallet spends, disbursements, conversions, and ad returns.
                </p>
              </div>

              <div className="text-zinc-500 text-xs font-mono">
                Total transactions: {transactions.length}
              </div>
            </div>

            {transactions.length === 0 ? (
              <div className="bg-zinc-950/30 border border-zinc-800 border-dashed rounded-xl p-10 text-center text-zinc-500 font-mono text-xs">
                No transactions recorded.
              </div>
            ) : (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-zinc-900 text-[10px] text-zinc-400 uppercase tracking-wider border-b border-zinc-800">
                      <tr>
                        <th className="p-3">Reference / Date</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Description</th>
                        <th className="p-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {transactions.map(tx => {
                        const isCredit = tx.type === "deposit" || tx.type === "ads_revenue" || tx.type === "loan_disbursement";

                        return (
                          <tr key={tx.id} className="hover:bg-zinc-900/40 transition-all">
                            <td className="p-3 space-y-0.5">
                              <div className="text-white text-[11px] font-bold">{tx.id}</div>
                              <div className="text-zinc-500 text-[9px]">{tx.date}</div>
                            </td>
                            <td className="p-3">
                              <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                                tx.type === "deposit" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                tx.type === "ads_revenue" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" :
                                tx.type === "loan_disbursement" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                                tx.type === "ads_spend" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                                tx.type === "loan_repayment" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                                "bg-zinc-800 text-zinc-400"
                              }`}>
                                {tx.type.replace("_", " ")}
                              </span>
                            </td>
                            <td className="p-3 text-zinc-300 max-w-sm truncate" title={tx.desc}>
                              {tx.desc}
                            </td>
                            <td className={`p-3 text-right font-bold font-mono text-sm ${
                              isCredit ? "text-emerald-400" : "text-rose-400"
                            }`}>
                              {isCredit ? "+" : "-"}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
