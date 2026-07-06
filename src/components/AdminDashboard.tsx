import React, { useState, useEffect } from "react";
import { 
  Users, Monitor, Percent, Award, Search, RefreshCw, 
  UserPlus, Play, CheckCircle2, AlertCircle, TrendingUp, 
  MapPin, Clock, ArrowUpRight, BookOpen, Layers, DollarSign,
  ChevronDown, ChevronUp, BarChart2, Activity, ShieldAlert, Lock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import * as d3 from "d3";

interface StudentProgress {
  googleAds: number; // percentage completed
  metaSuite: number;  // percentage completed
  analytics: number;  // percentage completed
}

interface Student {
  id: string;
  name: string;
  email: string;
  enrolledDate: string;
  status: "Active" | "Inactive" | "Certified";
  lastActiveSandbox: string;
  progress: StudentProgress;
  quizScores: Record<string, number>;
  walletBalance: number;
}

const INITIAL_STUDENTS: Student[] = [
  {
    id: "stu-1",
    name: "John Doe",
    email: "john@agency.com",
    enrolledDate: "2026-06-15",
    status: "Active",
    lastActiveSandbox: "Google Ads Simulator",
    progress: { googleAds: 85, metaSuite: 40, analytics: 25 },
    quizScores: { "quiz-search-match": 90, "quiz-bidding": 85 },
    walletBalance: 18450
  },
  {
    id: "stu-2",
    name: "Sarah Jenkins",
    email: "sarah.j@digitalpulse.io",
    enrolledDate: "2026-06-18",
    status: "Active",
    lastActiveSandbox: "Website Builder",
    progress: { googleAds: 100, metaSuite: 95, analytics: 100 },
    quizScores: { "quiz-search-match": 100, "quiz-bidding": 95, "quiz-meta-obj": 90 },
    walletBalance: 32100
  },
  {
    id: "stu-3",
    name: "Michael Chen",
    email: "mchen@horizonmedia.co",
    enrolledDate: "2026-06-20",
    status: "Active",
    lastActiveSandbox: "Virtual Banking Console",
    progress: { googleAds: 45, metaSuite: 20, analytics: 10 },
    quizScores: { "quiz-search-match": 80 },
    walletBalance: 24000
  },
  {
    id: "stu-4",
    name: "Emily Rodriguez",
    email: "emily.r@venturelabs.com",
    enrolledDate: "2026-06-22",
    status: "Certified",
    lastActiveSandbox: "Domain Registry",
    progress: { googleAds: 100, metaSuite: 100, analytics: 100 },
    quizScores: { "quiz-search-match": 95, "quiz-bidding": 100, "quiz-meta-obj": 100 },
    walletBalance: 45200
  },
  {
    id: "stu-5",
    name: "Alex Thompson",
    email: "alex.t@growthspurt.agency",
    enrolledDate: "2026-06-25",
    status: "Active",
    lastActiveSandbox: "Ads Practice Console",
    progress: { googleAds: 60, metaSuite: 10, analytics: 50 },
    quizScores: { "quiz-search-match": 85 },
    walletBalance: 12100
  },
  {
    id: "stu-6",
    name: "David Kim",
    email: "dkim@adventures.net",
    enrolledDate: "2026-06-28",
    status: "Inactive",
    lastActiveSandbox: "Website Builder",
    progress: { googleAds: 10, metaSuite: 0, analytics: 0 },
    quizScores: {},
    walletBalance: 25000
  },
  {
    id: "stu-7",
    name: "Jessica Taylor",
    email: "jtaylor@swanaya.com",
    enrolledDate: "2026-07-01",
    status: "Active",
    lastActiveSandbox: "Google Ads Simulator",
    progress: { googleAds: 30, metaSuite: 15, analytics: 5 },
    quizScores: {},
    walletBalance: 21500
  },
  {
    id: "stu-8",
    name: "Marcus Vance",
    email: "mvance@scalemarket.org",
    enrolledDate: "2026-07-03",
    status: "Active",
    lastActiveSandbox: "Search Console Heatmap",
    progress: { googleAds: 75, metaSuite: 55, analytics: 80 },
    quizScores: { "quiz-search-match": 90, "quiz-bidding": 90 },
    walletBalance: 16800
  }
];

const INITIAL_LOGS = [
  { id: "log-1", student: "Sarah Jenkins", action: "Passed Google Ads Search Match Quiz (100%)", time: "2 mins ago", sandbox: "Google Ads Simulator" },
  { id: "log-2", student: "John Doe", action: "Configured Google Tag Manager Triggers", time: "10 mins ago", sandbox: "Website Builder" },
  { id: "log-3", student: "Emily Rodriguez", action: "Purchased domain 'digitalboost.agency'", time: "24 mins ago", sandbox: "Domain Registry" },
  { id: "log-4", student: "Michael Chen", action: "Disbursed $10,000 corporate credit line", time: "45 mins ago", sandbox: "Virtual Banking Console" },
  { id: "log-5", student: "Marcus Vance", action: "Set up target CPA Search bidding campaign", time: "1 hour ago", sandbox: "Google Ads Simulator" },
];

// D3 Chart Components and Datasets
interface TrendDataPoint {
  month: string;
  googleAds: number;
  metaSuite: number;
  analytics: number;
}

const completionTrendData: TrendDataPoint[] = [
  { month: "Jan", googleAds: 12, metaSuite: 8, analytics: 10 },
  { month: "Feb", googleAds: 28, metaSuite: 15, analytics: 22 },
  { month: "Mar", googleAds: 55, metaSuite: 30, analytics: 42 },
  { month: "Apr", googleAds: 85, metaSuite: 48, analytics: 65 },
  { month: "May", googleAds: 125, metaSuite: 78, analytics: 95 },
  { month: "Jun", googleAds: 160, metaSuite: 110, analytics: 135 },
  { month: "Jul", googleAds: 195, metaSuite: 145, analytics: 178 },
];

export function CompletionTrendChart() {
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  React.useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svgEl = d3.select(svgRef.current);
    svgEl.selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 40 };
    const height = 240;
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const svg = svgEl
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // X scale
    const xScale = d3.scalePoint()
      .domain(completionTrendData.map(d => d.month))
      .range([0, chartWidth]);

    // Y scale
    const maxY = d3.max(completionTrendData, d => Math.max(d.googleAds, d.metaSuite, d.analytics)) || 200;
    const yScale = d3.scaleLinear()
      .domain([0, maxY * 1.15])
      .range([chartHeight, 0]);

    // Add Gridlines
    const yGrid = d3.axisLeft(yScale)
      .tickSize(-chartWidth)
      .tickFormat(() => "")
      .ticks(5);

    svg.append("g")
      .attr("class", "grid text-zinc-800 opacity-20")
      .call(yGrid)
      .call(g => g.select(".domain").remove());

    // Add Axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale).ticks(5);

    svg.append("g")
      .attr("transform", `translate(0, ${chartHeight})`)
      .attr("class", "text-zinc-500 font-mono text-[10px]")
      .call(xAxis)
      .call(g => g.select(".domain").attr("stroke", "#27272a"));

    svg.append("g")
      .attr("class", "text-zinc-500 font-mono text-[10px]")
      .call(yAxis)
      .call(g => g.select(".domain").attr("stroke", "#27272a"));

    // Line generators
    const lineGoogle = d3.line<TrendDataPoint>()
      .x(d => xScale(d.month) || 0)
      .y(d => yScale(d.googleAds))
      .curve(d3.curveMonotoneX);

    const lineMeta = d3.line<TrendDataPoint>()
      .x(d => xScale(d.month) || 0)
      .y(d => yScale(d.metaSuite))
      .curve(d3.curveMonotoneX);

    const lineAnalytics = d3.line<TrendDataPoint>()
      .x(d => xScale(d.month) || 0)
      .y(d => yScale(d.analytics))
      .curve(d3.curveMonotoneX);

    // Render lines
    svg.append("path")
      .datum(completionTrendData)
      .attr("fill", "none")
      .attr("stroke", "#f59e0b") // amber for Google Ads
      .attr("stroke-width", 2.5)
      .attr("d", lineGoogle);

    svg.append("path")
      .datum(completionTrendData)
      .attr("fill", "none")
      .attr("stroke", "#3b82f6") // blue for Meta Suite
      .attr("stroke-width", 2.5)
      .attr("d", lineMeta);

    svg.append("path")
      .datum(completionTrendData)
      .attr("fill", "none")
      .attr("stroke", "#10b981") // emerald for Analytics
      .attr("stroke-width", 2.5)
      .attr("d", lineAnalytics);

    // Interactive dots & tooltips
    const courses = [
      { name: "Google Ads", key: "googleAds" as keyof TrendDataPoint, color: "#f59e0b" },
      { name: "Meta Suite", key: "metaSuite" as keyof TrendDataPoint, color: "#3b82f6" },
      { name: "Analytics & Data", key: "analytics" as keyof TrendDataPoint, color: "#10b981" }
    ];

    courses.forEach(course => {
      svg.selectAll(`.dot-${course.key}`)
        .data(completionTrendData)
        .enter()
        .append("circle")
        .attr("class", `dot-${course.key} cursor-pointer`)
        .attr("cx", d => xScale(d.month) || 0)
        .attr("cy", d => yScale(Number(d[course.key])))
        .attr("r", 4)
        .attr("fill", course.color)
        .attr("stroke", "#09090b")
        .attr("stroke-width", 1.5)
        .on("mouseover", function(event, d) {
          d3.select(this)
            .transition()
            .duration(150)
            .attr("r", 6.5);
        })
        .on("mouseout", function() {
          d3.select(this)
            .transition()
            .duration(150)
            .attr("r", 4);
        })
        .append("title")
        .text((d) => `${course.name} - ${d.month}: ${d[course.key]} Certifications`);
    });

  }, [width]);

  return (
    <div ref={containerRef} className="w-full h-[240px] relative">
      <svg ref={svgRef} className="w-full h-full overflow-visible" />
    </div>
  );
}

