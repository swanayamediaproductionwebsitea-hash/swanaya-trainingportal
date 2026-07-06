import { useState, useEffect, useRef } from "react";
import { Site } from "../types";
import { LineChart, ToggleLeft, ToggleRight, Info, Search, Terminal, ArrowUpRight, Activity, Globe, CheckCircle2, AlertTriangle } from "lucide-react";
import SearchConsoleHeatmap from "./SearchConsoleHeatmap";

interface SearchConsoleProps {
  sites: Site[];
  onToggleIndexing: (siteId: string, indexing: boolean) => void;
}

interface CrawlLog {
  timestamp: string;
  type: "info" | "success" | "warn" | "error";
  message: string;
}

const getGrowthRates = (keyword: string) => {
  let hash = 0;
  for (let i = 0; i < keyword.length; i++) {
    hash = keyword.charCodeAt(i) + ((hash << 5) - hash);
  }
  const val = Math.abs(hash);
  const rate1 = ((val % 25) + 5).toFixed(1);
  const rate2 = (((val * 3) % 20) - 3).toFixed(1);
  const rate3 = (((val * 7) % 15) + 2).toFixed(1);
  const sign2 = parseFloat(rate2) >= 0 ? "+" : "";
  const valueEst = ((val % 5) + 1.25).toFixed(2);
  
  return {
    rates: [
      { day: "Today vs Yesterday", rate: `+${rate1}%`, isPositive: true },
      { day: "Yesterday vs Day Before", rate: `${sign2}${rate2}%`, isPositive: parseFloat(rate2) >= 0 },
      { day: "Prior 24h Interval", rate: `+${rate3}%`, isPositive: true }
    ],
    valueEst
  };
};

