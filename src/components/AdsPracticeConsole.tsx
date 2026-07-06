import React, { useState, useEffect, useRef } from "react";
import { 
  Terminal, ShieldAlert, Sparkles, ChevronRight, Play, RefreshCw, 
  Target, Info, Eye, Tag, FileText, MousePointerClick, BarChart3, HelpCircle, 
  Percent, ArrowRight, ShieldCheck, HeartPulse, Send, Trash2, Code, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile } from "../types";

interface AdsPracticeConsoleProps {
  userProfile: UserProfile | null;
  onRefreshProfile?: () => void;
}

interface CommandLog {
  id: string;
  type: "input" | "output" | "error" | "success" | "system";
  text: string;
  time: string;
}

export default function AdsPracticeConsole({ userProfile, onRefreshProfile }: AdsPracticeConsoleProps) {
  // Terminal commands history and inputs
  const [terminalInput, setTerminalInput] = useState("");
  const [commandLogs, setCommandLogs] = useState<CommandLog[]>([
    {
      id: "init-1",
      type: "system",
      text: "SWANAYA Ads Sandbox Console [Version 2026.7.4]",
      time: new Date().toLocaleTimeString()
    },
    {
      id: "init-2",
      type: "system",
      text: "Ready to practice Google & Meta Ads parameters. Type 'help' to begin.",
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  // Diagnostic / Interactive Practice States
  const [matchKw, setMatchKw] = useState("advanced digital ads");
  const [matchType, setMatchType] = useState<"broad" | "phrase" | "exact">("phrase");
  const [matchQuery, setMatchQuery] = useState("swanaya advanced digital ads course in india");
  const [matchResult, setMatchResult] = useState<{ isMatch: boolean; reason: string } | null>(null);

  // Quality Score Simulator States
  const [expectedCtr, setExpectedCtr] = useState(7); // 1-10
  const [adRelevance, setAdRelevance] = useState(8); // 1-10
  const [landingPageExp, setLandingPageExp] = useState(6); // 1-10
  const [computedQs, setComputedQs] = useState(7);
  const [bidDiscount, setBidDiscount] = useState(0);

  // Meta Pixel Event Simulator logs
  const [pixelLogs, setPixelLogs] = useState<Array<{ id: string; event: string; status: string; url: string; timestamp: string; details: any }>>([
    {
      id: "log-1",
      event: "PageView",
      status: "Verified",
      url: "https://swanaya.agency/landing",
      timestamp: new Date().toLocaleTimeString(),
      details: { referrer: "google.com", user_agent: "Chrome/124.0.0" }
    }
  ]);

  // Sync scroll to bottom of console logs
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [commandLogs]);

  // Auto Quality Score computation
  useEffect(() => {
    // Quality Score formula is typically: 39% Expected CTR, 22% Ad Relevance, 39% Landing Page Experience
    const calculated = Math.round((expectedCtr * 0.39) + (adRelevance * 0.22) + (landingPageExp * 0.39));
    const qs = Math.max(1, Math.min(10, calculated));
    setComputedQs(qs);

    // Bid savings compared to average of 5 QS:
    // QS 10 gets up to 50% discount; QS 1 gets up to 400% premium
    let discountPercent = 0;
    if (qs > 5) {
      discountPercent = (qs - 5) * 10; // Up to 50% discount
    } else if (qs < 5) {
      discountPercent = -(5 - qs) * 50; // Up to -200% premium
    }
    setBidDiscount(discountPercent);
  }, [expectedCtr, adRelevance, landingPageExp]);

  // Log function for terminal
  const logToTerminal = (text: string, type: "input" | "output" | "error" | "success" | "system" = "output") => {
    const newLog: CommandLog = {
      id: `log-${Date.now()}-${Math.random()}`,
      type,
      text,
      time: new Date().toLocaleTimeString()
    };
    setCommandLogs(prev => [...prev, newLog]);
  };

  // Process Keyword Matching Logic
  const checkKeywordMatch = (kw: string, type: "broad" | "phrase" | "exact", query: string) => {
    const cleanKw = kw.toLowerCase().trim();
    const cleanQuery = query.toLowerCase().trim();

    if (!cleanKw || !cleanQuery) {
      return { isMatch: false, reason: "Keyword and Search query must be provided." };
    }

    if (type === "exact") {
      const isMatch = cleanKw === cleanQuery;
      return {
        isMatch,
        reason: isMatch 
          ? "Exact Match triggered successfully: Search query perfectly matches keyword phrase (no extra words)." 
          : "Exact Match failed: Search query contains extra terms or misspellings that exceed exact boundary guidelines."
      };
    }

    if (type === "phrase") {
      const isMatch = cleanQuery.includes(cleanKw);
      return {
        isMatch,
        reason: isMatch 
          ? `Phrase Match triggered successfully: The search query contains the exact keyword sequence "${cleanKw}" with allowed trailing/leading terms.`
          : `Phrase Match failed: The search query does not contain the complete word sequence "${cleanKw}" in continuous order.`
      };
    }

    // Broad match matching logic
    const kwWords = cleanKw.split(/\s+/);
    const queryWords = cleanQuery.split(/\s+/);
    // If any word in kw is in query, or they share high similarity/synonyms
    const matchedCount = kwWords.filter(w => cleanQuery.includes(w) || queryWords.some(qw => qw.startsWith(w.substring(0, 4)))).length;
    const isMatch = matchedCount >= Math.min(2, kwWords.length);

    return {
      isMatch,
      reason: isMatch 
        ? "Broad Match triggered successfully: Semantic intent matches closely. Broad matching permits misspellings, close synonyms, and relevant intent mappings."
        : "Broad Match failed: The search query is too distant from the targeted keywords. Try adding synonyms or relaxing word sequence constraints."
    };
  };

  const runVisualMatchTest = () => {
    const res = checkKeywordMatch(matchKw, matchType, matchQuery);
    setMatchResult(res);
  };

  // Process Terminal Command Submit
  const handleTerminalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const commandText = terminalInput.trim();
    if (!commandText) return;

    // Append to logs
    logToTerminal(`student@swanaya-terminal:~$ ${commandText}`, "input");
    setCmdHistory(prev => [...prev, commandText]);
    setHistoryIndex(-1);
    setTerminalInput("");

    // Parse arguments
    const parts = commandText.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case "help":
        logToTerminal("--- SWANAYA MEDIA SANDBOX CONSOLE HELP ---", "system");
        logToTerminal("bid --platform <google|meta> --amount <val>  : Run simulated bids.", "output");
        logToTerminal("budget --project <project_id> --amount <val>  : Distribute agency treasury fund directly.", "output");
        logToTerminal("pixel --trigger <PageView|Lead|Purchase>     : Trigger interactive Meta pixel simulation.", "output");
        logToTerminal("match --keyword '<kw>' --query '<term>'      : Check Google Keyword match triggers.", "output");
        logToTerminal("qs --ctr <1-10> --relevance <1-10> --exp <1-10> : Calculate diagnostic Ad Quality Score.", "output");
        logToTerminal("clear                                        : Clear terminal view log.", "output");
        logToTerminal("history                                      : Review past commands list.", "output");
        logToTerminal("info                                         : Get sandbox system specification.", "output");
        break;

      case "clear":
        setCommandLogs([]);
        break;

      case "history":
        logToTerminal("--- COMMANDS HISTORY ---", "system");
        cmdHistory.forEach((cmd, idx) => {
          logToTerminal(`${idx + 1}: ${cmd}`, "output");
        });
        break;

      case "info":
        logToTerminal("--- SYSTEM INFRASTRUCTURE PROFILE ---", "system");
        logToTerminal(`Agency Operator: ${userProfile?.name || "Unregistered student"}`, "output");
        logToTerminal(`Current Treasury Wallet: $${(userProfile?.walletBalance || 0).toLocaleString()}`, "output");
        logToTerminal("Mock Target Server: Google Search Auction & Meta Conversion Pixel API v18.0", "output");
        logToTerminal("Sandbox Status: ONLINE / SYNCED TO ALLIED BANK", "success");
        break;

      case "bid": {
        // Parse --platform and --amount
        const platformIdx = args.indexOf("--platform");
        const amountIdx = args.indexOf("--amount");
        if (platformIdx === -1 || amountIdx === -1 || !args[platformIdx + 1] || !args[amountIdx + 1]) {
          logToTerminal("Error: Missing required flags. Syntax: bid --platform <google|meta> --amount <val>", "error");
          break;
        }

        const platform = args[platformIdx + 1].toLowerCase();
        const amount = parseFloat(args[amountIdx + 1]);

        if (platform !== "google" && platform !== "meta") {
          logToTerminal(`Error: Invalid platform '${platform}'. Supported options: google, meta`, "error");
          break;
        }
        if (isNaN(amount) || amount <= 0) {
          logToTerminal("Error: Amount must be a positive numeric value.", "error");
          break;
        }

        logToTerminal(`Bidding parameter updated: ${platform.toUpperCase()} set to $${amount.toFixed(2)}`, "success");
        if (platform === "google") {
          logToTerminal(`Simulation: Target Bid of $${amount.toFixed(2)} will yield estimated CPC of $${(amount * 0.72).toFixed(2)} based on QS: ${computedQs}/10.`, "output");
        } else {
          logToTerminal(`Simulation: CPA Target of $${amount.toFixed(2)} estimates Conversion Rate of ${Math.min(10, (100 / amount)).toFixed(2)}% under current Advantage+ audience targeting.`, "output");
        }
        break;
      }

      case "budget": {
        // Parse budget allocation command
        const projIdx = args.indexOf("--project");
        const amountIdx = args.indexOf("--amount");
        if (projIdx === -1 || amountIdx === -1 || !args[projIdx + 1] || !args[amountIdx + 1]) {
          logToTerminal("Error: Missing required flags. Syntax: budget --project <project_id> --amount <val>", "error");
          break;
        }

        const projId = args[projIdx + 1];
        const amount = parseFloat(args[amountIdx + 1]);

        if (isNaN(amount) || amount <= 0) {
          logToTerminal("Error: Allocation amount must be a positive number.", "error");
          break;
        }

        logToTerminal(`Connecting to Allied Bank Treasury API to allocate $${amount.toLocaleString()} to campaign project ${projId}...`, "system");
        
        try {
          const response = await fetch("/api/user/bank/allocate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              projectId: projId,
              amount: amount,
              desc: `CLI budget allocation to campaign: ${projId}`
            })
          });

          if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || "Failed to allocate.");
          }

          logToTerminal(`Budget allocation SUCCESS: $${amount.toLocaleString()} added to Campaign Project ${projId}. Balance adjusted.`, "success");
          if (onRefreshProfile) onRefreshProfile();
        } catch (err: any) {
          logToTerminal(`API Transaction Error: ${err.message}`, "error");
        }
        break;
      }

      case "pixel": {
        const triggerIdx = args.indexOf("--trigger");
        const event = triggerIdx !== -1 && args[triggerIdx + 1] ? args[triggerIdx + 1] : "PageView";

        const validEvents = ["PageView", "Lead", "Purchase", "AddCart"];
        if (!validEvents.includes(event)) {
          logToTerminal(`Error: Invalid event '${event}'. Allowed: PageView, Lead, Purchase, AddCart`, "error");
          break;
        }

        logToTerminal(`Sending telemetry ping to Meta pixel for event: '${event}'...`, "system");
        const newPixelLog = {
          id: `pixel-cli-${Date.now()}`,
          event,
          status: "Verified",
          url: "https://swanaya.agency/landing",
          timestamp: new Date().toLocaleTimeString(),
          details: { client: "Sandbox CLI Engine", ip: "127.0.0.1", user_agent: "Mozilla/5.0 Terminal" }
        };

        setPixelLogs(prev => [newPixelLog, ...prev]);
        logToTerminal(`Meta Conversion API return code: 200 OK. Pixel Event '${event}' successfully received. Log registered on dashboard!`, "success");
        break;
      }

      case "match": {
        // match --keyword "buy course" --query "buy advanced course"
        const kwIdx = args.indexOf("--keyword");
        const queryIdx = args.indexOf("--query");
        if (kwIdx === -1 || queryIdx === -1 || !args[kwIdx + 1] || !args[queryIdx + 1]) {
          logToTerminal("Error: Missing match parameters. Syntax: match --keyword '<kw>' --query '<search_term>'", "error");
          break;
        }

        const kw = args[kwIdx + 1];
        const query = args[queryIdx + 1];

        logToTerminal(`Evaluating Google Ads match rules on Keyword: '${kw}' under Phrase Match...`, "system");
        const result = checkKeywordMatch(kw, "phrase", query);
        if (result.isMatch) {
          logToTerminal(`[TRIGGERED]: Yes! This query triggers your keyword ad. Reason: ${result.reason}`, "success");
        } else {
          logToTerminal(`[MISSED]: No match. Reason: ${result.reason}`, "error");
        }
        break;
      }

      case "qs": {
        const ctrIdx = args.indexOf("--ctr");
        const relIdx = args.indexOf("--relevance");
        const expIdx = args.indexOf("--exp");

        if (ctrIdx === -1 || relIdx === -1 || expIdx === -1) {
          logToTerminal("Error: Syntax: qs --ctr <1-10> --relevance <1-10> --exp <1-10>", "error");
          break;
        }

        const ctrVal = parseInt(args[ctrIdx + 1]);
        const relVal = parseInt(args[relIdx + 1]);
        const expVal = parseInt(args[expIdx + 1]);

        if (isNaN(ctrVal) || isNaN(relVal) || isNaN(expVal) || ctrVal < 1 || ctrVal > 10 || relVal < 1 || relVal > 10 || expVal < 1 || expVal > 10) {
          logToTerminal("Error: Values must be numbers between 1 and 10.", "error");
          break;
        }

        const rawQs = Math.round((ctrVal * 0.39) + (relVal * 0.22) + (expVal * 0.39));
        logToTerminal(`Quality Score Calculation: Expected CTR weights 39%, Ad Relevance weights 22%, Landing Page weights 39%.`, "system");
        logToTerminal(`Calculated Quality Score: ${rawQs}/10.`, "success");
        
        if (rawQs >= 8) {
          logToTerminal("Result: Outstanding. You qualify for an estimated 50% discount on bids under Ad Rank rules.", "success");
        } else if (rawQs <= 4) {
          logToTerminal("Result: Poor. You face an estimated 100% to 400% bid premium due to weak Relevance or Landing experience.", "error");
        } else {
          logToTerminal("Result: Average performance. Standard pricing applies.", "output");
        }
        break;
      }

      default:
        logToTerminal(`Command not recognized: '${command}'. Type 'help' to review list of active sandbox parameters.`, "error");
        break;
    }
  };

  // Trigger Meta Pixel visual test event
  const handleTriggerPixelEvent = (event: string) => {
    const newLog = {
      id: `pixel-ui-${Date.now()}`,
      event,
      status: "Verified",
      url: "https://swanaya.agency/landing",
      timestamp: new Date().toLocaleTimeString(),
      details: {
        event_source: "Visual Sandbox Interface",
        session_id: "sme_pixel_session_99304",
        browser: "Chrome/124.0.0.0",
        pixel_id: "pixel_sme_773091"
      }
    };
    setPixelLogs(prev => [newLog, ...prev]);
    logToTerminal(`Visual Interface triggered Meta Pixel event: ${event}`, "success");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-violet-500/10 rounded-lg text-violet-400">
            <Terminal className="h-5 w-5" />
          </span>
          <h2 className="text-xl font-bold text-white tracking-tight">Interactive Ads Practice Console</h2>
        </div>
        <p className="text-xs text-zinc-500 mt-1">
          A dual developer console & bidding sandbox to practice keyword match mechanics, Quality Score optimizations, and Meta Pixel Conversion events.
        </p>
      </div>

      {/* Main Layout: Split screen console and diagnostic logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Vintage style Shell Console Terminal */}
        <div className="lg:col-span-7 flex flex-col h-[520px] bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between bg-zinc-900 px-4 py-2.5 border-b border-zinc-800 shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-[10px] font-mono text-zinc-400 ml-2">student@swanaya-ads-cli:~</span>
            </div>
            <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest font-bold">Bash v5.2</span>
          </div>

          {/* Terminal Output Space */}
          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-emerald-400 space-y-2.5 selection:bg-emerald-500 selection:text-black">
            {commandLogs.map((log) => {
              let colorClass = "text-zinc-400";
              if (log.type === "input") colorClass = "text-white font-bold";
              if (log.type === "error") colorClass = "text-rose-400 font-semibold";
              if (log.type === "success") colorClass = "text-emerald-400 font-semibold";
              if (log.type === "system") colorClass = "text-violet-400 font-bold";

              return (
                <div key={log.id} className="leading-relaxed whitespace-pre-wrap">
                  <span className="text-[9px] text-zinc-600 select-none mr-2">[{log.time}]</span>
                  <span className={colorClass}>{log.text}</span>
                </div>
              );
            })}
            <div ref={terminalBottomRef} />
          </div>

          {/* Terminal Input Box */}
          <form onSubmit={handleTerminalSubmit} className="flex items-center bg-zinc-900 border-t border-zinc-800 p-2.5 shrink-0">
            <span className="text-emerald-400 font-mono text-xs font-bold mr-2 select-none">student@swanaya:~$</span>
            <input
              type="text"
              autoFocus
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="Type command (e.g. 'help', 'info', 'bid --platform google --amount 1.50')"
              className="flex-1 bg-transparent border-none focus:ring-0 text-white font-mono text-xs focus:outline-none"
            />
            <button type="submit" className="text-zinc-500 hover:text-emerald-400 transition-all px-2">
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

        {/* Right Column: Visual Diagnostics & Pixel Event Logs */}
        <div className="lg:col-span-5 space-y-6">
          {/* Sub-Panel 1: Google Ads Match Type Evaluator */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Target className="h-4 w-4 text-emerald-400" /> Google Keyword Match Diagnostic
              </h3>
              <span className="text-[10px] text-zinc-500 font-mono">Interactive</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[9px] font-mono uppercase text-zinc-500 mb-1">Target Keyword Option</label>
                <input
                  type="text"
                  value={matchKw}
                  onChange={(e) => setMatchKw(e.target.value)}
                  placeholder="e.g. digital training"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white text-xs font-mono"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(["broad", "phrase", "exact"] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setMatchType(type)}
                    className={`p-1.5 rounded-lg text-[10px] font-mono font-bold capitalize transition-all border ${
                      matchType === type 
                        ? "bg-violet-600 border-violet-500 text-white" 
                        : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {type} Match
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[9px] font-mono uppercase text-zinc-500 mb-1">Incoming Search Query Term</label>
                <input
                  type="text"
                  value={matchQuery}
                  onChange={(e) => setMatchQuery(e.target.value)}
                  placeholder="e.g. study digital training in my city"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white text-xs font-mono"
                />
              </div>

              <button
                onClick={runVisualMatchTest}
                className="w-full bg-zinc-850 hover:bg-zinc-800 text-white border border-zinc-800 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
              >
                Evaluate Match trigger
              </button>

              {matchResult && (
                <div className={`p-3 rounded-xl text-xs font-mono border ${
                  matchResult.isMatch 
                    ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" 
                    : "bg-rose-500/5 border-rose-500/20 text-rose-400"
                }`}>
                  <div className="font-bold flex items-center gap-1.5 uppercase text-[10px] tracking-wider mb-1">
                    {matchResult.isMatch ? (
                      <>
                        <ShieldCheck className="h-3.5 w-3.5" /> Ad Will Trigger
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="h-3.5 w-3.5" /> Ad Will Not Trigger
                      </>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-normal">{matchResult.reason}</p>
                </div>
              )}
            </div>
          </div>

          {/* Sub-Panel 2: Meta Pixel Event Telemetry Log */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Code className="h-4 w-4 text-violet-400" /> Meta Conversion Pixel Stream
              </h3>
              <span className="text-[10px] text-rose-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span> Telemetry
              </span>
            </div>

            {/* Manual test buttons to dispatch events */}
            <div className="space-y-3">
              <div className="text-[10px] text-zinc-500 leading-normal font-sans">
                Click to trigger custom simulated browser interactions and track pixel logs on Meta Ads servers:
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "PageView", label: "View Page" },
                  { id: "AddCart", label: "Add to Cart" },
                  { id: "Lead", label: "Submit Lead" },
                  { id: "Purchase", label: "Ecom Purchase" }
                ].map((ev) => (
                  <button
                    key={ev.id}
                    onClick={() => handleTriggerPixelEvent(ev.id)}
                    className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg text-[10px] font-mono border border-zinc-800 hover:border-zinc-700 transition-all text-left flex items-center justify-between"
                  >
                    <span>{ev.label}</span>
                    <Zap className="h-3 w-3 text-amber-500 shrink-0 ml-1" />
                  </button>
                ))}
              </div>

              {/* Streaming Logs */}
              <div className="bg-zinc-900/60 rounded-xl p-3 max-h-[140px] overflow-y-auto space-y-2 border border-zinc-800/50">
                {pixelLogs.map((log) => (
                  <div key={log.id} className="text-[10px] font-mono flex items-start justify-between gap-2 border-b border-zinc-950/40 pb-1.5 last:border-0 last:pb-0">
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-extrabold text-white text-[11px]">{log.event}</span>
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1 rounded uppercase font-bold border border-emerald-500/20">
                          {log.status}
                        </span>
                      </div>
                      <div className="text-zinc-500 text-[9px] truncate max-w-[180px]">{log.url}</div>
                    </div>
                    <span className="text-zinc-600 shrink-0 text-[9px]">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