interface WeeklyRatePoint {
  week: string;
  googleAds: number;
  metaSuite: number;
  analytics: number;
  websiteBuilder: number;
  domainRegistry: number;
  authRegistration: number;
}

export function WeeklyCompletionAreaChart() {
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState(0);
  const [activeLayer, setActiveLayer] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const weeklyCompletionData: WeeklyRatePoint[] = [
    { week: "Wk 1", googleAds: 12, metaSuite: 8, analytics: 15, websiteBuilder: 5, domainRegistry: 2, authRegistration: 4 },
    { week: "Wk 2", googleAds: 24, metaSuite: 18, analytics: 25, websiteBuilder: 12, domainRegistry: 8, authRegistration: 10 },
    { week: "Wk 3", googleAds: 38, metaSuite: 29, analytics: 36, websiteBuilder: 22, domainRegistry: 15, authRegistration: 19 },
    { week: "Wk 4", googleAds: 55, metaSuite: 42, analytics: 48, websiteBuilder: 35, domainRegistry: 24, authRegistration: 32 },
    { week: "Wk 5", googleAds: 68, metaSuite: 55, analytics: 62, websiteBuilder: 48, domainRegistry: 38, authRegistration: 46 },
    { week: "Wk 6", googleAds: 80, metaSuite: 68, analytics: 75, websiteBuilder: 64, domainRegistry: 52, authRegistration: 61 },
    { week: "Wk 7", googleAds: 91, metaSuite: 80, analytics: 86, websiteBuilder: 78, domainRegistry: 69, authRegistration: 78 },
    { week: "Wk 8", googleAds: 96, metaSuite: 89, analytics: 94, websiteBuilder: 88, domainRegistry: 82, authRegistration: 88 },
  ];

  React.useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svgEl = d3.select(svgRef.current);
    svgEl.selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 45 };
    const height = 260;
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const svg = svgEl
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // X scale
    const xScale = d3.scalePoint()
      .domain(weeklyCompletionData.map(d => d.week))
      .range([0, chartWidth]);

    // Y scale: percentage (0 to 100)
    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([chartHeight, 0]);

    // Add horizontal Gridlines
    const yGrid = d3.axisLeft(yScale)
      .tickSize(-chartWidth)
      .tickFormat(() => "")
      .ticks(5);

    svg.append("g")
      .attr("class", "grid text-zinc-800 opacity-20")
      .call(yGrid)
      .call(g => g.select(".domain").remove());

    // Add Axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale)
      .ticks(5)
      .tickFormat(d => `${d}%`);

    svg.append("g")
      .attr("transform", `translate(0, ${chartHeight})`)
      .attr("class", "text-zinc-500 font-mono text-[10px]")
      .call(xAxis)
      .call(g => g.select(".domain").attr("stroke", "#27272a"));

    svg.append("g")
      .attr("class", "text-zinc-500 font-mono text-[10px]")
      .call(yAxis)
      .call(g => g.select(".domain").attr("stroke", "#27272a"));

    // Area generator
    const createArea = (key: keyof WeeklyRatePoint) => {
      return d3.area<WeeklyRatePoint>()
        .x(d => xScale(d.week) || 0)
        .y0(chartHeight)
        .y1(d => yScale(Number(d[key])))
        .curve(d3.curveMonotoneX);
    };

    // Line generator (for the top edge)
    const createLine = (key: keyof WeeklyRatePoint) => {
      return d3.line<WeeklyRatePoint>()
        .x(d => xScale(d.week) || 0)
        .y(d => yScale(Number(d[key])))
        .curve(d3.curveMonotoneX);
    };

    const modules = [
      { id: "googleAds", name: "Google Ads Domination", key: "googleAds" as keyof WeeklyRatePoint, color: "#f59e0b" },
      { id: "metaSuite", name: "Meta Suite Ecosystem", key: "metaSuite" as keyof WeeklyRatePoint, color: "#3b82f6" },
      { id: "analytics", name: "Analytics & Telemetry", key: "analytics" as keyof WeeklyRatePoint, color: "#10b981" },
      { id: "websiteBuilder", name: "Website Builder Lab", key: "websiteBuilder" as keyof WeeklyRatePoint, color: "#ec4899" },
      { id: "domainRegistry", name: "Domain Registry Sandbox", key: "domainRegistry" as keyof WeeklyRatePoint, color: "#f97316" },
      { id: "authRegistration", name: "Registration Secure Auth", key: "authRegistration" as keyof WeeklyRatePoint, color: "#14b8a6" }
    ];

    // Render areas and lines
    modules.forEach(mod => {
      const isSelected = activeLayer === null || activeLayer === mod.id;
      const opacity = isSelected ? 0.25 : 0.02;
      const strokeOpacity = isSelected ? 1 : 0.15;

      // Draw Area
      svg.append("path")
        .datum(weeklyCompletionData)
        .attr("fill", mod.color)
        .attr("opacity", opacity)
        .attr("d", createArea(mod.key))
        .attr("class", `area-${mod.id} transition-all duration-300`)
        .style("cursor", "pointer")
        .on("mouseover", () => {
          if (activeLayer === null || activeLayer === mod.id) {
            svg.selectAll(`.area-${mod.id}`).attr("opacity", 0.45);
          }
        })
        .on("mouseout", () => {
          if (activeLayer === null || activeLayer === mod.id) {
            svg.selectAll(`.area-${mod.id}`).attr("opacity", opacity);
          }
        });

      // Draw line on top of area
      svg.append("path")
        .datum(weeklyCompletionData)
        .attr("fill", "none")
        .attr("stroke", mod.color)
        .attr("stroke-width", isSelected ? 2.5 : 1.5)
        .attr("opacity", strokeOpacity)
        .attr("d", createLine(mod.key))
        .attr("class", `line-${mod.id} transition-all duration-300`);

      // Draw interactive dots
      svg.selectAll(`.dot-${mod.id}`)
        .data(weeklyCompletionData)
        .enter()
        .append("circle")
        .attr("class", `dot-${mod.id} cursor-pointer transition-all duration-300`)
        .attr("cx", d => xScale(d.week) || 0)
        .attr("cy", d => yScale(Number(d[mod.key])))
        .attr("r", isSelected ? 3.5 : 2)
        .attr("fill", mod.color)
        .attr("stroke", "#09090b")
        .attr("stroke-width", 1)
        .attr("opacity", strokeOpacity)
        .on("mouseover", function(event, d) {
          d3.select(this)
            .transition()
            .duration(150)
            .attr("r", 6);
        })
        .on("mouseout", function() {
          d3.select(this)
            .transition()
            .duration(150)
            .attr("r", isSelected ? 3.5 : 2);
        })
        .append("title")
        .text(d => `${mod.name} - ${d.week}: ${d[mod.key]}% Completion Rate`);
    });

  }, [width, activeLayer]);

  const modulesLegend = [
    { id: "googleAds", name: "Google Ads", color: "bg-[#f59e0b]" },
    { id: "metaSuite", name: "Meta Suite", color: "bg-[#3b82f6]" },
    { id: "analytics", name: "Analytics", color: "bg-[#10b981]" },
    { id: "websiteBuilder", name: "Website Builder", color: "bg-[#ec4899]" },
    { id: "domainRegistry", name: "Domain Registry", color: "bg-[#f97316]" },
    { id: "authRegistration", name: "Registration Auth", color: "bg-[#14b8a6]" }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900 pb-3">
        <span className="text-[10px] font-mono text-zinc-500 uppercase font-extrabold tracking-wider">Filter Modules Trend:</span>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveLayer(null)}
            className={`px-2 py-0.5 rounded text-[9px] font-mono transition-all ${
              activeLayer === null 
                ? "bg-indigo-600 text-white font-bold" 
                : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
            }`}
          >
            All Modules
          </button>
          {modulesLegend.map(m => (
            <button
              key={m.id}
              onClick={() => setActiveLayer(m.id)}
              className={`px-2 py-0.5 rounded text-[9px] font-mono flex items-center gap-1 transition-all ${
                activeLayer === m.id 
                  ? "bg-indigo-600 text-white font-bold" 
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${m.color}`} />
              {m.name}
            </button>
          ))}
        </div>
      </div>
      <div ref={containerRef} className="w-full h-[260px] relative">
        <svg ref={svgRef} className="w-full h-full overflow-visible" />
      </div>
    </div>
  );
}

