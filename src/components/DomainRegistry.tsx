import React, { useState, FormEvent } from "react";
import { Site, DomainResult } from "../types";
import { Search, Globe, Terminal, Shield, Plus, Trash2, HelpCircle, Check, ArrowRight, Server, RefreshCw } from "lucide-react";

interface DomainRegistryProps {
  sites: Site[];
  onDomainRegistered: (siteId: string, domain: string) => void;
  onUpdateDns: (siteId: string, dnsRecords: any[]) => void;
  initialSelectedSiteId?: string | null;
}

export default function DomainRegistry({ sites, onDomainRegistered, onUpdateDns, initialSelectedSiteId }: DomainRegistryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<DomainResult[]>([]);
  const [targetSiteId, setTargetSiteId] = useState(initialSelectedSiteId || sites[0]?.id || "");
  const [registeringDomain, setRegisteringDomain] = useState<string | null>(null);
  
  // DNS record form states
  const [newRecordType, setNewRecordType] = useState<"A" | "CNAME" | "MX" | "TXT">("A");
  const [newRecordName, setNewRecordName] = useState("");
  const [newRecordValue, setNewRecordValue] = useState("");
  const [newRecordTtl, setNewRecordTtl] = useState(3600);

  // Help tooltips state
  const [tooltipText, setTooltipText] = useState<string | null>(null);

  const selectedSite = sites.find(s => s.id === targetSiteId) || sites[0];

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsSearching(true);
    try {
      const response = await fetch("/api/domains/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: searchTerm })
      });

      if (!response.ok) throw new Error("Search failed");
      const data = await response.json();
      setSearchResults(data.results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleRegister = async (domain: string) => {
    if (!targetSiteId) return;
    setRegisteringDomain(domain);

    try {
      const response = await fetch(`/api/sites/${targetSiteId}/register-domain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain })
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.error || "Failed to register domain.");
        return;
      }

      onDomainRegistered(targetSiteId, domain);
      setSearchResults([]);
      setSearchTerm("");
    } catch (err) {
      console.error(err);
    } finally {
      setRegisteringDomain(null);
    }
  };

  const handleAddDnsRecord = () => {
    if (!selectedSite) return;
    if (!newRecordName || !newRecordValue) return;

    const newRecord = {
      type: newRecordType,
      name: newRecordName,
      value: newRecordValue,
      ttl: Number(newRecordTtl)
    };

    const updatedRecords = [...selectedSite.dnsRecords, newRecord];
    onUpdateDns(selectedSite.id, updatedRecords);

    // Reset inputs
    setNewRecordName("");
    setNewRecordValue("");
  };

  const handleDeleteDnsRecord = (index: number) => {
    if (!selectedSite) return;
    const updatedRecords = selectedSite.dnsRecords.filter((_, i) => i !== index);
    onUpdateDns(selectedSite.id, updatedRecords);
  };

  const dnsExplanations = {
    "A": "A (Address) Record maps a domain (e.g. @) directly to an IPv4 address. Point this to Swanya's IP (76.76.21.21) to route traffic to your web server.",
    "CNAME": "CNAME (Canonical Name) Record acts as an alias. It routes a subdomain (e.g. 'www') to another domain name, rather than an IP.",
    "MX": "MX (Mail Exchanger) Records dictate which email server handles mail for your domain. Crucial for custom brand email accounts.",
    "TXT": "TXT (Text) Records hold arbitrary text strings. Commonly used to verify site ownership for Google Search Console, or for security records (SPF, DKIM)."
  };

  return (
    <div id="domain-registry-portal" className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Globe className="h-8 w-8 text-violet-400" />
            Instant Domain Registry
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Search for branding domains, register them instantly (100% free sandbox scholarship), and manage live DNS Zone configurations.
          </p>
        </div>

        {sites.length > 0 && (
          <div className="flex items-center gap-3">
            <label className="text-xs text-zinc-500 font-bold uppercase whitespace-nowrap">Linking Target:</label>
            <select
              value={targetSiteId}
              onChange={e => setTargetSiteId(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-lg px-3 py-2 text-sm text-white outline-none min-w-[200px]"
            >
              {sites.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} {s.domain ? `(Current: ${s.domain})` : "(Draft)"}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Domain Search & Purchase (Left Side) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 glass-panel">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Search className="h-5 w-5 text-violet-400" /> Domain Availability Search
            </h3>

            <form onSubmit={handleSearch} className="flex gap-2">
              <input 
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search domain name (e.g. coffeehouse, zenithapp)"
                className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-lg px-4 py-3 text-sm text-white outline-none"
              />
              <button 
                type="submit"
                disabled={isSearching || !searchTerm.trim()}
                className="bg-violet-600 hover:bg-violet-500 text-white px-6 rounded-lg text-sm font-semibold transition-all disabled:opacity-50"
              >
                {isSearching ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Check"}
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="mt-6 border-t border-zinc-800/80 pt-4 space-y-3">
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider block">Search Results (Free Sandbox Voucher Eligible)</span>
                
                <div className="divide-y divide-zinc-800/50 max-h-[300px] overflow-y-auto pr-2">
                  {searchResults.map((res, i) => (
                    <div key={i} className="py-3 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Globe className={`h-4 w-4 ${res.available ? "text-violet-400" : "text-zinc-600"}`} />
                        <span className={`font-mono ${res.available ? "text-white font-bold" : "text-zinc-500 line-through"}`}>{res.domain}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-zinc-400 font-mono">
                          {res.available ? "Swanya Grant: Free!" : "Already Taken"}
                        </span>
                        
                        {res.available ? (
                          <button 
                            onClick={() => handleRegister(res.domain)}
                            disabled={registeringDomain !== null || !selectedSite}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all flex items-center gap-1 active:scale-95 disabled:opacity-50"
                          >
                            {registeringDomain === res.domain ? "Linking..." : "Register & Link"}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span className="text-xs bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-lg text-zinc-500 font-mono uppercase">Unavailable</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Domain Educational Info */}
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-5 space-y-4 text-xs leading-relaxed text-zinc-400">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="h-4 w-4 text-violet-400" />
              How DNS Resolves Domain Names
            </h4>
            <p>
              Computers communicate using numeric IP addresses (e.g., <span className="text-violet-300 font-mono">76.76.21.21</span>). Humans rely on memorable domain names (e.g., <span className="text-violet-300 font-mono">coffee.com</span>). 
            </p>
            <p>
              The <b>Domain Name System (DNS)</b> translates your domain name into physical IP addresses using specialized records. By linking your sandbox site to a domain, Swanya Media sets up default routing rules so that users can view your live AI creations!
            </p>
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center gap-3 font-mono">
              <Server className="h-4 w-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[10px] text-zinc-500 block">SWANYA CLOUD IP:</span>
                <span className="text-white text-xs font-bold">76.76.21.21 (A-Record Destination)</span>
              </div>
            </div>
          </div>
        </div>

        {/* DNS Record Zone Editor (Right Side) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">DNS Zone File Manager</h3>
                  <p className="text-xs text-zinc-400">
                    {selectedSite?.domain ? `Configuring routing records for ${selectedSite.domain}` : "No active custom domain linked"}
                  </p>
                </div>
                
                {selectedSite?.domain && (
                  <span className="px-3 py-1 bg-emerald-950 border border-emerald-800 text-emerald-300 rounded-full text-[10px] font-bold font-mono">
                    Zone File Active
                  </span>
                )}
              </div>

              {!selectedSite?.domain ? (
                <div className="py-16 text-center text-zinc-500 text-xs font-mono border border-dashed border-zinc-800 rounded-xl flex flex-col justify-center items-center gap-2">
                  <Globe className="h-8 w-8 text-zinc-700 animate-pulse" />
                  <p>Configure a custom domain for your draft site to unlock the DNS Zone File manager.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Records Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono text-zinc-400">
                      <thead>
                        <tr className="border-b border-zinc-800 text-zinc-500 font-semibold">
                          <th className="pb-2">Type</th>
                          <th className="pb-2">Name</th>
                          <th className="pb-2">Value</th>
                          <th className="pb-2 text-right">TTL</th>
                          <th className="pb-2 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/50">
                        {selectedSite.dnsRecords.map((record, i) => (
                          <tr key={i} className="hover:bg-zinc-900/20 group">
                            <td className="py-2 font-bold text-violet-400 flex items-center gap-1">
                              {record.type}
                              <button 
                                onClick={() => setTooltipText(dnsExplanations[record.type])}
                                className="text-zinc-600 hover:text-zinc-400 transition-colors"
                              >
                                <HelpCircle className="h-3 w-3" />
                              </button>
                            </td>
                            <td className="py-2 text-white">{record.name}</td>
                            <td className="py-2 text-zinc-300 truncate max-w-[140px]" title={record.value}>{record.value}</td>
                            <td className="py-2 text-right text-zinc-500">{record.ttl}s</td>
                            <td className="py-2 text-right">
                              <button 
                                onClick={() => handleDeleteDnsRecord(i)}
                                className="text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-1"
                                title="Delete DNS Record"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Add record form */}
                  <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl space-y-4">
                    <span className="text-xs text-zinc-400 font-bold uppercase block flex items-center gap-1.5">
                      <Plus className="h-4 w-4 text-violet-400" /> Add Custom DNS Record
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 font-bold mb-1">TYPE</label>
                        <select 
                          value={newRecordType}
                          onChange={e => setNewRecordType(e.target.value as any)}
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded px-2.5 py-1.5 text-white outline-none"
                        >
                          <option value="A">A</option>
                          <option value="CNAME">CNAME</option>
                          <option value="MX">MX</option>
                          <option value="TXT">TXT</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] text-zinc-500 font-bold mb-1">NAME (HOST)</label>
                        <input 
                          type="text"
                          value={newRecordName}
                          onChange={e => setNewRecordName(e.target.value)}
                          placeholder="e.g. @ or www or v1"
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded px-2.5 py-1.5 text-white outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] text-zinc-500 font-bold mb-1">TTL</label>
                        <select 
                          value={newRecordTtl}
                          onChange={e => setNewRecordTtl(Number(e.target.value))}
                          className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded px-2.5 py-1.5 text-white outline-none"
                        >
                          <option value={600}>10 min</option>
                          <option value={3600}>1 hour</option>
                          <option value={14400}>4 hours</option>
                          <option value={86400}>1 day</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-500 font-bold mb-1">VALUE (DESTINATION)</label>
                      <input 
                        type="text"
                        value={newRecordValue}
                        onChange={e => setNewRecordValue(e.target.value)}
                        placeholder="e.g. 76.76.21.21 or mail-server.local"
                        className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded px-3 py-1.5 text-white outline-none"
                      />
                    </div>

                    <button 
                      onClick={handleAddDnsRecord}
                      disabled={!newRecordName || !newRecordValue}
                      className="bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all disabled:opacity-50 flex items-center gap-1 ml-auto"
                    >
                      Add Record
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* DNS Explanation Tooltip box */}
            {selectedSite?.domain && (
              <div className="mt-4 pt-4 border-t border-zinc-800/80">
                <div className="bg-violet-950/20 border border-violet-800/40 rounded-lg p-3 text-[11px] text-zinc-400 relative">
                  <span className="text-violet-400 font-bold block mb-1">💡 DNS Type Explainer:</span>
                  <p className="leading-relaxed">
                    {tooltipText || "Click any question mark next to a record type to read exactly how it operates."}
                  </p>
                  {tooltipText && (
                    <button 
                      onClick={() => setTooltipText(null)}
                      className="absolute top-2 right-2 text-zinc-500 hover:text-zinc-300 font-bold text-xs px-1"
                    >
                      Dismiss
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