export default function SearchConsole({ sites, onToggleIndexing }: SearchConsoleProps) {
  const [selectedSiteId, setSelectedSiteId] = useState(sites[0]?.id || "");
  const [crawlLogs, setCrawlLogs] = useState<CrawlLog[]>([]);
  const [isCrawling, setIsCrawling] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const selectedSite = sites.find(s => s.id === selectedSiteId) || sites[0];

  // Initialize logs on load
  useEffect(() => {
    if (selectedSite) {
      const initialLogs: CrawlLog[] = [
        { timestamp: "09:30:12", type: "info", message: `Initializing Googlebot Crawler for https://${selectedSite.domain || "sandbox-preview.swanyahost.local"}` },
        { timestamp: "09:30:14", type: "info", message: "Fetching /robots.txt..." },
        { timestamp: "09:30:15", type: "success", message: "robots.txt verified: Allowed (User-agent: * Allow: /)" },
        { timestamp: "09:30:17", type: "info", message: "Downloading primary document HTML (Size: 4.2KB)" },
        { timestamp: "09:30:20", type: "success", message: `Successfully parsed document titles: "${selectedSite.seoTitle}"` },
        { timestamp: "09:30:22", type: "success", message: `Extracted targeted keywords: ${selectedSite.keywords.slice(0, 3).join(", ")}` },
        { timestamp: "09:30:25", type: "info", message: "Updating Google Search index cluster..." }
      ];
      setCrawlLogs(initialLogs);
    }
  }, [selectedSiteId]);

  // Handle auto scrolling of logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [crawlLogs]);

  // Simulate ongoing crawl requests when indexing is active
  useEffect(() => {
    if (!selectedSite || !selectedSite.indexing) return;

    const interval = setInterval(() => {
      const paths = ["/", "/features", "/pricing", "/contact", "/api/data"];
      const randomPath = paths[Math.floor(Math.random() * paths.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      
      const newLog: CrawlLog = {
        timestamp: timeStr,
        type: Math.random() > 0.15 ? "success" : "info",
        message: `Googlebot requested ${randomPath} - Status 200 OK - Rendered elements successfully.`
      };

      setCrawlLogs(prev => [...prev.slice(-30), newLog]); // Keep last 30 logs
    }, 4000);

    return () => clearInterval(interval);
  }, [selectedSiteId, selectedSite?.indexing]);

  // Trigger manual re-crawl simulation
  const triggerManualCrawl = () => {
    if (!selectedSite) return;
    setIsCrawling(true);
    
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    
    setCrawlLogs(prev => [
      ...prev,
      { timestamp: timeStr, type: "info", message: "🔄 Manual Indexing Request received." },
      { timestamp: timeStr, type: "info", message: "Scanning page structural grids for accessibility..." }
    ]);

    setTimeout(() => {
      const completionTime = new Date().toTimeString().split(" ")[0];
      setCrawlLogs(prev => [
        ...prev,
        { 
          timestamp: completionTime, 
          type: "success", 
          message: `✅ Re-crawl complete. Mobile Friendly: YES. Keyword density optimal for: "${selectedSite.keywords[0]}"` 
        }
      ]);
      setIsCrawling(false);
    }, 2000);
  };

  const handleToggle = () => {
    if (!selectedSite) return;
    const nextState = !selectedSite.indexing;
    onToggleIndexing(selectedSite.id, nextState);

    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];

    if (!nextState) {
      setCrawlLogs(prev => [
        ...prev,
        { timestamp: timeStr, type: "warn", message: "⚠️ INDEX DISALLOWED: Modified robots.txt to Disallow: /" },
        { timestamp: timeStr, type: "error", message: "Googlebot crawler blocked. Removal from Search Core scheduled." }
      ]);
    } else {
      setCrawlLogs(prev => [
        ...prev,
        { timestamp: timeStr, type: "success", message: "🚀 INDEX ALLOWED: robots.txt updated to Allow: /" },
        { timestamp: timeStr, type: "info", message: "Googlebot re-queue initiated. Crawling scheduled." }
      ]);
    }
  };

  if (!selectedSite) {
    return (
      <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-8 text-center text-zinc-400">
        <LineChart className="h-12 w-12 text-zinc-600 mx-auto mb-3 animate-pulse" />
        <p>No sandbox websites generated yet. Create a website inside the builder to view its Search Console telemetry.</p>
      </div>
    );
  }

  // Calculate sum of clicks and impressions
  const totalClicks = selectedSite.stats?.reduce((sum, s) => sum + s.clicks, 0) || 0;
  const totalImpressions = selectedSite.stats?.reduce((sum, s) => sum + s.impressions, 0) || 0;
  const averageCtr = totalImpressions > 0 ? parseFloat(((totalClicks / totalImpressions) * 100).toFixed(1)) : 0;
  const averagePosition = selectedSite.stats?.length 
    ? parseFloat((selectedSite.stats.reduce((sum, s) => sum + s.position, 0) / selectedSite.stats.length).toFixed(1)) 
    : 0;

  // Max value for scaling SVG chart
  const maxImpression = Math.max(...(selectedSite.stats?.map(s => s.impressions) || [100]));
  const maxClick = Math.max(...(selectedSite.stats?.map(s => s.clicks) || [10]));

  return (
    <div id="google-search-console-portal" className="space-y-6">
      {/* Site Selection Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <LineChart className="h-8 w-8 text-violet-400" />
            Google Search Engine Console
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Analyze organic search index performance, monitor queries driving traffic, and simulate active SEO indexing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs text-zinc-500 font-bold uppercase whitespace-nowrap">Website Select:</label>
          <select
            value={selectedSiteId}
            onChange={e => setSelectedSiteId(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-lg px-3 py-2 text-sm text-white outline-none min-w-[200px]"
          >
            {sites.map(s => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.domain || "Draft"})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
          <span className="text-xs text-zinc-500 font-semibold block uppercase">Total Clicks</span>
          <div className="text-2xl font-bold text-[#34d399] mt-1 font-mono">
            {selectedSite.domain ? totalClicks.toLocaleString() : "0"}
          </div>
          <span className="text-[10px] text-zinc-400 mt-2 block flex items-center gap-1 font-mono">
            <ArrowUpRight className="h-3 w-3 text-emerald-400" /> +14.2% vs last week
          </span>
          <div className="absolute -right-2 -bottom-2 opacity-5">
            <Search className="h-16 w-16 text-[#34d399]" />
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
          <span className="text-xs text-zinc-500 font-semibold block uppercase">Total Impressions</span>
          <div className="text-2xl font-bold text-violet-400 mt-1 font-mono">
            {selectedSite.domain ? totalImpressions.toLocaleString() : "0"}
          </div>
          <span className="text-[10px] text-zinc-400 mt-2 block flex items-center gap-1 font-mono">
            <ArrowUpRight className="h-3 w-3 text-violet-400" /> +28.5% vs last week
          </span>
          <div className="absolute -right-2 -bottom-2 opacity-5">
            <Globe className="h-16 w-16 text-violet-400" />
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
          <span className="text-xs text-zinc-500 font-semibold block uppercase">Average CTR</span>
          <div className="text-2xl font-bold text-cyan-400 mt-1 font-mono">
            {selectedSite.domain ? `${averageCtr}%` : "0%"}
          </div>
          <span className="text-[10px] text-zinc-400 mt-2 block font-mono">
            Clicks / Impressions ratio
          </span>
          <div className="absolute -right-2 -bottom-2 opacity-5">
            <Activity className="h-16 w-16 text-cyan-400" />
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
          <span className="text-xs text-zinc-500 font-semibold block uppercase">Average Position</span>
          <div className="text-2xl font-bold text-amber-400 mt-1 font-mono">
            {selectedSite.domain ? averagePosition : "0.0"}
          </div>
          <span className="text-[10px] text-zinc-400 mt-2 block font-mono">
            Rank in organic search results
          </span>
          <div className="absolute -right-2 -bottom-2 opacity-5">
            <Info className="h-16 w-16 text-amber-400" />
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SVG Performance Chart */}
        <div className="lg:col-span-8 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4 border-b border-zinc-800/80 pb-4">
            <div>
              <h4 className="text-sm font-semibold text-white">Search Performance Over Time</h4>
              <p className="text-xs text-zinc-400">Daily organic impression and click frequency</p>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-violet-400">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-400 block"></span> Impressions
              </span>
              <span className="flex items-center gap-1.5 text-[#34d399]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] block"></span> Clicks
              </span>
            </div>
          </div>

          {selectedSite.domain && selectedSite.stats && selectedSite.stats.length > 0 ? (
            <div className="relative w-full h-[240px] pt-4 select-none">
              <svg viewBox="0 0 100 45" className="w-full h-full overflow-visible">
                {/* Horizontal Grid lines */}
                <line x1="0" y1="5" x2="100" y2="5" stroke="#27272a" strokeWidth="0.1" />
                <line x1="0" y1="18" x2="100" y2="18" stroke="#27272a" strokeWidth="0.1" />
                <line x1="0" y1="31" x2="100" y2="31" stroke="#27272a" strokeWidth="0.1" />
                <line x1="0" y1="44" x2="100" y2="44" stroke="#27272a" strokeWidth="0.1" />

                {/* Draw Areas for Impressions */}
                <polygon
                  fill="url(#impressionGrad)"
                  opacity="0.15"
                  points={`
                    0,44
                    ${selectedSite.stats.map((s, idx) => {
                      const x = (idx / (selectedSite.stats.length - 1)) * 100;
                      const y = 44 - (s.impressions / maxImpression) * 35;
                      return `${x},${y}`;
                    }).join(" ")}
                    100,44
                  `}
                />

                {/* Draw Line for Impressions */}
                <polyline
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="0.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={selectedSite.stats.map((s, idx) => {
                    const x = (idx / (selectedSite.stats.length - 1)) * 100;
                    const y = 44 - (s.impressions / maxImpression) * 35;
                    return `${x},${y}`;
                  }).join(" ")}
                />

                {/* Draw Line for Clicks */}
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="0.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={selectedSite.stats.map((s, idx) => {
                    const x = (idx / (selectedSite.stats.length - 1)) * 100;
                    const y = 44 - (s.clicks / maxClick) * 35;
                    return `${x},${y}`;
                  }).join(" ")}
                />

                {/* Data Points Tooltips (simplified representation) */}
                {selectedSite.stats.map((s, idx) => {
                  const x = (idx / (selectedSite.stats.length - 1)) * 100;
                  const yImp = 44 - (s.impressions / maxImpression) * 35;
                  const yClick = 44 - (s.clicks / maxClick) * 35;
                  return (
                    <g key={idx} className="group cursor-pointer">
                      <circle cx={x} cy={yImp} r="0.8" fill="#a78bfa" stroke="#09090b" strokeWidth="0.2" />
                      <circle cx={x} cy={yClick} r="0.8" fill="#34d399" stroke="#09090b" strokeWidth="0.2" />
                    </g>
                  );
                })}

                {/* Definitions */}
                <defs>
                  <linearGradient id="impressionGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* X Axis Labels */}
              <div className="flex justify-between text-[10px] text-zinc-500 font-mono mt-2 pt-2 border-t border-zinc-900">
                {selectedSite.stats.map((s, idx) => (
                  <span key={idx}>{s.date.split("-").slice(1).join("/")}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 min-h-[240px] flex flex-col justify-center items-center text-center p-6 bg-zinc-950/30 border border-dashed border-zinc-800 rounded-xl my-2">
              <Globe className="h-10 w-10 text-zinc-700 mb-2 animate-bounce" />
              <p className="text-xs text-zinc-400 font-semibold">Inactive Website Sandbox</p>
              <p className="text-[10px] text-zinc-500 max-w-sm mt-1">
                This site is in draft state. Connect a domain in the <b>Domain Registry</b> to activate hosting and populate simulated indexing dashboards!
              </p>
            </div>
          )}
        </div>

        {/* Indexing Controls & Crawler Logging */}
        <div className="lg:col-span-4 bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-bold uppercase block">Google Indexing Controller</span>
              
              <button 
                onClick={handleToggle}
                className="focus:outline-none transition-transform active:scale-95"
                title={selectedSite.indexing ? "Disable Google Indexing" : "Enable Google Indexing"}
              >
                {selectedSite.indexing ? (
                  <ToggleRight className="h-8 w-8 text-emerald-400" />
                ) : (
                  <ToggleLeft className="h-8 w-8 text-zinc-600" />
                )}
              </button>
            </div>

            <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 font-medium">Index Status:</span>
                <span className={`font-mono font-bold ${selectedSite.indexing ? "text-emerald-400" : "text-red-400"}`}>
                  {selectedSite.indexing ? "INDEXING COMPLIANT" : "DISALLOWED / BLOCKED"}
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                When active, Googlebot actively checks your landing page and registers impressions. If disabled, robots.txt blocks crawling, halting organic traffic telemetry.
              </p>
            </div>
          </div>

          {/* Real-time Crawler Logs */}
          <div className="pt-4 border-t border-zinc-800 mt-4 flex-1 flex flex-col">
            <span className="text-xs text-zinc-400 font-bold uppercase mb-2 flex items-center gap-1.5">
              <Terminal className="h-4 w-4 text-violet-400" /> Googlebot Crawler Logs
            </span>
            
            <div 
              ref={logContainerRef}
              className="flex-1 bg-zinc-950 p-3 rounded-lg border border-zinc-800 font-mono text-[9px] h-32 overflow-y-auto space-y-1.5"
            >
              {crawlLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed flex items-start gap-1.5">
                  <span className="text-zinc-600 shrink-0 select-none">[{log.timestamp}]</span>
                  <span className={
                    log.type === "success" ? "text-emerald-400 font-bold" :
                    log.type === "warn" ? "text-amber-400 font-bold" :
                    log.type === "error" ? "text-red-400 font-bold" : "text-zinc-400"
                  }>
                    {log.message}
                  </span>
                </div>
              ))}
            </div>

            <button 
              onClick={triggerManualCrawl}
              disabled={isCrawling}
              className="w-full mt-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold py-2 rounded-lg text-xs transition-all disabled:opacity-50"
            >
              {isCrawling ? "Executing Crawler Audit..." : "Request Manual Googlebot Crawl"}
            </button>
          </div>
        </div>
      </div>

      {/* Weekly Activity Heatmap */}
      {selectedSite.domain && selectedSite.stats && selectedSite.stats.length > 0 && (
        <SearchConsoleHeatmap stats={selectedSite.stats} />
      )}

      {/* Keywords Performance Table */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
        <h4 className="text-sm font-semibold text-white mb-4">Top organic queries bringing traffic to your site</h4>
        
        {selectedSite.domain && selectedSite.keywordRankings && selectedSite.keywordRankings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono text-zinc-400">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Search Query</th>
                  <th className="py-3 px-4 text-right">Impressions</th>
                  <th className="py-3 px-4 text-right">Clicks</th>
                  <th className="py-3 px-4 text-right">Average Position</th>
                  <th className="py-3 px-4 text-right">CTR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {selectedSite.keywordRankings.map((kw, i) => {
                  const ctr = kw.impressions > 0 ? parseFloat(((kw.clicks / kw.impressions) * 100).toFixed(1)) : 0;
                  const trends = getGrowthRates(kw.keyword);
                  return (
                    <tr key={i} className="hover:bg-zinc-900/30 transition-all">
                      <td className="py-3 px-4 text-white font-semibold flex items-center gap-2 relative group/trend cursor-help">
                        <Search className="h-3 w-3 text-violet-400" /> {kw.keyword}
                        <span className="inline-flex items-center gap-1 text-[9px] text-violet-400 bg-violet-950/40 border border-violet-800/60 px-1.5 py-0.5 rounded ml-2 font-sans font-normal">
                          <Activity className="h-2.5 w-2.5 animate-pulse" /> Trend
                        </span>

                        {/* Hover-based Tooltip */}
                        <div className="absolute left-1/2 bottom-full mb-2 hidden group-hover/trend:block bg-zinc-950 border border-zinc-800 text-zinc-100 p-4 rounded-xl shadow-2xl z-50 w-64 text-xs font-sans space-y-3 pointer-events-none transition-all duration-200 -translate-x-1/2">
                          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                            <span className="font-bold text-white tracking-tight flex items-center gap-1">
                              <Activity className="h-3.5 w-3.5 text-violet-400" /> Growth Rates
                            </span>
                            <span className="text-[9px] text-zinc-500 font-mono uppercase">Telemetry</span>
                          </div>
                          
                          <p className="text-[11px] text-zinc-400 leading-normal">
                            Detailed daily organic search trends for <b className="text-violet-300 font-mono">"{kw.keyword}"</b>:
                          </p>

                          <div className="space-y-2 border-t border-zinc-900 pt-2">
                            {trends.rates.map((g, idx) => (
                              <div key={idx} className="flex justify-between items-center text-[11px]">
                                <span className="text-zinc-500">{g.day}</span>
                                <span className={`font-semibold font-mono ${g.isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                  {g.rate}
                                </span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="border-t border-zinc-900 pt-2 flex items-center justify-between">
                            <span className="text-[10px] text-zinc-500 font-mono">Value index:</span>
                            <span className="text-[11px] text-emerald-400 font-bold font-mono">
                              ${trends.valueEst} / click
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right text-zinc-300">{kw.impressions.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-[#34d399] font-bold">{kw.clicks.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-amber-400 font-bold">{kw.position}</td>
                      <td className="py-3 px-4 text-right text-cyan-400">{ctr}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-zinc-600 font-mono text-xs border border-dashed border-zinc-800 rounded-xl">
            <AlertTriangle className="h-6 w-6 text-zinc-700 mx-auto mb-2" />
            No keywords registered. Launch your draft website by linking a domain to collect keyword ranking telemetries.
          </div>
        )}
      </div>
    </div>
  );
}