interface ModuleDistribution {
  name: string;
  value: number;
  color: string;
}

const moduleDistributionData: ModuleDistribution[] = [
  { name: "Google Ads Foundation", value: 14, color: "#fbbf24" }, // amber-400
  { name: "Search Ads Mastery", value: 9, color: "#f59e0b" },  // amber-500
  { name: "Display & Video Ads", value: 6, color: "#d97706" }, // amber-600
  { name: "Meta Suite Foundations", value: 11, color: "#60a5fa" }, // blue-400
  { name: "WhatsApp Business Integration", value: 7, color: "#2563eb" }, // blue-600
  { name: "Analytics Foundations", value: 18, color: "#34d399" }, // emerald-400
  { name: "GTM Operations & Tracking", value: 10, color: "#059669" }, // emerald-600
];

export function ModuleDistributionChart() {
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  React.useEffect(() => {
    if (!svgRef.current || width === 0) return;

    const svgEl = d3.select(svgRef.current);
    svgEl.selectAll("*").remove();

    const height = 240;
    const radius = Math.min(width, height) / 2 - 12;

    const svg = svgEl
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    const pie = d3.pie<ModuleDistribution>()
      .value(d => d.value)
      .sort(null);

    const arc = d3.arc<d3.PieArcDatum<ModuleDistribution>>()
      .innerRadius(radius * 0.55)
      .outerRadius(radius);

    const hoverArc = d3.arc<d3.PieArcDatum<ModuleDistribution>>()
      .innerRadius(radius * 0.5)
      .outerRadius(radius * 1.08);

    const arcs = svg.selectAll(".arc")
      .data(pie(moduleDistributionData))
      .enter()
      .append("g")
      .attr("class", "arc");

    arcs.append("path")
      .attr("d", arc)
      .attr("fill", d => d.data.color)
      .attr("stroke", "#09090b")
      .attr("stroke-width", 2)
      .style("cursor", "pointer")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("d", hoverArc);
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("d", arc);
      })
      .append("title")
      .text(d => `${d.data.name}: ${d.data.value} Active Students`);

  }, [width]);

  return (
    <div ref={containerRef} className="w-full h-[240px] flex items-center justify-center relative">
      <svg ref={svgRef} className="overflow-visible" />
    </div>
  );
}

