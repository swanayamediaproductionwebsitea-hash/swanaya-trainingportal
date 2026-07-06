import React, { useState, FormEvent } from "react";
import { Site } from "../types";
import { Play, Sparkles, Terminal, CheckCircle2, Laptop, Tablet, Code, ExternalLink, ArrowRight, ArrowLeft } from "lucide-react";

interface WebsiteBuilderProps {
  onSiteCreated: (site: Site) => void;
  onNavigateToDomain: (siteId: string, siteName: string) => void;
  sites: Site[];
}

export default function WebsiteBuilder({ onSiteCreated, onNavigateToDomain, sites }: WebsiteBuilderProps) {
  const [name, setName] = useState("");
  const [niche, setNiche] = useState("SaaS Platform");
  const [description, setDescription] = useState("");
  const [primaryColor, setPrimaryColor] = useState("violet");
  const [theme, setTheme] = useState("dark");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  // Preview states
  const [previewSite, setPreviewSite] = useState<Site | null>(null);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "seo">("preview");
  const [copied, setCopied] = useState(false);

  const generationSteps = [
    "Establishing brand tone and positioning...",
    "Querying server-side Gemini API...",
    "Synthesizing high-converting copy & headlines...",
    "Injecting responsive Tailwind CSS grids...",
    "Writing structured lead generation components...",
    "Optimizing search engine indexing rules..."
  ];

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsGenerating(true);
    setGenerationStep(0);
    setError(null);

    // Simulate stepping through progress
    const interval = setInterval(() => {
      setGenerationStep(prev => {
        if (prev < generationSteps.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 1500);

    try {
      const response = await fetch("/api/generate-website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          niche,
          description,
          primaryColor,
          theme
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate website.");
      }

      const data = await response.json();
      clearInterval(interval);
      onSiteCreated(data.site);
      setPreviewSite(data.site);
      setActiveTab("preview");
    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || "Something went wrong.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyCode = () => {
    if (!previewSite) return;
    navigator.clipboard.writeText(previewSite.html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="website-builder-portal" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-violet-400" />
            Swanya Instant AI Builder
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Instantly spin up high-converting landing pages styled with Tailwind CSS, pre-loaded with SEO copy and custom structure.
          </p>
        </div>
        
        {previewSite && (
          <button 
            onClick={() => setPreviewSite(null)}
            className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 px-4 py-2 rounded-lg transition-all self-start md:self-auto"
          >
            <ArrowLeft className="h-4 w-4" /> Build Another Site
          </button>
        )}
      </div>

      {!previewSite ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Builder Form */}
          <div className="lg:col-span-5 bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-6 glass-panel">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Terminal className="h-5 w-5 text-violet-400" /> Site Configuration
            </h3>
            
            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Business Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Nova Coffee, Zenith Tech, Apex Legal"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 rounded-lg px-4 py-3 text-sm text-white outline-none transition-all"
                  required
                  disabled={isGenerating}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Business Niche</label>
                <select 
                  value={niche}
                  onChange={e => setNiche(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 rounded-lg px-4 py-3 text-sm text-white outline-none transition-all"
                  disabled={isGenerating}
                >
                  <option value="SaaS Platform">SaaS Platform / Software</option>
                  <option value="Specialty Coffee Shop">Specialty Coffee Shop</option>
                  <option value="Digital Agency">Digital Agency</option>
                  <option value="E-Commerce Store">E-Commerce Store</option>
                  <option value="Boutique Gym / Fitness">Boutique Gym / Fitness</option>
                  <option value="Consulting / Professional Services">Consulting / Professional Services</option>
                  <option value="Real Estate">Real Estate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Business Description & Core Offer (Optional)</label>
                <textarea 
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe your target audience and core value proposition to refine the copy..."
                  className="w-full h-24 bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 rounded-lg p-3 text-sm text-white outline-none transition-all resize-none"
                  disabled={isGenerating}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Accent Color</label>
                  <select 
                    value={primaryColor}
                    onChange={e => setPrimaryColor(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    disabled={isGenerating}
                  >
                    <option value="violet">Violet Accent</option>
                    <option value="emerald">Emerald Accent</option>
                    <option value="rose">Rose Accent</option>
                    <option value="amber">Amber Accent</option>
                    <option value="cyan">Cyan Accent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Color Theme</label>
                  <select 
                    value={theme}
                    onChange={e => setTheme(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    disabled={isGenerating}
                  >
                    <option value="dark">True Obsidian (Dark)</option>
                    <option value="light">Crisp Slate (Light)</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="bg-red-950/40 border border-red-800/80 rounded-lg p-3 text-xs text-red-300">
                  {error}
                </div>
              )}

              <button 
                type="submit"
                disabled={isGenerating || !name.trim()}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold py-4 rounded-lg text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-violet-900/20 active:scale-95"
              >
                <Sparkles className="h-4 w-4" />
                {isGenerating ? "Building Your Sandbox Website..." : "Generate Instant Website"}
              </button>
            </form>
          </div>

          {/* Builder Explanation & Logs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {isGenerating ? (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 h-full flex flex-col justify-center items-center text-center space-y-6">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-violet-900/30"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-t-violet-400 animate-spin"></div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-white">Generating Website Sandbox</h4>
                  <p className="text-xs text-zinc-400 font-mono max-w-md">
                    [SWANYA-BUILD-LOG] {generationSteps[generationStep]}
                  </p>
                </div>

                {/* Progress Visualizer */}
                <div className="w-full max-w-md bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-violet-500 to-indigo-500 h-1.5 rounded-full transition-all duration-1000"
                    style={{ width: `${((generationStep + 1) / generationSteps.length) * 100}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-left max-w-sm text-xs font-mono text-zinc-500 pt-4 border-t border-zinc-900 w-full">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`h-3 w-3 ${generationStep >= 1 ? "text-emerald-400" : "text-zinc-700"}`} /> Gemini Call: OK
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`h-3 w-3 ${generationStep >= 3 ? "text-emerald-400" : "text-zinc-700"}`} /> Tailwind Grid: OK
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`h-3 w-3 ${generationStep >= 4 ? "text-emerald-400" : "text-zinc-700"}`} /> Lead Form: OK
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`h-3 w-3 ${generationStep >= 5 ? "text-emerald-400" : "text-zinc-700"}`} /> SEO Ready: OK
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6 h-full flex flex-col justify-between">
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 space-y-6">
                  <h4 className="text-md font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    How Does the Instant Builder Work?
                  </h4>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="h-8 w-8 rounded-full bg-violet-950 flex items-center justify-center text-xs text-violet-300 font-mono shrink-0">1</div>
                      <div>
                        <h5 className="text-sm font-semibold text-white">AI Content Generation</h5>
                        <p className="text-xs text-zinc-400 mt-1">
                          We send your business context to Gemini. The model analyzes your niche to draft strategic headlines, clear benefits, convincing social proof, and functional lead captures.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="h-8 w-8 rounded-full bg-violet-950 flex items-center justify-center text-xs text-violet-300 font-mono shrink-0">2</div>
                      <div>
                        <h5 className="text-sm font-semibold text-white">Tailwind CSS Compilation</h5>
                        <p className="text-xs text-zinc-400 mt-1">
                          The generated layout uses inline Tailwind utility classes. This delivers immediate, zero-build styles, ensuring fast performance and an adaptive, responsive grid.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="h-8 w-8 rounded-full bg-violet-950 flex items-center justify-center text-xs text-violet-300 font-mono shrink-0">3</div>
                      <div>
                        <h5 className="text-sm font-semibold text-white">Domain &amp; DNS Interfacing</h5>
                        <p className="text-xs text-zinc-400 mt-1">
                          Once generated, you can register a custom domain inside the portal. Linking a domain configures DNS records, and toggling Google Indexing triggers live Googlebot crawlers!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pre-existing sites link */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-semibold text-white">Have pre-loaded sandbox sites?</h5>
                    <p className="text-xs text-zinc-400 mt-0.5">Explore search engine simulation and DNS settings right away.</p>
                  </div>
                  <div className="flex gap-2">
                    {sites.map(s => (
                      <button 
                        key={s.id} 
                        onClick={() => setPreviewSite(s)}
                        className="text-xs bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 px-3 py-1.5 rounded-lg transition-all"
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Preview Portal Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
              <div>
                <span className="text-xs text-zinc-500 font-medium">ACTIVE SITE</span>
                <h4 className="text-lg font-bold text-white tracking-tight">{previewSite.name}</h4>
                <p className="text-xs text-zinc-400 font-mono mt-0.5">{previewSite.niche}</p>
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-2">
                <span className="text-xs text-zinc-500 font-medium block">WORKSPACE NAVIGATION</span>
                <button 
                  onClick={() => setActiveTab("preview")}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${activeTab === "preview" ? "bg-violet-600 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"}`}
                >
                  <Laptop className="h-4 w-4" /> Live Web Preview
                </button>
                <button 
                  onClick={() => setActiveTab("code")}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${activeTab === "code" ? "bg-violet-600 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"}`}
                >
                  <Code className="h-4 w-4" /> Inspect Tailwind Code
                </button>
                <button 
                  onClick={() => setActiveTab("seo")}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${activeTab === "seo" ? "bg-violet-600 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"}`}
                >
                  <Terminal className="h-4 w-4" /> SEO &amp; Ad Keywords
                </button>
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-3">
                <span className="text-xs text-zinc-500 font-medium block">sandbox status</span>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Status</span>
                  <span className={`font-mono font-bold uppercase ${previewSite.domain ? "text-emerald-400" : "text-amber-400"}`}>
                    {previewSite.domain ? "ACTIVE / LIVE" : "DRAFT"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Domain</span>
                  <span className="font-mono text-zinc-300">
                    {previewSite.domain || "None linked"}
                  </span>
                </div>
              </div>

              {!previewSite.domain && (
                <button 
                  onClick={() => onNavigateToDomain(previewSite.id, previewSite.name)}
                  className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 active:scale-95 shadow-md shadow-emerald-950/20"
                >
                  🔗 Register Custom Domain
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Quick SEO Tips */}
            <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-xl p-4 text-xs space-y-2">
              <span className="text-violet-400 font-bold block">💡 Ads Placement Tip</span>
              <p className="text-zinc-400 leading-relaxed">
                Google Ads performs best when your Landing Page headlines match your search keywords. Your generated page contains customized headers matching: <span className="text-zinc-300 font-mono font-bold">"{previewSite.keywords[0]}"</span>.
              </p>
            </div>
          </div>

          {/* Core Panel Preview/Code */}
          <div className="lg:col-span-9 flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden min-h-[550px]">
            {/* Tab top status bar */}
            <div className="bg-zinc-950 border-b border-zinc-800 px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 block"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 block"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80 block"></span>
                </div>
                <div className="bg-zinc-900 text-zinc-400 font-mono text-xs px-3 py-1 rounded-md ml-4 border border-zinc-800 flex items-center gap-2 max-w-sm truncate">
                  <span className="text-emerald-400 font-bold">https://</span>
                  {previewSite.domain || "sandbox-preview.swanyahost.local"}/
                </div>
              </div>

              {activeTab === "preview" && (
                <div className="flex border border-zinc-800 rounded-lg p-0.5 bg-zinc-900 text-xs">
                  <button 
                    onClick={() => setPreviewMode("desktop")}
                    className={`p-1.5 rounded-md transition-all ${previewMode === "desktop" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
                    title="Desktop Preview"
                  >
                    <Laptop className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setPreviewMode("mobile")}
                    className={`p-1.5 rounded-md transition-all ${previewMode === "mobile" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
                    title="Mobile Preview"
                  >
                    <Tablet className="h-4 w-4" />
                  </button>
                </div>
              )}

              {activeTab === "code" && (
                <button 
                  onClick={copyCode}
                  className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                >
                  {copied ? "Copied!" : "Copy Code"}
                </button>
              )}
            </div>

            {/* Tab body content */}
            <div className="flex-1 p-1 bg-zinc-950 flex justify-center items-stretch overflow-hidden">
              {activeTab === "preview" && (
                <div 
                  className={`transition-all duration-300 self-center flex-1 h-full flex justify-center ${previewMode === "mobile" ? "max-w-[360px] border-x border-zinc-800 shadow-2xl h-[480px] my-4 rounded-2xl overflow-hidden" : "w-full"}`}
                >
                  <iframe 
                    title="Sandbox Website Preview"
                    srcDoc={`
                      <!DOCTYPE html>
                      <html>
                        <head>
                          <meta charset="utf-8">
                          <script src="https://cdn.tailwindcss.com"></script>
                        </head>
                        <body>
                          ${previewSite.html}
                        </body>
                      </html>
                    `}
                    className="w-full h-full bg-zinc-950"
                  />
                </div>
              )}

              {activeTab === "code" && (
                <div className="flex-1 overflow-auto p-4 font-mono text-xs text-zinc-400 bg-zinc-950 h-full">
                  <pre className="whitespace-pre-wrap select-all">{previewSite.html}</pre>
                </div>
              )}

              {activeTab === "seo" && (
                <div className="flex-1 p-6 space-y-6 bg-zinc-900/20 text-sm overflow-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h5 className="text-md font-bold text-white border-b border-zinc-800 pb-2">Meta Information</h5>
                      
                      <div>
                        <span className="text-xs text-zinc-500 font-semibold block uppercase">SEO Meta Title</span>
                        <p className="text-white font-medium mt-1 p-3 bg-zinc-950 border border-zinc-800 rounded-lg">{previewSite.seoTitle}</p>
                        <span className="text-[10px] text-zinc-500 mt-1 block">Character count: {previewSite.seoTitle.length} (Recommended: 50-60)</span>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-500 font-semibold block uppercase">SEO Meta Description</span>
                        <p className="text-zinc-300 text-xs mt-1 p-3 bg-zinc-950 border border-zinc-800 rounded-lg leading-relaxed">{previewSite.seoDescription}</p>
                        <span className="text-[10px] text-zinc-500 mt-1 block">Character count: {previewSite.seoDescription.length} (Recommended: 150-160)</span>
                      </div>

                      <div>
                        <span className="text-xs text-zinc-500 font-semibold block uppercase">Marketing Tagline</span>
                        <p className="text-violet-400 font-semibold italic mt-1">"{previewSite.tagline}"</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-md font-bold text-white border-b border-zinc-800 pb-2">Indexing &amp; Ads Keywords</h5>
                      
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        These are the high-intent keywords that Gemini extracted based on your niche. They are automatically mapped into the Search Console crawler to generate organic search simulations.
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {previewSite.keywords.map((kw, i) => (
                          <span key={i} className="px-3 py-1.5 bg-violet-950/40 border border-violet-800/80 rounded-full text-xs text-violet-300 font-mono">
                            🔍 {kw}
                          </span>
                        ))}
                      </div>

                      <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-3 mt-4">
                        <span className="text-xs text-zinc-400 font-semibold block">SEARCH SNIPPET MOCK</span>
                        <div className="space-y-1">
                          <span className="text-xs text-zinc-500 block truncate">https://{previewSite.domain || "sandbox-preview.swanyahost.local"}</span>
                          <h4 className="text-sm font-bold text-[#8ab4f8] hover:underline cursor-pointer leading-snug">{previewSite.seoTitle}</h4>
                          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{previewSite.seoDescription}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