export default function AdminDashboard() {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Inactive" | "Certified">("All");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "students" | "sessions">("overview");

  // Filtered Students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          student.lastActiveSandbox.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = statusFilter === "All" || student.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  // Aggregate Metrics
  const totalRegisteredUsers = students.length;
  const activeSandboxSessions = students.filter(s => s.status === "Active").length;
  
  // Calculate aggregate completion rates
  const calculateAggregateRates = () => {
    let totalProgress = 0;
    students.forEach(s => {
      totalProgress += (s.progress.googleAds + s.progress.metaSuite + s.progress.analytics) / 3;
    });
    return Math.round(totalProgress / students.length);
  };
  const aggregateCompletionRate = calculateAggregateRates();

  // Handle refresh simulation
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      // Randomly trigger new activities
      const actions = [
        "Updated Meta Ads Manager budgets",
        "Completed Analytics Chapter 3",
        "Configured Google Analytics 4 Events",
        "Requested $20,000 credit expansion",
        "Modified index file keywords"
      ];
      const sandboxes = [
        "Google Ads Simulator",
        "Website Builder",
        "Search Console Heatmap",
        "Virtual Banking Console",
        "Domain Registry"
      ];
      
      const randomStudent = students[Math.floor(Math.random() * students.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const randomSandbox = sandboxes[Math.floor(Math.random() * sandboxes.length)];
      
      const newLog = {
        id: `log-${Date.now()}`,
        student: randomStudent.name,
        action: randomAction,
        time: "Just now",
        sandbox: randomSandbox
      };

      setLogs(prev => [newLog, ...prev.slice(0, 4)]);

      // Update student last active sandbox
      setStudents(prev => prev.map(s => {
        if (s.id === randomStudent.id) {
          const currentProgress = s.progress;
          // increment progress slightly
          const updatedProgress = {
            ...currentProgress,
            googleAds: Math.min(100, currentProgress.googleAds + (Math.random() > 0.5 ? 5 : 0)),
            metaSuite: Math.min(100, currentProgress.metaSuite + (Math.random() > 0.5 ? 5 : 0))
          };
          return {
            ...s,
            lastActiveSandbox: randomSandbox,
            status: "Active" as const,
            progress: updatedProgress
          };
        }
        return s;
      }));
    }, 800);
  };

  // Add a new mock student
  const handleAddMockStudent = () => {
    const firstNames = ["Chloe", "William", "Sophia", "Daniel", "Zoe", "Ryan", "Grace"];
    const lastNames = ["Miller", "Davis", "Garcia", "Rodriguez", "Martinez", "Hernandez"];
    const domainSuffix = ["webscale.com", "epicbuys.io", "swanya.agency", "convertlabs.co"];
    
    const randomName = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    const email = `${randomName.toLowerCase().replace(" ", ".")}@${domainSuffix[Math.floor(Math.random() * domainSuffix.length)]}`;
    
    const newStudent: Student = {
      id: `stu-${Date.now()}`,
      name: randomName,
      email,
      enrolledDate: new Date().toISOString().split("T")[0],
      status: "Active",
      lastActiveSandbox: "Google Ads Simulator",
      progress: {
        googleAds: Math.floor(Math.random() * 40),
        metaSuite: Math.floor(Math.random() * 20),
        analytics: Math.floor(Math.random() * 30)
      },
      quizScores: {},
      walletBalance: 25000
    };

    setStudents(prev => [newStudent, ...prev]);
    
    const newLog = {
      id: `log-${Date.now()}`,
      student: randomName,
      action: "Enrolled in SWANAYA Digital Media track",
      time: "Just now",
      sandbox: "Courses Console"
    };
    setLogs(prev => [newLog, ...prev.slice(0, 4)]);
  };

  // Reset all students progress back to initial
  const handleResetAll = () => {
    setStudents(INITIAL_STUDENTS);
    setLogs(INITIAL_LOGS);
    setSelectedStudent(null);
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl shadow-zinc-950/40 relative overflow-hidden my-12">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-violet-500/10 border border-violet-500/20 rounded-2xl flex items-center justify-center text-violet-400">
            <Lock className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-100 tracking-tight">Trainer Security Gate</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Enter trainer credentials to access administrative controls and tracking metrics.
          </p>
        </div>

        <form 
          onSubmit={(e) => {
            e.preventDefault();
            if (adminUsername.trim() === "Aadithyan" && adminPassword === "Aadithyan") {
              setIsAdminAuthenticated(true);
              setLoginError("");
            } else {
              setLoginError("Invalid trainer credentials. Try again.");
            }
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400">Username</label>
            <input 
              type="text"
              required
              placeholder="e.g. Aadithyan"
              value={adminUsername}
              onChange={(e) => setAdminUsername(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800/80 rounded-xl py-2 px-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400">Password</label>
            <input 
              type="password"
              required
              placeholder="••••••••"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800/80 rounded-xl py-2 px-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-500/50 transition-all"
            />
          </div>

          {loginError && (
            <p className="text-[11px] text-rose-400 bg-rose-500/5 border border-rose-500/20 rounded-xl p-2.5 flex items-center gap-1.5">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {loginError}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs py-2.5 px-4 rounded-xl transition-all shadow-lg hover:shadow-violet-600/20 active:translate-y-px"
          >
            Authenticate Portal
          </button>
        </form>

        <div className="border-t border-zinc-900 pt-4 text-center">
          <p className="text-xs text-zinc-500">
            Credentials hint: Use username & password <strong className="text-zinc-300 font-medium">Aadithyan</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-3xl p-6 md:p-8 space-y-8 shadow-xl shadow-zinc-950/20">
      
      {/* Portal Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-gradient-to-r from-violet-600/10 to-indigo-600/10 text-violet-400 rounded-xl border border-violet-500/10">
              <Activity className="h-5 w-5" />
            </span>
            <h2 className="text-lg font-semibold text-zinc-100 tracking-tight">SWANAYA Trainer Administration Portal</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            Real-time analytics monitor, student sandbox sessions tracker, and curriculum completion metrics.
          </p>
        </div>

        {/* Admin actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-all bg-zinc-950/60 hover:bg-zinc-950 border border-zinc-800/80 rounded-xl px-4 py-2.5 disabled:opacity-50 shadow-sm"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-violet-400" : "text-zinc-400"}`} />
            <span>{isRefreshing ? "Syncing..." : "Sync Portal"}</span>
          </button>

          <button
            onClick={handleAddMockStudent}
            className="flex items-center gap-2 text-xs font-medium text-emerald-400 hover:text-white hover:bg-emerald-600/20 transition-all bg-emerald-950/30 border border-emerald-500/20 rounded-xl px-4 py-2.5 shadow-sm"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Add Student</span>
          </button>

          <button
            onClick={handleResetAll}
            className="flex items-center gap-2 text-xs font-medium text-rose-400 hover:text-white hover:bg-rose-600/20 transition-all bg-rose-950/30 border border-rose-500/20 rounded-xl px-4 py-2.5 shadow-sm"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Reset Database</span>
          </button>
        </div>
      </div>

      {/* Main Stats Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric 1: Registered Users */}
        <div className="bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-zinc-700/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400 tracking-wide">Registered Students</span>
            <span className="p-2 bg-violet-500/10 rounded-xl text-violet-400 border border-violet-500/15">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4 space-y-1">
            <h3 className="text-3xl font-semibold text-white tracking-tight">{totalRegisteredUsers}</h3>
            <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+14.2% since launch</span>
            </div>
          </div>
          {/* Subtle background glow */}
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-violet-600/5 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Metric 2: Active Sandbox Sessions */}
        <div className="bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-zinc-700/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400 tracking-wide">Active Sessions</span>
            <span className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/15">
              <Monitor className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4 space-y-1">
            <h3 className="text-3xl font-semibold text-white tracking-tight">{activeSandboxSessions}</h3>
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Interactive labs online</span>
            </div>
          </div>
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />
        </div>

        {/* Metric 3: Aggregate Course Completion Rates */}
        <div className="bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-zinc-700/50 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400 tracking-wide">Avg Completion Rate</span>
            <span className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/15">
              <Percent className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4 space-y-1">
            <h3 className="text-3xl font-semibold text-white tracking-tight">{aggregateCompletionRate}%</h3>
            <div className="flex items-center gap-1 text-xs text-zinc-400 font-medium">
              <Award className="h-3.5 w-3.5 text-violet-400" />
              <span>Based on 3 core courses</span>
            </div>
          </div>
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-600/5 rounded-full blur-2xl pointer-events-none" />
        </div>

      </div>

      {/* Tabs Selector for Admin Panels */}
      <div className="flex border-b border-zinc-900 pb-px">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
            activeTab === "overview" 
              ? "border-violet-500 text-white" 
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Performance Metrics
        </button>
        <button
          onClick={() => setActiveTab("students")}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
            activeTab === "students" 
              ? "border-violet-500 text-white" 
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Student Roster ({filteredStudents.length})
        </button>
        <button
          onClick={() => setActiveTab("sessions")}
          className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
            activeTab === "sessions" 
              ? "border-violet-500 text-white" 
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Real-time Activity Ticker
        </button>
      </div>

      {/* RENDER ACTIVE TAB VIEW */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: OVERVIEW & HIGH-FIDELITY CHARTS */}
        {activeTab === "overview" && (
          <motion.div
            key="overview-tab"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Custom D3 Line Chart for Course Completion Trends */}
            <div className="lg:col-span-7 bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-zinc-200 tracking-tight">Course Completion Trends</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Interactive D3.js chart mapping cumulative certifications over time.</p>
                </div>
                <span className="text-[10px] font-medium bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full text-amber-300">
                  D3.js Line Engine
                </span>
              </div>

              {/* D3 Line Chart */}
              <div className="relative bg-zinc-950/40 rounded-2xl border border-zinc-900/50 p-4 flex items-center justify-center">
                <CompletionTrendChart />
              </div>

              {/* Legends */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium pt-1">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-[#f59e0b]" /> Google Ads Domination
                </span>
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-[#3b82f6]" /> Meta Suite Ecosystem
                </span>
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-[#10b981]" /> Analytics & Telemetry
                </span>
              </div>
            </div>

            {/* Custom D3 Donut Chart for Active Student Distribution */}
            <div className="lg:col-span-5 bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 space-y-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-zinc-200 tracking-tight">Active Student Distribution</h4>
                  <span className="text-[10px] font-medium bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full text-emerald-300">
                    D3.js Donut Engine
                  </span>
                </div>
                <p className="text-xs text-zinc-400">Current enrollment share across key training modules.</p>
              </div>

              {/* D3 Donut Chart Container */}
              <div className="relative bg-zinc-950/40 rounded-2xl border border-zinc-900/50 p-3 flex items-center justify-center">
                <ModuleDistributionChart />
              </div>

              {/* Original Course Completion Matrix progress bars as supplementary information */}
              <div className="space-y-3 pt-2">
                <div className="border-t border-zinc-900 pt-3 pb-1">
                  <h5 className="text-xs font-semibold text-zinc-400">Curriculum Completion Metrics</h5>
                </div>
                
                {/* Course 1 */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400">Google Ads Mastery</span>
                    <span className="text-white font-medium">62% Completion</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: "62%" }} />
                  </div>
                </div>

                {/* Course 2 */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400">Meta Ecosystem</span>
                    <span className="text-white font-medium">48% Completion</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: "48%" }} />
                  </div>
                </div>

                {/* Course 3 */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400">Analytics & Data</span>
                    <span className="text-white font-medium">74% Completion</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: "74%" }} />
                  </div>
                </div>
              </div>

              <div className="bg-zinc-950/80 border border-zinc-900/60 p-3.5 rounded-2xl text-xs text-zinc-400 leading-relaxed font-sans shadow-sm">
                <span className="font-semibold text-white block mb-0.5">Trainer Diagnostic Alert:</span>
                Students spend an average of 42 minutes inside the <strong className="text-violet-400 font-medium">Google Ads Simulator</strong> before passing Module 2. Bidding campaigns represent the highest error rate.
              </div>
            </div>

            {/* Custom D3 Area Chart for Weekly Course Completion Rates */}
            <div className="lg:col-span-12 bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-zinc-200 tracking-tight flex items-center gap-1.5">
                    <TrendingUp className="h-4 w-4 text-emerald-400 animate-pulse" /> Weekly Module Completion Rates
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    High-fidelity D3 Area Engine analyzing interactive sandbox completions, domain resolving rates, and secure MFA authentication pass rate across different modules.
                  </p>
                </div>
                <span className="text-[10px] font-medium bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full text-indigo-300">
                  D3.js Area Engine
                </span>
              </div>

              {/* D3 Area Chart component */}
              <div className="bg-zinc-950/40 rounded-2xl border border-zinc-900/50 p-4">
                <WeeklyCompletionAreaChart />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-zinc-950/80 border border-zinc-900/60 p-4 rounded-2xl text-xs text-zinc-400 shadow-sm">
                  <strong className="text-pink-400 block mb-0.5 font-medium">Website Builder Sandbox:</strong>
                  Average weekly progress has expanded to <span className="text-white font-bold">88%</span>. Custom layout and template selections drive student engagement.
                </div>
                <div className="bg-zinc-950/80 border border-zinc-900/60 p-4 rounded-2xl text-xs text-zinc-400 shadow-sm">
                  <strong className="text-orange-400 block mb-0.5 font-medium">Domain Registry DNS check:</strong>
                  CNAME aliases and MX configurations are resolved in under <span className="text-white font-bold">3 minutes</span> on average.
                </div>
                <div className="bg-zinc-950/80 border border-zinc-900/60 p-4 rounded-2xl text-xs text-zinc-400 shadow-sm">
                  <strong className="text-teal-400 block mb-0.5 font-medium">Registration Secure Auth Gate:</strong>
                  MFA security checks show a stable <span className="text-white font-bold">88% pass rate</span>. Token-based persistence minimizes auth error leaks.
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* TAB 2: DETAILED STUDENT ROSTER */}
        {activeTab === "students" && (
          <motion.div
            key="students-tab"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-4"
          >
            {/* Directory Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Search input */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search students, emails, active sandboxes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 transition-all font-sans"
                />
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1.5 bg-zinc-900/60 p-1 border border-zinc-800 rounded-xl w-full sm:w-auto shrink-0 overflow-x-auto">
                {(["All", "Active", "Inactive", "Certified"] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setStatusFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all font-sans whitespace-nowrap ${
                      statusFilter === f 
                        ? "bg-violet-600 text-white" 
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Students Table / Grid */}
            <div className="bg-zinc-950/30 border border-zinc-800/80 rounded-3xl overflow-hidden overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-900 bg-zinc-950/60 text-xs font-semibold tracking-tight text-zinc-400 font-sans">
                    <th className="p-4">Student Profile</th>
                    <th className="p-4">Track Progress</th>
                    <th className="p-4">Wallet Balance</th>
                    <th className="p-4">Status & Last Active Lab</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/60">
                  {filteredStudents.map((student) => {
                    const isExpanded = selectedStudent?.id === student.id;
                    const avgProgress = Math.round((student.progress.googleAds + student.progress.metaSuite + student.progress.analytics) / 3);

                    return (
                      <React.Fragment key={student.id}>
                        <tr className="hover:bg-zinc-900/10 transition-colors text-xs group">
                          
                          {/* Student identity */}
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-violet-500/20 flex items-center justify-center font-bold text-white font-mono">
                                {student.name.charAt(0)}
                              </div>
                              <div>
                                <span className="font-extrabold text-white block group-hover:text-violet-300 transition-colors">{student.name}</span>
                                <span className="text-[10px] text-zinc-500 font-mono block">{student.email}</span>
                              </div>
                            </div>
                          </td>

                          {/* Track Progress visual bars */}
                          <td className="p-4">
                            <div className="space-y-1.5 w-44">
                              <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                                <span>Avg Completion</span>
                                <span className="text-white font-bold">{avgProgress}%</span>
                              </div>
                              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    avgProgress === 100 
                                      ? "bg-emerald-500" 
                                      : avgProgress > 50 
                                      ? "bg-violet-500" 
                                      : "bg-amber-500"
                                  }`} 
                                  style={{ width: `${avgProgress}%` }} 
                                />
                              </div>
                            </div>
                          </td>

                          {/* Account virtual money */}
                          <td className="p-4 text-zinc-300 font-mono font-bold">
                            ${student.walletBalance.toLocaleString()} USD
                          </td>

                          {/* Status and activity sandbox */}
                          <td className="p-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5">
                                <span className={`h-1.5 w-1.5 rounded-full ${
                                  student.status === "Active" 
                                    ? "bg-emerald-500 animate-pulse" 
                                    : student.status === "Certified" 
                                    ? "bg-indigo-400" 
                                    : "bg-zinc-600"
                                }`} />
                                <span className={`text-[10px] font-mono uppercase font-black ${
                                  student.status === "Active" 
                                    ? "text-emerald-400" 
                                    : student.status === "Certified" 
                                    ? "text-indigo-400" 
                                    : "text-zinc-500"
                                }`}>
                                  {student.status}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-400 font-mono block">
                                Lab: {student.lastActiveSandbox}
                              </span>
                            </div>
                          </td>

                          {/* Accordion toggle action */}
                          <td className="p-4 text-right">
                            <button
                              onClick={() => setSelectedStudent(isExpanded ? null : student)}
                              className="text-[11px] font-mono text-violet-400 hover:text-white transition-all bg-violet-600/10 hover:bg-violet-600 border border-violet-500/20 px-2.5 py-1.5 rounded-lg flex items-center gap-1 ml-auto"
                            >
                              <span>{isExpanded ? "Close Detail" : "View Progress"}</span>
                              {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                            </button>
                          </td>
                        </tr>

                        {/* Collapsible details section */}
                        {isExpanded && (
                          <tr>
                            <td colSpan={5} className="bg-zinc-950/80 p-6 border-y border-zinc-900/60 font-sans">
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-zinc-400"
                              >
                                {/* Course Matrix */}
                                <div className="space-y-3 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/40">
                                  <h5 className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-white">Course Completions</h5>
                                  <div className="space-y-3">
                                    <div className="flex justify-between items-center font-mono">
                                      <span>Google Ads Domination</span>
                                      <span className="text-white font-bold">{student.progress.googleAds}%</span>
                                    </div>
                                    <div className="flex justify-between items-center font-mono">
                                      <span>Meta Suite Ecosystem</span>
                                      <span className="text-white font-bold">{student.progress.metaSuite}%</span>
                                    </div>
                                    <div className="flex justify-between items-center font-mono">
                                      <span>Analytics & Telemetry</span>
                                      <span className="text-white font-bold">{student.progress.analytics}%</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Quiz Accolades */}
                                <div className="space-y-3 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/40">
                                  <h5 className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-white">Quiz Submissions</h5>
                                  {Object.keys(student.quizScores).length > 0 ? (
                                    <div className="space-y-2">
                                      {Object.entries(student.quizScores).map(([qKey, score]) => (
                                        <div key={qKey} className="flex items-center justify-between font-mono text-[11px]">
                                          <span className="capitalize">{qKey.replace("quiz-", "").replace("-", " ")}</span>
                                          <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">{score}%</span>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <p className="text-[11px] text-zinc-500 font-mono">No quiz benchmarks completed yet.</p>
                                  )}
                                </div>

                                {/* Simulated Admin Command Trigger panel */}
                                <div className="space-y-3 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/40 flex flex-col justify-between">
                                  <div>
                                    <h5 className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-white">Sandbox Administration</h5>
                                    <p className="text-[11px] text-zinc-500 leading-normal mt-1">
                                      Enforce sandbox state or expand resources for this student.
                                    </p>
                                  </div>

                                  <div className="grid grid-cols-2 gap-2 pt-2">
                                    <button
                                      onClick={() => {
                                        setStudents(prev => prev.map(s => {
                                          if (s.id === student.id) {
                                            return { ...s, walletBalance: s.walletBalance + 10000 };
                                          }
                                          return s;
                                        }));
                                        alert(`Funded ${student.name} with +$10,000 USD Agency Setup Grant!`);
                                      }}
                                      className="py-1.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-mono text-[10px] font-bold text-center"
                                    >
                                      Grant +$10k
                                    </button>
                                    
                                    <button
                                      onClick={() => {
                                        setStudents(prev => prev.map(s => {
                                          if (s.id === student.id) {
                                            return { ...s, progress: { googleAds: 100, metaSuite: 100, analytics: 100 }, status: "Certified" };
                                          }
                                          return s;
                                        }));
                                        alert(`Graduated and certified student ${student.name}!`);
                                      }}
                                      className="py-1.5 px-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-mono text-[10px] font-bold text-center"
                                    >
                                      Certify Student
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-zinc-500 font-mono text-xs">
                        <AlertCircle className="h-5 w-5 text-zinc-600 mx-auto mb-2" />
                        No registered students found matching filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* TAB 3: LIVE ACTIVITY EVENT TICKER LOGS */}
        {activeTab === "sessions" && (
          <motion.div
            key="sessions-tab"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-4"
          >
            <div className="bg-zinc-950/30 border border-zinc-800/80 rounded-3xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <h4 className="text-sm font-semibold text-zinc-200 tracking-tight">Live Operations Ticker</h4>
                </div>
                <span className="text-xs text-zinc-400 font-medium">UTC Stream Live</span>
              </div>

              {/* Log Row Items */}
              <div className="space-y-3">
                {logs.map((log) => (
                  <div 
                    key={log.id} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-900 rounded-xl hover:border-zinc-800/80 transition-all text-xs gap-2"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-violet-400 mt-0.5 shrink-0">
                        <Play className="h-3 w-3 fill-current" />
                      </div>
                      <div>
                        <p className="text-zinc-200">
                          <strong className="text-white font-extrabold">{log.student}</strong>: {log.action}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-zinc-500 font-mono">
                          <span className="flex items-center gap-1">
                            <Layers className="h-3 w-3" /> Sandbox: {log.sandbox}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 text-[10px] text-zinc-500 font-mono bg-zinc-950/60 px-2.5 py-1 rounded border border-zinc-900 sm:ml-auto">
                      <Clock className="h-3 w-3" />
                      <span>{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footnote instruction */}
              <p className="text-[10px] text-zinc-500 text-center font-mono pt-2">
                Click the "Sync Portal" button at the top to simulate real-time student events.
              </p>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
