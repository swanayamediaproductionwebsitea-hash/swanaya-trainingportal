import React, { useState, useEffect } from "react";
import { 
  BookOpen, ChevronRight, CheckCircle, Award, Clock, ArrowLeft, 
  ExternalLink, Search, Play, GraduationCap, CheckCircle2, Star, 
  BookOpenCheck, Sparkles, Youtube, FileText, ArrowRight,
  Lock, Unlock, Plus, Trash2, Edit3, Save, X, ChevronLeft, RefreshCw, AlertCircle, PlusCircle, Layers
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { COURSES_DATA, Course, Module, Chapter, getChapterDetails } from "../data/coursesData";
import AdminDashboard from "./AdminDashboard";

export default function CoursesConsole({ userProfile, onRefreshProfile }: { userProfile?: any; onRefreshProfile?: () => void }) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"catalog" | "builder" | "admin">("catalog");
  const [isReadingMode, setIsReadingMode] = useState<boolean>(false);
  
  // Track read chapters in local storage for persistence
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>({});

  // --- ELITE TRAINING TRACK & PRACTICE LAB ---
  const [showElitePracticeLabModal, setShowElitePracticeLabModal] = useState<boolean>(false);
  const [eliteStudentName, setEliteStudentName] = useState<string>(userProfile?.name || "John Doe (Elite Trainee)");
  const [elitePassTier, setElitePassTier] = useState<string>("Titanium Archon");
  const [eliteFocusCourse, setEliteFocusCourse] = useState<string>("course-website-builder");
  const [eliteDomain, setEliteDomain] = useState<string>("sandbox-agency.com");
  const [eliteDnsType, setEliteDnsType] = useState<string>("A");
  const [eliteDnsValue, setEliteDnsValue] = useState<string>("76.76.21.21");
  const [eliteTemplate, setEliteTemplate] = useState<string>("Modern SaaS Grid");
  const [eliteSecurePassword, setEliteSecurePassword] = useState<string>("SecurePassword123!");
  const [eliteRequireMfa, setEliteRequireMfa] = useState<boolean>(true);
  const [eliteHandshakeProtocol, setEliteHandshakeProtocol] = useState<string>("TLS 1.3 Secure");
  
  const [eliteProgressStep, setEliteProgressStep] = useState<number>(0);
  const [eliteIsDeploying, setEliteIsDeploying] = useState<boolean>(false);
  const [eliteDeployLogs, setEliteDeployLogs] = useState<string[]>([]);
  const [eliteEnrollStatus, setEliteEnrollStatus] = useState<boolean>(() => {
    try {
      return localStorage.getItem("swanaya_elite_enrolled") === "true";
    } catch {
      return false;
    }
  });
  const [eliteCompletedCount, setEliteCompletedCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem("swanaya_elite_completed_count") || "0");
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (userProfile?.name) {
      setEliteStudentName(userProfile.name);
    }
  }, [userProfile]);

  const handleDeployEliteLab = async () => {
    setEliteIsDeploying(true);
    setEliteProgressStep(0);
    setEliteDeployLogs(["[SYSTEM] Initializing Elite Sandbox Deployment Sequence...", "[SYSTEM] Fetching student profile and validating Titanium credentials..."]);

    const steps = [
      {
        msg: "Mapping Domain Registry sandbox DNS zone fields...",
        log: `[DOMAIN] Successfully mapped ${eliteDomain} (${eliteDnsType} Record) -> pointing to container IP ${eliteDnsValue}. TTL set to 3600s.`
      },
      {
        msg: "Configuring Secure Identity and Registration Gate...",
        log: `[AUTH] Gated identity portal created. Session token encryption set to AES-256. MFA enforcement active with ${eliteHandshakeProtocol}.`
      },
      {
        msg: "Compiling Website Builder design layout and templates...",
        log: `[BUILDER] Live responsive grid compiled using '${eliteTemplate}'. Localized SEO tags and search console indexing crawler tags successfully written.`
      },
      {
        msg: "Final Handshake & Validation propagation...",
        log: `[SYSTEM] Handshake complete! Sandbox deployed with 100% health index.`
      }
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setEliteProgressStep(i + 1);
      setEliteDeployLogs(prev => [...prev, steps[i].log]);
    }

    // Record virtual bank credit reward of $5,000!
    try {
      const response = await fetch("/api/user/bank/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "deposit",
          amount: 5000,
          currency: "USD",
          desc: `Elite Training Track Completed: ${eliteDomain} Sandbox Deploy`
        })
      });

      if (response.ok) {
        setEliteDeployLogs(prev => [...prev, "[BANK] SWANAYA allied bank verified. +$5,000 USD setup reward deposited successfully!"]);
        if (onRefreshProfile) {
          onRefreshProfile();
        }
      }
    } catch (err) {
      console.error("Failed to deposit elite training reward:", err);
    }

    // Mark completed count
    const nextCompleted = eliteCompletedCount + 1;
    setEliteCompletedCount(nextCompleted);
    localStorage.setItem("swanaya_elite_completed_count", String(nextCompleted));

    // Auto complete target course chapters
    const targetCourse = coursesList.find(c => c.id === eliteFocusCourse);
    if (targetCourse) {
      const updatedProgress = { ...completedChapters };
      targetCourse.modules.forEach((mod, modIdx) => {
        mod.chapters.forEach((chap, chapIdx) => {
          updatedProgress[`${targetCourse.id}-${modIdx}-${chapIdx}`] = true;
        });
      });
      setCompletedChapters(updatedProgress);
      localStorage.setItem("swanaya_completed_chapters", JSON.stringify(updatedProgress));
    }

    setEliteIsDeploying(false);
  };

  // Trainer / Admin credentials gating state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Dynamic Course list state loaded from localStorage & preloaded COURSES_DATA
  const [coursesList, setCoursesList] = useState<Course[]>(() => {
    try {
      const stored = localStorage.getItem("swanaya_courses_list");
      return stored ? JSON.parse(stored) : COURSES_DATA;
    } catch {
      return COURSES_DATA;
    }
  });

  // Track which course is being deleted (for safety confirmation)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Curriculum Builder human interface editor state
  const [isEditingCourse, setIsEditingCourse] = useState<boolean>(false);
  const [courseFormDraft, setCourseFormDraft] = useState<any>(null);

  // Dynamic Course Lab Submission States
  const [labSubmissionText, setLabSubmissionText] = useState("");
  const [isLabSubmitting, setIsLabSubmitting] = useState(false);
  const [completedLabs, setCompletedLabs] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem("swanaya_completed_labs");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const handleCompleteLabAssignment = async (courseId: string, courseTitle: string) => {
    if (!labSubmissionText.trim()) {
      alert("Please provide sandbox submission notes or a sandbox URL before submitting.");
      return;
    }
    setIsLabSubmitting(true);
    
    // Simulating sandbox validation connection check
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      const response = await fetch("/api/user/bank/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "deposit",
          amount: 5000,
          currency: "USD",
          desc: `Course Sandbox Assignment Passed: ${courseTitle}`
        })
      });

      if (response.ok) {
        // Record completed lab
        const updatedLabs = { ...completedLabs, [courseId]: true };
        setCompletedLabs(updatedLabs);
        localStorage.setItem("swanaya_completed_labs", JSON.stringify(updatedLabs));
        
        // Mark all chapters of this course as complete for progress view
        const targetCourse = coursesList.find(c => c.id === courseId);
        if (targetCourse) {
          const updatedProgress = { ...completedChapters };
          targetCourse.modules.forEach((mod, modIdx) => {
            mod.chapters.forEach((chap, chapIdx) => {
              updatedProgress[`${targetCourse.id}-${modIdx}-${chapIdx}`] = true;
            });
          });
          setCompletedChapters(updatedProgress);
          localStorage.setItem("swanaya_completed_chapters", JSON.stringify(updatedProgress));
        }

        if (onRefreshProfile) {
          onRefreshProfile();
        }
        setLabSubmissionText("");
        alert(`Congratulations! Your Sandbox Assignment has been audited & passed by Lead Instructor Aadithyan M Menon. A financial upskilling grant of +$5,000 USD has been deposited into your agency wallet!`);
      } else {
        alert("Verification failed. Please ensure the sandbox node is fully compiled and active.");
      }
    } catch (err) {
      console.error(err);
      alert("Verification server connection timeout.");
    } finally {
      setIsLabSubmitting(false);
    }
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem("swanaya_completed_chapters");
      if (stored) {
        setCompletedChapters(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load completed chapters:", e);
    }
  }, []);

  const saveCoursesList = (updated: Course[]) => {
    setCoursesList(updated);
    try {
      localStorage.setItem("swanaya_courses_list", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to persist courses list:", e);
    }
  };

  const toggleChapterComplete = (courseId: string, moduleIndex: number, chapterIndex: number) => {
    const key = `${courseId}-${moduleIndex}-${chapterIndex}`;
    const updated = { ...completedChapters, [key]: !completedChapters[key] };
    setCompletedChapters(updated);
    try {
      localStorage.setItem("swanaya_completed_chapters", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to persist completed chapters:", e);
    }
  };

  const getCourseProgress = (course: Course) => {
    let totalChapters = 0;
    let completedCount = 0;
    
    course.modules.forEach((mod, modIdx) => {
      mod.chapters.forEach((chap, chapIdx) => {
        totalChapters++;
        if (completedChapters[`${course.id}-${modIdx}-${chapIdx}`]) {
          completedCount++;
        }
      });
    });

    return {
      total: totalChapters,
      completed: completedCount,
      percentage: totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0
    };
  };

  // Find the live version of selected course from coursesList to reflect dynamic edits instantly
  const currentCourse = selectedCourse ? coursesList.find(c => c.id === selectedCourse.id) || selectedCourse : null;

  // Filter courses based on search
  const filteredCourses = coursesList.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Form action: Add a new blank module
  const handleAddModuleToDraft = () => {
    const newModule = {
      title: `Module ${courseFormDraft.modules.length + 1}: New Study block`,
      objective: "Define specific campaign objectives and operational parameters.",
      practicalAssignment: "Demonstrate practical integration of the core concepts covered in this module.",
      chapters: [
        {
          title: "Chapter 1: Dynamic Overview",
          description: "Theoretical breakdown of this core concept module.",
          example: "Real-world execution example inside active digital marketing agencies.",
          points: ["Analyze strategic input parameters.", "Optimize client-facing deliverables."]
        }
      ]
    };
    setCourseFormDraft({
      ...courseFormDraft,
      modules: [...courseFormDraft.modules, newModule]
    });
  };

  // Form action: Remove module
  const handleRemoveModuleFromDraft = (modIdx: number) => {
    const updatedModules = courseFormDraft.modules.filter((_: any, idx: number) => idx !== modIdx);
    setCourseFormDraft({
      ...courseFormDraft,
      modules: updatedModules
    });
  };

  // Form action: Add chapter to a module
  const handleAddChapterToDraftModule = (modIdx: number) => {
    const targetModule = courseFormDraft.modules[modIdx];
    const newChapter = {
      title: `Chapter ${targetModule.chapters.length + 1}: New Topic Focus`,
      description: "Theoretical breakdown and parameter configurations.",
      example: "Operational setup in modern advertising structures.",
      points: ["Core parameter validation.", "Performance metric check."]
    };
    const updatedModules = courseFormDraft.modules.map((m: any, idx: number) => {
      if (idx === modIdx) {
        return { ...m, chapters: [...m.chapters, newChapter] };
      }
      return m;
    });
    setCourseFormDraft({
      ...courseFormDraft,
      modules: updatedModules
    });
  };

  // Form action: Remove chapter from module
  const handleRemoveChapterFromDraftModule = (modIdx: number, chapIdx: number) => {
    const updatedModules = courseFormDraft.modules.map((m: any, mIdx: number) => {
      if (mIdx === modIdx) {
        return {
          ...m,
          chapters: m.chapters.filter((_: any, cIdx: number) => cIdx !== chapIdx)
        };
      }
      return m;
    });
    setCourseFormDraft({
      ...courseFormDraft,
      modules: updatedModules
    });
  };

  // Form action: Add a bullet point to a chapter
  const handleAddPointToDraftChapter = (modIdx: number, chapIdx: number, pointText: string) => {
    if (!pointText.trim()) return;
    const updatedModules = courseFormDraft.modules.map((m: any, mIdx: number) => {
      if (mIdx === modIdx) {
        return {
          ...m,
          chapters: m.chapters.map((c: any, cIdx: number) => {
            if (cIdx === chapIdx) {
              return { ...c, points: [...c.points, pointText] };
            }
            return c;
          })
        };
      }
      return m;
    });
    setCourseFormDraft({
      ...courseFormDraft,
      modules: updatedModules
    });
  };

  // Form action: Remove a bullet point from a chapter
  const handleRemovePointFromDraftChapter = (modIdx: number, chapIdx: number, pIdx: number) => {
    const updatedModules = courseFormDraft.modules.map((m: any, mIdx: number) => {
      if (mIdx === modIdx) {
        return {
          ...m,
          chapters: m.chapters.map((c: any, cIdx: number) => {
            if (cIdx === chapIdx) {
              return { ...c, points: c.points.filter((_: any, idx: number) => idx !== pIdx) };
            }
            return c;
          })
        };
      }
      return m;
    });
    setCourseFormDraft({
      ...courseFormDraft,
      modules: updatedModules
    });
  };

  // Form action: Save the final Course
  const handleSaveCourseForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseFormDraft.title.trim()) {
      alert("Course Title is required.");
      return;
    }

    const savedCourse: Course = {
      id: courseFormDraft.id,
      title: courseFormDraft.title,
      description: courseFormDraft.description,
      duration: courseFormDraft.duration,
      level: courseFormDraft.level,
      iconName: courseFormDraft.iconName,
      youtubeUrl: courseFormDraft.youtubeUrl || undefined,
      labAssignment: courseFormDraft.labAssignment || undefined,
      modules: courseFormDraft.modules.map((m: any) => ({
        title: m.title,
        objective: m.objective,
        practicalAssignment: m.practicalAssignment || undefined,
        chapters: m.chapters.map((c: any) => ({
          title: c.title,
          points: c.points.filter((p: string) => p.trim() !== ""),
          description: c.description || undefined,
          example: c.example || undefined
        }))
      })),
      capstone: courseFormDraft.capstone ? {
        title: courseFormDraft.capstone.title || "Final Capstone Project",
        steps: (courseFormDraft.capstone.steps || []).filter((s: string) => s.trim() !== ""),
        outcomes: (courseFormDraft.capstone.outcomes || []).filter((o: string) => o.trim() !== "")
      } : undefined
    };

    let updatedList: Course[];
    const exists = coursesList.some(c => c.id === savedCourse.id);
    if (exists) {
      updatedList = coursesList.map(c => c.id === savedCourse.id ? savedCourse : c);
    } else {
      updatedList = [savedCourse, ...coursesList];
    }

    saveCoursesList(updatedList);
    setIsEditingCourse(false);
    setCourseFormDraft(null);
  };

  // Form action: Initiate creation of a new course
  const handleAddNewCourseClick = () => {
    const emptyDraft = {
      id: `course-${Date.now()}`,
      title: "",
      description: "",
      duration: "6-8 Weeks",
      level: "Beginner",
      iconName: "google",
      youtubeUrl: "https://www.youtube.com/embed/gPn86ZitK1E",
      labAssignment: "Deploy the active digital workspace. Submit a live running sandbox configuration URL and pass the MFA verification gate.",
      modules: [
        {
          title: "Module 1: Foundations & Architecture",
          objective: "Define core workflows, data flows, and initial environment configurations.",
          practicalAssignment: "Assemble the baseline testing environment and verify connection tags.",
          chapters: [
            {
              title: "Chapter 1: Paradigm Overview",
              description: "Conceptual introduction and strategic parameters for operational success.",
              example: "A performance marketing agency coordinates this exact baseline setup to audit client budgets.",
              points: [
                "Map strategic digital tracking points.",
                "Implement robust parameters across active tags."
              ]
            }
          ]
        }
      ],
      capstone: {
        title: "Hands-On Capstone Project",
        steps: [
          "Deploy the interactive parameters compiled in your modules.",
          "Perform a comprehensive live walkthrough and export results."
        ],
        outcomes: [
          "Attained standard professional operational certification.",
          "Complete asset portfolio compiled for direct client deployment."
        ]
      }
    };
    setCourseFormDraft(emptyDraft);
    setIsEditingCourse(true);
  };

  // Form action: Initiate editing of an existing course
  const handleEditCourseClick = (course: Course) => {
    const draft = JSON.parse(JSON.stringify(course));
    draft.youtubeUrl = course.youtubeUrl || "https://www.youtube.com/embed/gPn86ZitK1E";
    draft.labAssignment = course.labAssignment || "Deploy the active digital workspace. Submit a live running sandbox configuration URL and pass the MFA verification gate.";
    draft.modules = (draft.modules || []).map((m: any) => ({
      title: m.title || "",
      objective: m.objective || "",
      practicalAssignment: m.practicalAssignment || "",
      chapters: (m.chapters || []).map((c: any) => ({
        title: c.title || "",
        description: c.description || "",
        example: c.example || "",
        points: c.points || []
      }))
    }));
    if (!draft.capstone) {
      draft.capstone = { title: "Hands-On Capstone Project", steps: [], outcomes: [] };
    }
    setCourseFormDraft(draft);
    setIsEditingCourse(true);
  };

  // Form action: Delete course
  const handleDeleteCourse = (courseId: string) => {
    const updated = coursesList.filter(c => c.id !== courseId);
    saveCoursesList(updated);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {!currentCourse ? (
          /* MAIN AREA: SELECTION CATALOG OR GATED BUILDER OR ADMIN */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Main Header and Navigation */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-bold text-white tracking-tight">SWANAYA Professional Curriculum Hub</h2>
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  Access deep text-based curriculum blueprints, assignments, and capstone projects. Mark lessons as completed to track your certification progress.
                </p>
              </div>

              {/* Sub-view selection toggle with new Builder tab */}
              <div className="flex bg-[#0c0c0f] border border-zinc-800 rounded-xl p-1 gap-1 w-full lg:w-fit shrink-0 overflow-x-auto">
                <button
                  onClick={() => setViewMode("catalog")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    viewMode === "catalog" 
                      ? "bg-indigo-600 text-white" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Curriculum Catalog
                </button>
                <button
                  onClick={() => setViewMode("builder")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    viewMode === "builder" 
                      ? "bg-indigo-600 text-white" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Curriculum Builder
                </button>
                <button
                  onClick={() => setViewMode("admin")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                    viewMode === "admin" 
                      ? "bg-indigo-600 text-white" 
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  Trainer Portal (Admin)
                </button>
              </div>

              {/* Search Bar (Only shown on Catalog) */}
              {viewMode === "catalog" && (
                <div className="relative w-full lg:w-72">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Search courses or topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all font-mono"
                  />
                </div>
              )}
            </div>

            {/* VIEW MODE 1: TRAINER ADMIN DASHBOARD */}
            {viewMode === "admin" && (
              <AdminDashboard />
            )}

            {/* VIEW MODE 2: CURRICULUM BUILDER (GATED ACCESS) */}
            {viewMode === "builder" && (
              <div className="space-y-6">
                {!isAdminAuthenticated ? (
                  /* SECURE GATEWAY FORM */
                  <div className="max-w-md mx-auto bg-[#07070a]/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden my-12">
                    <div className="text-center space-y-2">
                      <div className="mx-auto w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400">
                        <Lock className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-black text-white tracking-tight font-sans">Curriculum Builder Gate</h3>
                      <p className="text-xs text-zinc-400">
                        Enter trainer username and password credentials to gain curriculum editing, module management, and course creation features.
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
                        <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Username</label>
                        <input 
                          type="text"
                          required
                          placeholder="e.g. Aadithyan"
                          value={adminUsername}
                          onChange={(e) => setAdminUsername(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 font-mono transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Password</label>
                        <input 
                          type="password"
                          required
                          placeholder="••••••••"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 font-mono transition-all"
                        />
                      </div>

                      {loginError && (
                        <p className="text-[11px] text-rose-500 font-mono bg-rose-500/5 border border-rose-500/20 rounded-lg p-2 flex items-center gap-1.5">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {loginError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs font-mono py-2.5 px-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 active:translate-y-px"
                      >
                        Unlock Builder Panel
                      </button>
                    </form>

                    <div className="border-t border-zinc-900 pt-4 text-center">
                      <p className="text-[10px] font-mono text-zinc-500">
                        Credentials hint: Use username & password <strong className="text-zinc-300">Aadithyan</strong>
                      </p>
                    </div>
                  </div>
                ) : (
                  /* AUTHENTICATED CURRICULUM BUILDER */
                  <div className="space-y-6">
                    {!isEditingCourse ? (
                      /* LIST OF COURSES WITH ADD/EDIT/DELETE CONTROLS */
                      <div className="space-y-6">
                        <div className="flex items-center justify-between bg-zinc-900/10 border border-zinc-800/60 p-4.5 rounded-2xl">
                          <div>
                            <h3 className="text-sm font-bold text-white font-sans">Syllabus Curriculum Catalog</h3>
                            <p className="text-[11px] text-zinc-400 mt-0.5">Add custom courses, rewrite modules, delete test tracks, and customize lesson plans.</p>
                          </div>
                          <button
                            onClick={handleAddNewCourseClick}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs font-mono px-4 py-2 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/10 active:translate-y-px"
                          >
                            <Plus className="h-4 w-4" /> Add New Course
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {coursesList.map((course) => {
                            const prog = getCourseProgress(course);
                            const isGoogle = course.iconName === "google";
                            const isMeta = course.iconName === "meta";
                            return (
                              <div key={course.id} className="bg-[#07070a]/60 border border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                                      isGoogle 
                                        ? "bg-amber-500/5 text-amber-400 border-amber-500/10" 
                                        : isMeta 
                                        ? "bg-blue-500/5 text-blue-400 border-blue-500/10" 
                                        : "bg-emerald-500/5 text-emerald-400 border-emerald-500/10"
                                    }`}>
                                      {course.level} • {course.duration}
                                    </span>
                                    <span className="text-[10px] font-mono text-zinc-500">ID: {course.id}</span>
                                  </div>
                                  <h4 className="text-sm font-black text-white leading-tight">{course.title}</h4>
                                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{course.description}</p>
                                </div>

                                <div className="border-t border-zinc-900 pt-3 flex items-center justify-between gap-3 text-[11px] font-mono">
                                  <span className="text-zinc-500">{course.modules.length} modules • {prog.total} chapters</span>
                                  
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => handleEditCourseClick(course)}
                                      className="p-1.5 hover:bg-zinc-800 text-indigo-400 hover:text-white rounded-lg border border-zinc-800 transition-colors"
                                      title="Edit Course Plan"
                                    >
                                      <Edit3 className="h-3.5 w-3.5" />
                                    </button>

                                    {deleteConfirmId === course.id ? (
                                      <div className="flex items-center gap-1.5 bg-rose-950/20 border border-rose-500/20 rounded-lg p-1">
                                        <span className="text-[9px] text-rose-400 px-1 font-bold">Sure?</span>
                                        <button
                                          onClick={() => handleDeleteCourse(course.id)}
                                          className="text-[9.5px] bg-rose-600 hover:bg-rose-500 text-white px-2 py-0.5 rounded font-bold"
                                        >
                                          Yes
                                        </button>
                                        <button
                                          onClick={() => setDeleteConfirmId(null)}
                                          className="text-[9.5px] bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-2 py-0.5 rounded"
                                        >
                                          No
                                        </button>
                                      </div>
                                    ) : (
                                      <button
                                        onClick={() => setDeleteConfirmId(course.id)}
                                        className="p-1.5 hover:bg-rose-950/20 text-zinc-500 hover:text-rose-400 rounded-lg border border-zinc-800 transition-colors"
                                        title="Delete Course"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      /* ACTIVE MANUAL HUMAN EDITING FORM (Pure Manual UI, zero AI) */
                      <form onSubmit={handleSaveCourseForm} className="bg-[#07070a]/60 border border-zinc-800 rounded-2xl p-6 space-y-6">
                        <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                          <div>
                            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono uppercase tracking-widest">Human Course Designer</span>
                            <h3 className="text-base font-black text-white tracking-tight mt-1">
                              {courseFormDraft.title ? `Edit Course Plan: ${courseFormDraft.title}` : "Create New Custom Course Track"}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setIsEditingCourse(false);
                              setCourseFormDraft(null);
                            }}
                            className="p-1.5 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg border border-zinc-800 transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        {/* PART A: Course core details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Course Title</label>
                            <input 
                              type="text"
                              required
                              value={courseFormDraft.title}
                              onChange={(e) => setCourseFormDraft({ ...courseFormDraft, title: e.target.value })}
                              placeholder="e.g. Master Search Engine Optimization"
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Duration</label>
                              <input 
                                type="text"
                                required
                                value={courseFormDraft.duration}
                                onChange={(e) => setCourseFormDraft({ ...courseFormDraft, duration: e.target.value })}
                                placeholder="e.g. 6-8 Weeks"
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Level</label>
                              <select 
                                value={courseFormDraft.level}
                                onChange={(e) => setCourseFormDraft({ ...courseFormDraft, level: e.target.value })}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-2 text-xs text-white focus:outline-none focus:border-indigo-500/50"
                              >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                                <option value="Beginner to Advanced">Beginner to Advanced</option>
                                <option value="Intermediate to Advanced">Intermediate to Advanced</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Icon Accent</label>
                              <select 
                                value={courseFormDraft.iconName}
                                onChange={(e) => setCourseFormDraft({ ...courseFormDraft, iconName: e.target.value })}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-2 text-xs text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                              >
                                <option value="google">Google Ads</option>
                                <option value="meta">Meta Family</option>
                                <option value="analytics">Analytics / Tag</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Catalog Description Summary</label>
                          <textarea 
                            rows={2}
                            required
                            value={courseFormDraft.description}
                            onChange={(e) => setCourseFormDraft({ ...courseFormDraft, description: e.target.value })}
                            placeholder="Briefly state what skills students will master in this course..."
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500/50 leading-relaxed"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Embedded YouTube Link (e.g. video tutorial)</label>
                            <input 
                              type="text"
                              value={courseFormDraft.youtubeUrl || ""}
                              onChange={(e) => setCourseFormDraft({ ...courseFormDraft, youtubeUrl: e.target.value })}
                              placeholder="e.g. https://www.youtube.com/embed/gPn86ZitK1E"
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500/50 font-mono"
                            />
                            <p className="text-[9px] text-zinc-500 font-mono">Use standard YouTube embed format: https://www.youtube.com/embed/VIDEO_ID</p>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Practical Lab Assignment Prompt</label>
                            <textarea 
                              rows={2}
                              value={courseFormDraft.labAssignment || ""}
                              onChange={(e) => setCourseFormDraft({ ...courseFormDraft, labAssignment: e.target.value })}
                              placeholder="Describe the exact lab assignment checklist the student must achieve to complete this course..."
                              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500/50 leading-relaxed"
                            />
                          </div>
                        </div>

                        {/* PART B: MODULES AND CHAPTERS BUILDER */}
                        <div className="space-y-5">
                          <div className="flex items-center justify-between border-t border-zinc-900 pt-4">
                            <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                              <Layers className="h-4 w-4 text-indigo-400" /> Syllabus Modules Management ({courseFormDraft.modules.length})
                            </h4>
                            <button
                              type="button"
                              onClick={handleAddModuleToDraft}
                              className="text-xs text-indigo-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                            >
                              <PlusCircle className="h-3.5 w-3.5" /> Add Module Block
                            </button>
                          </div>

                          {/* Dynamic Module Cards */}
                          <div className="space-y-6">
                            {courseFormDraft.modules.map((moduleItem: any, mIdx: number) => (
                              <div key={mIdx} className="bg-zinc-950/60 border border-zinc-800 p-4.5 rounded-xl space-y-4">
                                
                                {/* Module Header block */}
                                <div className="flex items-center justify-between gap-3 bg-zinc-900/40 p-2 rounded-lg border border-zinc-800/40">
                                  <span className="text-[10px] font-mono text-zinc-500 font-extrabold uppercase">Module {mIdx + 1} Settings</span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveModuleFromDraft(mIdx)}
                                    className="text-[10px] text-rose-400 hover:text-rose-300 font-mono flex items-center gap-0.5"
                                  >
                                    <Trash2 className="h-3 w-3" /> Remove Module
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-1.5">
                                    <label className="text-[9px] font-mono uppercase font-bold text-zinc-500">Module Title</label>
                                    <input 
                                      type="text"
                                      required
                                      value={moduleItem.title}
                                      onChange={(e) => {
                                        const updated = courseFormDraft.modules.map((m: any, idx: number) => {
                                          if (idx === mIdx) return { ...m, title: e.target.value };
                                          return m;
                                        });
                                        setCourseFormDraft({ ...courseFormDraft, modules: updated });
                                      }}
                                      className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-white"
                                    />
                                  </div>

                                  <div className="space-y-1.5">
                                    <label className="text-[9px] font-mono uppercase font-bold text-zinc-500">Objective Goal Statement</label>
                                    <input 
                                      type="text"
                                      required
                                      value={moduleItem.objective}
                                      onChange={(e) => {
                                        const updated = courseFormDraft.modules.map((m: any, idx: number) => {
                                          if (idx === mIdx) return { ...m, objective: e.target.value };
                                          return m;
                                        });
                                        setCourseFormDraft({ ...courseFormDraft, modules: updated });
                                      }}
                                      className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-white"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-1.5">
                                  <label className="text-[9px] font-mono uppercase font-bold text-zinc-500">Practical Assignment Prompt (Optional)</label>
                                  <input 
                                    type="text"
                                    value={moduleItem.practicalAssignment || ""}
                                    onChange={(e) => {
                                      const updated = courseFormDraft.modules.map((m: any, idx: number) => {
                                        if (idx === mIdx) return { ...m, practicalAssignment: e.target.value };
                                        return m;
                                      });
                                      setCourseFormDraft({ ...courseFormDraft, modules: updated });
                                    }}
                                    placeholder="Brief task they must perform in the Sandbox..."
                                    className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-white placeholder-zinc-700"
                                  />
                                </div>

                                {/* Chapters inner builder */}
                                <div className="space-y-3 pl-3 border-l-2 border-indigo-950">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-mono uppercase font-extrabold text-indigo-400">Chapters / Lessons ({moduleItem.chapters.length})</span>
                                    <button
                                      type="button"
                                      onClick={() => handleAddChapterToDraftModule(mIdx)}
                                      className="text-[9.5px] text-indigo-400 hover:text-white font-mono flex items-center gap-0.5"
                                    >
                                      <Plus className="h-3 w-3" /> Add Lesson Chapter
                                    </button>
                                  </div>

                                  <div className="space-y-4">
                                    {moduleItem.chapters.map((chapterItem: any, cIdx: number) => (
                                      <div key={cIdx} className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-850/60 space-y-3 relative">
                                        <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5">
                                          <span className="text-[9px] font-mono text-zinc-500 uppercase">Lesson Chapter {cIdx + 1}</span>
                                          <button
                                            type="button"
                                            onClick={() => handleRemoveChapterFromDraftModule(mIdx, cIdx)}
                                            className="text-[8.5px] text-rose-500 hover:text-rose-400 font-mono"
                                          >
                                            Delete Chapter
                                          </button>
                                        </div>

                                        <div className="space-y-1.5">
                                          <label className="text-[8px] font-mono uppercase text-zinc-500">Chapter Title</label>
                                          <input 
                                            type="text"
                                            required
                                            value={chapterItem.title}
                                            onChange={(e) => {
                                              const updated = courseFormDraft.modules.map((m: any, mIdxLoc: number) => {
                                                if (mIdxLoc === mIdx) {
                                                  return {
                                                    ...m,
                                                    chapters: m.chapters.map((c: any, cIdxLoc: number) => {
                                                      if (cIdxLoc === cIdx) return { ...c, title: e.target.value };
                                                      return c;
                                                    })
                                                  };
                                                }
                                                return m;
                                              });
                                              setCourseFormDraft({ ...courseFormDraft, modules: updated });
                                            }}
                                            className="w-full bg-zinc-950 border border-zinc-900 rounded py-1 px-2 text-xs text-white"
                                          />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          <div className="space-y-1">
                                            <label className="text-[8px] font-mono uppercase text-zinc-500">Detailed Explanation (Theory)</label>
                                            <textarea 
                                              rows={3}
                                              value={chapterItem.description || ""}
                                              onChange={(e) => {
                                                const updated = courseFormDraft.modules.map((m: any, mIdxLoc: number) => {
                                                  if (mIdxLoc === mIdx) {
                                                    return {
                                                      ...m,
                                                      chapters: m.chapters.map((c: any, cIdxLoc: number) => {
                                                        if (cIdxLoc === cIdx) return { ...c, description: e.target.value };
                                                        return c;
                                                      })
                                                    };
                                                  }
                                                  return m;
                                                });
                                                setCourseFormDraft({ ...courseFormDraft, modules: updated });
                                              }}
                                              className="w-full bg-zinc-950 border border-zinc-900 rounded p-1.5 text-[11px] text-zinc-300 placeholder-zinc-700 leading-normal"
                                              placeholder="Provide clean text breaking down parameters..."
                                            />
                                          </div>

                                          <div className="space-y-1">
                                            <label className="text-[8px] font-mono uppercase text-zinc-500">Real-World Case Study (Example)</label>
                                            <textarea 
                                              rows={3}
                                              value={chapterItem.example || ""}
                                              onChange={(e) => {
                                                const updated = courseFormDraft.modules.map((m: any, mIdxLoc: number) => {
                                                  if (mIdxLoc === mIdx) {
                                                    return {
                                                      ...m,
                                                      chapters: m.chapters.map((c: any, cIdxLoc: number) => {
                                                        if (cIdxLoc === cIdx) return { ...c, example: e.target.value };
                                                        return c;
                                                      })
                                                    };
                                                  }
                                                  return m;
                                                });
                                                setCourseFormDraft({ ...courseFormDraft, modules: updated });
                                              }}
                                              className="w-full bg-zinc-950 border border-zinc-900 rounded p-1.5 text-[11px] text-zinc-300 placeholder-zinc-700 leading-normal"
                                              placeholder="Share how this was successfully executed..."
                                            />
                                          </div>
                                        </div>

                                        {/* Key learning bullets list builder */}
                                        <div className="space-y-2">
                                          <span className="text-[8px] font-mono uppercase text-zinc-500">Key Study Bullets (Syllabus Points)</span>
                                          <div className="space-y-1">
                                            {(chapterItem.points || []).map((point: string, pIdx: number) => (
                                              <div key={pIdx} className="flex items-center justify-between bg-zinc-900 px-2 py-1 rounded border border-zinc-850/60 text-[10.5px]">
                                                <span className="text-zinc-300 truncate">{point}</span>
                                                <button
                                                  type="button"
                                                  onClick={() => handleRemovePointFromDraftChapter(mIdx, cIdx, pIdx)}
                                                  className="text-rose-500 hover:text-rose-400 ml-2 shrink-0 text-[9px] font-mono"
                                                >
                                                  Remove
                                                </button>
                                              </div>
                                            ))}
                                          </div>

                                          <div className="flex gap-1">
                                            <input 
                                              type="text"
                                              placeholder="Add key study point bullet..."
                                              id={`newpoint-${mIdx}-${cIdx}`}
                                              onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                  e.preventDefault();
                                                  const val = (e.target as HTMLInputElement).value;
                                                  handleAddPointToDraftChapter(mIdx, cIdx, val);
                                                  (e.target as HTMLInputElement).value = "";
                                                }
                                              }}
                                              className="flex-1 bg-zinc-950 border border-zinc-900 rounded px-2 py-1 text-xs text-white font-sans"
                                            />
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const el = document.getElementById(`newpoint-${mIdx}-${cIdx}`) as HTMLInputElement;
                                                if (el) {
                                                  handleAddPointToDraftChapter(mIdx, cIdx, el.value);
                                                  el.value = "";
                                                }
                                              }}
                                              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 px-2.5 py-1 text-xs rounded font-mono"
                                            >
                                              Add
                                            </button>
                                          </div>
                                        </div>

                                      </div>
                                    ))}
                                  </div>
                                </div>

                              </div>
                            ))}
                          </div>
                        </div>

                        {/* PART C: Capstone Project Optional */}
                        <div className="border-t border-zinc-900 pt-4 space-y-4">
                          <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-zinc-400">
                            Final Capstone Project Configuration
                          </h4>

                          <div className="space-y-4 bg-zinc-950/40 p-4.5 rounded-xl border border-zinc-800">
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Capstone Project Title</label>
                              <input 
                                type="text"
                                value={courseFormDraft.capstone?.title || ""}
                                onChange={(e) => setCourseFormDraft({
                                  ...courseFormDraft,
                                  capstone: { ...(courseFormDraft.capstone || {}), title: e.target.value }
                                })}
                                placeholder="e.g. Looker Studio Client Report Integration"
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-white"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="text-[9px] font-mono uppercase font-bold text-zinc-500">Required Steps (Press Enter to add)</label>
                                <div className="space-y-1">
                                  {(courseFormDraft.capstone?.steps || []).map((step: string, sIdx: number) => (
                                    <div key={sIdx} className="flex items-center justify-between bg-zinc-900 px-2.5 py-1.5 rounded border border-zinc-850/60 text-[10.5px]">
                                      <span className="text-zinc-300 truncate">{step}</span>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const steps = (courseFormDraft.capstone.steps || []).filter((_: any, idx: number) => idx !== sIdx);
                                          setCourseFormDraft({
                                            ...courseFormDraft,
                                            capstone: { ...courseFormDraft.capstone, steps }
                                          });
                                        }}
                                        className="text-rose-500 text-[9px] font-mono ml-2 shrink-0"
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  ))}
                                </div>
                                <input 
                                  type="text"
                                  placeholder="Type step and press Enter..."
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      e.preventDefault();
                                      const val = (e.target as HTMLInputElement).value;
                                      if (val.trim()) {
                                        const steps = [...(courseFormDraft.capstone?.steps || []), val];
                                        setCourseFormDraft({
                                          ...courseFormDraft,
                                          capstone: { ...(courseFormDraft.capstone || {}), steps }
                                        });
                                        (e.target as HTMLInputElement).value = "";
                                      }
                                    }
                                  }}
                                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-1.5 px-3 text-xs text-white"
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[9px] font-mono uppercase font-bold text-zinc-500">Outcomes & Credentials (Press Enter to add)</label>
                                <div className="space-y-1">
                                  {(courseFormDraft.capstone?.outcomes || []).map((outcome: string, oIdx: number) => (
                                    <div key={oIdx} className="flex items-center justify-between bg-zinc-900 px-2.5 py-1.5 rounded border border-zinc-850/60 text-[10.5px]">
                                      <span className="text-zinc-300 truncate">{outcome}</span>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const outcomes = (courseFormDraft.capstone.outcomes || []).filter((_: any, idx: number) => idx !== oIdx);
                                          setCourseFormDraft({
                                            ...courseFormDraft,
                                            capstone: { ...courseFormDraft.capstone, outcomes }
                                          });
                                        }}
                                        className="text-rose-500 text-[9px] font-mono ml-2 shrink-0"
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  ))}
                                </div>
                                <input 
                                  type="text"
                                  placeholder="Type outcome and press Enter..."
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      e.preventDefault();
                                      const val = (e.target as HTMLInputElement).value;
                                      if (val.trim()) {
                                        const outcomes = [...(courseFormDraft.capstone?.outcomes || []), val];
                                        setCourseFormDraft({
                                          ...courseFormDraft,
                                          capstone: { ...(courseFormDraft.capstone || {}), outcomes }
                                        });
                                        (e.target as HTMLInputElement).value = "";
                                      }
                                    }
                                  }}
                                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-1.5 px-3 text-xs text-white"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Form Submission Actions */}
                        <div className="border-t border-zinc-900 pt-5 flex justify-end gap-3 font-mono text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setIsEditingCourse(false);
                              setCourseFormDraft(null);
                            }}
                            className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white px-5 py-2.5 rounded-xl transition-all"
                          >
                            Cancel Changes
                          </button>
                          <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/10 active:translate-y-px"
                          >
                            Save Course Syllabus
                          </button>
                        </div>

                      </form>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* VIEW MODE 3: STANDARD CATALOG CARDS LIST */}
            {viewMode === "catalog" && (
              <div className="space-y-6">
                
                {/* ELITE TRAINING TRACK & PRACTICE LAB ACTIVE BOARD */}
                <div className="bg-gradient-to-r from-violet-950/25 via-zinc-900/60 to-indigo-950/25 border border-violet-900/30 rounded-3xl p-6 md:p-8 space-y-5 relative overflow-hidden shadow-xl shadow-zinc-950/20">
                  {/* Glowing background details */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-violet-500/10 border border-violet-500/15 text-violet-400 rounded-full text-[10px] font-semibold tracking-wide uppercase">
                          ★ Corporate Practice Track
                        </span>
                        {eliteEnrollStatus ? (
                          <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/15 text-emerald-400 rounded-full text-[10px] font-semibold tracking-wide uppercase flex items-center gap-1">
                            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" /> Active Enrolled
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-zinc-800/80 border border-zinc-700/60 text-zinc-400 rounded-full text-[10px] font-semibold tracking-wide uppercase">
                            Not Enrolled
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg md:text-xl font-semibold text-zinc-100 tracking-tight">
                        SWANAYA PRACTICE LAB TRAINING SESSIONS
                      </h2>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        Execute full sandbox configurations! Deploy visual responsive templates in the <strong className="text-pink-400 font-medium">Website Builder</strong>, register zone fields in the <strong className="text-orange-400 font-medium">Domain Registry</strong>, and compile high-strength <strong className="text-teal-400 font-medium">Identity MFA Verification gates</strong>. Completing a track deposits a <strong className="text-white">+$5,000 USD grant</strong> into your virtual wallet.
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-2 shrink-0 md:text-right font-sans text-xs">
                      <div className="text-zinc-400 font-medium text-xs">
                        Completed Sandbox Labs: <span className="text-violet-400 font-bold font-sans">{eliteCompletedCount}</span>
                      </div>
                      
                      {!eliteEnrollStatus ? (
                        <button
                          onClick={() => {
                            setEliteEnrollStatus(true);
                            localStorage.setItem("swanaya_elite_enrolled", "true");
                          }}
                          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all font-semibold flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/10"
                        >
                          <PlusCircle className="h-4 w-4" /> Enroll in Practice Track
                        </button>
                      ) : (
                        <button
                          onClick={() => setShowElitePracticeLabModal(true)}
                          className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl transition-all font-semibold flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20"
                        >
                          <Layers className="h-4 w-4" /> Launch Course Practice Lab
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-zinc-900/80 pt-4 text-xs font-medium text-zinc-400">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-pink-400 shrink-0" />
                      <span>Website Builder Template Resolution</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-orange-400 shrink-0" />
                      <span>Domain Registry Sandbox Resolving</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-teal-400 shrink-0" />
                      <span>Secure MFA Identity Auth Gates</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredCourses.map((course) => {
                    const progress = getCourseProgress(course);
                    
                    return (
                      <motion.div
                        key={course.id}
                        whileHover={{ y: -4 }}
                        onClick={() => {
                          setSelectedCourse(course);
                          setActiveModuleIndex(0);
                          setActiveChapterIndex(0);
                          setIsReadingMode(false); // default to outline view
                        }}
                        className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-5 cursor-pointer hover:border-zinc-700 transition-all flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-3">
                          {/* Icon & Badge */}
                          <div className="flex items-center justify-between">
                            <span className={`p-2.5 rounded-xl text-[9.5px] font-mono font-bold tracking-wider uppercase ${
                              course.iconName === "google" 
                                ? "bg-amber-500/10 text-amber-400" 
                                : course.iconName === "meta" 
                                ? "bg-blue-500/10 text-blue-400" 
                                : course.iconName === "website"
                                ? "bg-pink-500/10 text-pink-400"
                                : course.iconName === "domain"
                                ? "bg-orange-500/10 text-orange-400"
                                : course.iconName === "auth"
                                ? "bg-teal-500/10 text-teal-400"
                                : "bg-emerald-500/10 text-emerald-400"
                            }`}>
                              {course.iconName === "google" 
                                ? "GOOGLE ADS" 
                                : course.iconName === "meta" 
                                ? "META SUITE" 
                                : course.iconName === "website"
                                ? "WEBSITE BUILDER"
                                : course.iconName === "domain"
                                ? "DOMAIN REGISTRY"
                                : course.iconName === "auth"
                                ? "REGISTRATION AUTH"
                                : "ANALYTICS"}
                            </span>
                          
                          <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                            <Clock className="h-3 w-3" />
                            <span>{course.duration}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-sm font-extrabold text-white tracking-tight leading-snug hover:text-indigo-400 transition-colors">
                          {course.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                          {course.description}
                        </p>
                      </div>

                      {/* Progress indicator */}
                      <div className="space-y-2 pt-2 border-t border-zinc-900">
                        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                          <span>Progress</span>
                          <span className="text-white font-bold">{progress.completed} / {progress.total} chapters ({progress.percentage}%)</span>
                        </div>
                        
                        {/* Progress bar */}
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              progress.percentage === 100 
                                ? "bg-emerald-500" 
                                : "bg-indigo-600"
                            }`}
                            style={{ width: `${progress.percentage}%` }}
                          />
                        </div>

                        <div className="flex justify-between items-center text-[11px] text-zinc-500 font-mono pt-1">
                          <span className="text-[10px] bg-zinc-900 px-2 py-0.5 rounded text-zinc-400 border border-zinc-800">
                            {course.level}
                          </span>
                          <span className="text-indigo-400 flex items-center gap-0.5 font-bold hover:translate-x-0.5 transition-transform">
                            Study Course <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
        ) : (
          /* COURSE CHOSEN SCREEN: SYLLABUS LIST OR FULL PAGE CHAPTER READER */
          <motion.div
            key="reader"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header Navigation Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-4 gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (isReadingMode) {
                      setIsReadingMode(false);
                    } else {
                      setSelectedCourse(null);
                    }
                  }}
                  className="flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 font-mono"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> 
                  {isReadingMode ? "Back to Syllabus Outline" : "Back to Course Catalog"}
                </button>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono text-zinc-500 block uppercase">Currently Studying:</span>
                <h4 className="text-xs font-bold text-indigo-400 tracking-tight">{currentCourse.title}</h4>
              </div>
            </div>

            {/* INTERFACE SPLIT 1: SYLLABUS INDEX OUTLINE VIEW */}
            {/* INTERFACE SPLIT: DYNAMIC VIDEO & PRACTICAL LAB WORKSPACE */}
            {!isReadingMode ? (
              <motion.div
                key="syllabus-index"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-6xl mx-auto space-y-6"
              >
                {/* Upper Split: YouTube Embed & Practical Homework Board */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: Video Player */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="aspect-video w-full rounded-2xl overflow-hidden border border-zinc-850 bg-zinc-950 shadow-2xl relative">
                      <iframe
                        src={currentCourse.youtubeUrl || "https://www.youtube.com/embed/gPn86ZitK1E"}
                        title={currentCourse.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      ></iframe>
                    </div>

                    <div className="bg-[#0c0b0a] border border-zinc-800 rounded-2xl p-5 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-extrabold uppercase bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">
                          {currentCourse.level}
                        </span>
                        <span className="text-[10px] font-mono font-extrabold uppercase bg-zinc-900 text-zinc-400 border border-zinc-800 px-2 py-0.5 rounded">
                          {currentCourse.duration}
                        </span>
                      </div>
                      <h2 className="text-lg font-black text-white mt-1">{currentCourse.title}</h2>
                      <p className="text-xs text-zinc-400 leading-relaxed font-sans mt-1">
                        {currentCourse.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: Interactive Sandbox Lab Submission Portal */}
                  <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-violet-950/25 to-indigo-950/25 border border-violet-500/20 rounded-2xl p-5 space-y-4 shadow-xl">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="p-2.5 bg-violet-500/10 rounded-xl text-violet-400 shrink-0">
                          <Award className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="text-[9px] font-mono text-violet-400 font-bold uppercase tracking-wider block">UPSKILLING CHECKPOINT</span>
                          <h4 className="text-sm font-bold text-white mt-0.5">Practical Sandbox Assignment</h4>
                        </div>
                      </div>

                      <div className="bg-[#0c0b0a]/80 border border-zinc-800 p-4 rounded-xl space-y-2 text-xs leading-relaxed text-zinc-300">
                        <p className="font-semibold text-white border-b border-zinc-800/60 pb-1.5 flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5 text-indigo-400" /> Lab Task Prompt:
                        </p>
                        <p className="font-sans text-[12px] text-zinc-400">
                          {currentCourse.labAssignment || "Configure an active Search campaign with keywords, bid tags, and active budget metrics inside the digital practice sandbox."}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase font-bold text-zinc-400 block">Your Submission Notes / Sandbox URLs</label>
                        <textarea
                          rows={3}
                          value={labSubmissionText}
                          onChange={(e) => setLabSubmissionText(e.target.value)}
                          placeholder="e.g. Completed website template sandbox deployed. Ready for Aadithyan's audit!"
                          className="w-full bg-[#060709] border border-zinc-800 rounded-xl p-3 text-xs text-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none leading-relaxed placeholder-zinc-700"
                        />
                      </div>

                      <div className="pt-2 border-t border-zinc-900 flex flex-col gap-2">
                        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                          <span>Upskilling reward:</span>
                          <span className="text-emerald-400 font-bold">+$5,000 USD Grant</span>
                        </div>
                        
                        {completedLabs[currentCourse.id] ? (
                          <div className="w-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl p-2.5 text-center text-xs font-mono font-bold flex items-center justify-center gap-1.5">
                            <CheckCircle2 className="h-4 w-4" /> Lab Certified &amp; Passed ✓
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isLabSubmitting}
                            onClick={() => handleCompleteLabAssignment(currentCourse.id, currentCourse.title)}
                            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
                          >
                            {isLabSubmitting ? (
                              <>
                                <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Verifying Connection Node...
                              </>
                            ) : (
                              <>
                                <CheckCircle className="h-4 w-4" /> Complete &amp; Submit Lab
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lower Syllabus Details: Modules and Chapters Agenda outline */}
                <div className="space-y-4 pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between pb-1.5">
                    <h3 className="text-xs font-mono font-extrabold uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                      <BookOpenCheck className="h-4 w-4 text-indigo-400" /> Syllabus Topic Agenda
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-400">Chapters listed below represent your study path</span>
                  </div>

                  <div className="space-y-4">
                    {currentCourse.modules.map((mod, modIdx) => (
                      <div key={modIdx} className="bg-zinc-950/20 border border-zinc-800/60 rounded-xl p-5 space-y-3">
                        <div className="space-y-0.5 border-b border-zinc-900 pb-2">
                          <span className="text-[9px] font-mono text-zinc-500 uppercase font-bold tracking-wider">Module 0{modIdx + 1}</span>
                          <h4 className="text-xs font-bold text-white uppercase tracking-tight">{mod.title}</h4>
                          <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">{mod.objective}</p>
                        </div>

                        {/* Chapters horizontal list style */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          {mod.chapters.map((chap, chapIdx) => {
                            const completedKey = `${currentCourse.id}-${modIdx}-${chapIdx}`;
                            const isRead = completedChapters[completedKey] || completedLabs[currentCourse.id];
                            
                            return (
                              <div
                                key={chapIdx}
                                onClick={() => {
                                  setActiveModuleIndex(modIdx);
                                  setActiveChapterIndex(chapIdx);
                                  setIsReadingMode(true);
                                }}
                                className="bg-zinc-950/80 border border-zinc-850 hover:border-indigo-500/40 p-3 rounded-xl cursor-pointer hover:bg-zinc-900/40 transition-all flex items-center justify-between group"
                              >
                                <div className="space-y-1 truncate pr-2">
                                  <span className="text-[8.5px] font-mono text-zinc-500 uppercase">Lesson 0{chapIdx + 1}</span>
                                  <h5 className="text-[11.5px] font-bold text-zinc-200 group-hover:text-white transition-colors truncate">{chap.title}</h5>
                                </div>
                                <div className="shrink-0">
                                  {isRead ? (
                                    <span className="p-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex" title="Completed ✓">
                                      <CheckCircle2 className="h-3 w-3" />
                                    </span>
                                  ) : (
                                    <span className="p-1 bg-zinc-900 text-zinc-500 border border-zinc-800 rounded-full flex group-hover:border-zinc-700 transition-colors">
                                      <Play className="h-2.5 w-2.5 fill-current" />
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              /* INTERFACE SPLIT 2: FULL-WIDTH FOCUS READER (CURRICULUM SIDEBAR REMOVED FOR DEDICATED BOOK-STYLE READING) */
              <div className="max-w-4xl mx-auto">
                {activeModuleIndex < currentCourse.modules.length ? (
                  /* NORMAL TEXT LESSON READING VIEW */
                  (() => {
                    const module = currentCourse.modules[activeModuleIndex];
                    const chapter = module.chapters[activeChapterIndex];
                    const completedKey = `${currentCourse.id}-${activeModuleIndex}-${activeChapterIndex}`;
                    const isRead = completedChapters[completedKey];
                    const details = getChapterDetails(currentCourse.id, module.title, chapter);

                    return (
                      <motion.div
                        key={`${activeModuleIndex}-${activeChapterIndex}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6"
                      >
                        {/* Title block */}
                        <div className="space-y-1.5 pb-3 border-b border-zinc-900">
                          <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">
                            <span>{module.title}</span>
                            <span>•</span>
                            <span className="text-indigo-400">{chapter.title.split(":")[0]}</span>
                          </div>
                          
                          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-snug">
                            {chapter.title.replace(/^Chapter \d+:\s*/, "")}
                          </h2>
                        </div>

                        {/* Detailed Description and Case Study Examples (The theory & actual case study) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Conceptual Deep Dive */}
                          <div className="bg-[#07070a]/90 border border-zinc-800/80 rounded-xl p-5 space-y-3 shadow-md relative overflow-hidden group hover:border-zinc-700/60 transition-all">
                            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-400 shrink-0">
                                  <BookOpen className="h-3.5 w-3.5" />
                                </span>
                                <h4 className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-zinc-300">Detailed Explanation</h4>
                              </div>
                              <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900/60 px-1.5 py-0.5 rounded border border-zinc-800/40">Core Theory</span>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                              {details.description}
                            </p>
                          </div>

                          {/* Real-World Case Study Example */}
                          <div className="bg-[#07070a]/90 border border-zinc-800/80 rounded-xl p-5 space-y-3 shadow-md relative overflow-hidden group hover:border-indigo-500/25 hover:shadow-[0_0_12px_rgba(99,102,241,0.02)] transition-all">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/2 blur-xl pointer-events-none rounded-full" />
                            
                            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                              <div className="flex items-center gap-2">
                                <span className="p-1.5 bg-amber-500/10 rounded-lg text-amber-400 shrink-0">
                                  <Sparkles className="h-3.5 w-3.5" />
                                </span>
                                <h4 className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-zinc-300">Real-World Case Example</h4>
                              </div>
                              <span className="text-[9px] font-mono text-amber-400 bg-amber-500/5 border border-amber-500/10 px-1.5 py-0.5 rounded">Practical Case</span>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                              {details.example}
                            </p>
                          </div>
                        </div>

                        {/* Key lesson syllabus bullet points */}
                        <div className="space-y-4 pt-2">
                          <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 border-b border-zinc-900 pb-2">
                            <FileText className="h-3.5 w-3.5 text-indigo-400" /> Lesson Study points
                          </h4>
                          
                          <div className="space-y-3 font-sans text-[13px] text-zinc-300 leading-relaxed select-text">
                            {chapter.points.map((point, index) => {
                              const parts = point.split(":");
                              const boldPart = parts[0];
                              const regularPart = parts.slice(1).join(":");

                              return (
                                <div key={index} className="flex gap-3 bg-zinc-900/10 p-3.5 rounded-xl border border-zinc-900/50 hover:border-zinc-800/80 transition-all">
                                  <span className="text-indigo-400 font-mono text-xs mt-0.5 font-extrabold">0{index + 1}.</span>
                                  <div>
                                    {parts.length > 1 ? (
                                      <p className="text-zinc-200">
                                        <strong className="text-white font-semibold tracking-tight">{boldPart}:</strong>{regularPart}
                                      </p>
                                    ) : (
                                      <p className="text-zinc-200">{point}</p>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Practical Homework Assignment */}
                        {module.practicalAssignment && activeChapterIndex === module.chapters.length - 1 && (
                          <div className="bg-gradient-to-r from-emerald-950/10 to-transparent border-l-2 border-emerald-500 p-4 rounded-r-xl space-y-1.5 mt-4">
                            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                              <Sparkles className="h-3 w-3" /> Practical Homework Assignment
                            </span>
                            <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                              {module.practicalAssignment}
                            </p>
                          </div>
                        )}

                        {/* Bottom Actions: Completion marker and relative navigation */}
                        <div className="border-t border-zinc-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                          <button
                            onClick={() => toggleChapterComplete(currentCourse.id, activeModuleIndex, activeChapterIndex)}
                            className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                              isRead 
                                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20" 
                                : "bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                            }`}
                          >
                            <CheckCircle className={`h-4 w-4 ${isRead ? "text-white" : "text-zinc-500"}`} />
                            {isRead ? "Lesson Completed ✓" : "Mark Lesson as Completed"}
                          </button>

                          {/* Navigation */}
                          <div className="flex gap-2 w-full sm:w-auto font-mono text-xs">
                            {(activeChapterIndex > 0 || activeModuleIndex > 0) && (
                              <button
                                onClick={() => {
                                  if (activeChapterIndex > 0) {
                                    setActiveChapterIndex(activeChapterIndex - 1);
                                  } else {
                                    const prevModIdx = activeModuleIndex - 1;
                                    setActiveModuleIndex(prevModIdx);
                                    setActiveChapterIndex(currentCourse.modules[prevModIdx].chapters.length - 1);
                                  }
                                }}
                                className="flex-1 sm:flex-initial px-4 py-2 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all"
                              >
                                Previous
                              </button>
                            )}

                            {(activeChapterIndex < module.chapters.length - 1 || activeModuleIndex < currentCourse.modules.length) && (
                              <button
                                onClick={() => {
                                  if (activeChapterIndex < module.chapters.length - 1) {
                                    setActiveChapterIndex(activeChapterIndex + 1);
                                  } else {
                                    setActiveModuleIndex(activeModuleIndex + 1);
                                    setActiveChapterIndex(0);
                                  }
                                }}
                                className="flex-1 sm:flex-initial px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all font-bold"
                              >
                                Next Chapter
                              </button>
                            )}
                          </div>
                        </div>

                      </motion.div>
                    );
                  })()
                ) : (
                  /* FINAL CAPSTONE CREDENTIAL VIEW */
                  <motion.div
                    key="capstone"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1 text-center pb-4 border-b border-zinc-900">
                      <span className="p-3 bg-violet-600/10 rounded-full text-violet-400 inline-block mb-2">
                        <Award className="h-6 w-6" />
                      </span>
                      <h2 className="text-xl font-black text-white tracking-tight">{currentCourse.capstone?.title}</h2>
                      <p className="text-xs text-zinc-500">The final hands-on capstone phase to earn your corporate media certificate.</p>
                    </div>

                    <div className="space-y-5">
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-zinc-400">Project Action Checklist</h4>
                        <div className="space-y-3">
                          {(currentCourse.capstone?.steps || []).map((step, index) => (
                            <div key={index} className="flex gap-3 bg-zinc-900/20 p-4 border border-zinc-900 rounded-xl">
                              <span className="text-violet-400 font-mono font-bold text-xs">{index + 1}.</span>
                              <p className="text-xs text-zinc-300 leading-relaxed font-sans select-text">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3 pt-2">
                        <h4 className="text-xs font-mono font-extrabold uppercase tracking-wider text-zinc-400">Gained Outcomes & Credentials</h4>
                        <ul className="space-y-2">
                          {(currentCourse.capstone?.outcomes || []).map((outcome, index) => (
                            <li key={index} className="text-xs text-zinc-400 flex items-start gap-2 leading-relaxed font-sans select-text">
                              <span className="text-emerald-500 font-mono mt-0.5">•</span>
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-zinc-900 pt-6 flex justify-between items-center text-[11px] text-zinc-500 font-mono">
                      <span>Certification Authority</span>
                      <span className="text-violet-400 font-bold">SWANAYA ACADEMY SYSTEM APPROVED</span>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* ELITE PRACTICE LAB MODAL OVERLAY */}
      {showElitePracticeLabModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-violet-950/60 to-indigo-950/60 p-6 border-b border-zinc-900 flex justify-between items-center">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 bg-violet-600/10 border border-violet-500/20 text-violet-400 rounded-full text-[9px] font-mono uppercase tracking-widest font-bold">
                  Interactive Sandbox Environment
                </span>
                <h3 className="text-base font-black text-white tracking-tight flex items-center gap-2">
                  <Layers className="h-4 w-4 text-violet-400" /> TAKE COURSE PRACTICE LAB & SECURITY GATE
                </h3>
              </div>
              <button
                disabled={eliteIsDeploying}
                onClick={() => setShowElitePracticeLabModal(false)}
                className="p-1.5 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              {eliteProgressStep < 4 ? (
                <div className="space-y-5">
                  {/* Active Configuration Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name & Tier */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Elite Trainee Student Name</label>
                      <input
                        type="text"
                        value={eliteStudentName}
                        onChange={(e) => setEliteStudentName(e.target.value)}
                        disabled={eliteIsDeploying}
                        className="w-full bg-zinc-900/50 border border-zinc-850 rounded-xl py-2 px-3 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Elite Pass Tier Category</label>
                      <select
                        value={elitePassTier}
                        onChange={(e) => setElitePassTier(e.target.value)}
                        disabled={eliteIsDeploying}
                        className="w-full bg-zinc-900/50 border border-zinc-850 rounded-xl py-2 px-3 text-xs text-white font-mono"
                      >
                        <option value="Titanium Archon">Titanium Archon Elite</option>
                        <option value="Platinum Strategist">Platinum Strategist</option>
                        <option value="Gold Catalyst">Gold Catalyst</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Target Module */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Sandbox Focus Syllabus</label>
                      <select
                        value={eliteFocusCourse}
                        onChange={(e) => setEliteFocusCourse(e.target.value)}
                        disabled={eliteIsDeploying}
                        className="w-full bg-zinc-900/50 border border-zinc-850 rounded-xl py-2 px-3 text-xs text-white font-mono"
                      >
                        <option value="course-website-builder">Website Builder Masterclass</option>
                        <option value="course-domain-registry">Domain Registry Zone DNS</option>
                        <option value="course-auth-registration">Secure Registration Identity Gate</option>
                      </select>
                    </div>

                    {/* Domain mapping */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase font-bold text-zinc-500">Proposed Practice Domain Suffix</label>
                      <div className="flex bg-zinc-900/50 border border-zinc-850 rounded-xl overflow-hidden">
                        <input
                          type="text"
                          value={eliteDomain.split(".")[0]}
                          onChange={(e) => setEliteDomain(`${e.target.value || "agency"}.com`)}
                          disabled={eliteIsDeploying}
                          className="flex-1 bg-transparent py-2 px-3 text-xs text-white outline-none"
                          placeholder="sandbox-agency"
                        />
                        <span className="bg-zinc-900 px-3 py-2 text-xs font-mono text-zinc-500 border-l border-zinc-850">.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Part 1: Domain DNS Record Setup */}
                  <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4 space-y-3.5">
                    <span className="text-[10px] font-mono font-extrabold uppercase text-orange-400 tracking-wider flex items-center gap-1">
                      <Plus className="h-3.5 w-3.5" /> SECTION 1: Domain DNS Records Resolution
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase text-zinc-500 font-bold">DNS Record Type</label>
                        <select
                          value={eliteDnsType}
                          onChange={(e) => setEliteDnsType(e.target.value)}
                          disabled={eliteIsDeploying}
                          className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-zinc-300 font-mono"
                        >
                          <option value="A">A (IPv4 Host Mapping)</option>
                          <option value="CNAME">CNAME (Alias Redirect)</option>
                          <option value="TXT">TXT (Verification Key)</option>
                        </select>
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-[9px] font-mono uppercase text-zinc-500 font-bold">Destination IPv4 / Hash Value</label>
                        <input
                          type="text"
                          value={eliteDnsValue}
                          onChange={(e) => setEliteDnsValue(e.target.value)}
                          disabled={eliteIsDeploying}
                          className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Part 2: Secure Identity Credentials & MFA */}
                  <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4 space-y-3.5">
                    <span className="text-[10px] font-mono font-extrabold uppercase text-teal-400 tracking-wider flex items-center gap-1">
                      <Lock className="h-3.5 w-3.5" /> SECTION 2: Identity Registration Gate & MFA
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-[9px] font-mono uppercase text-zinc-500 font-bold">Encrypted Security Password Key</label>
                        <input
                          type="password"
                          value={eliteSecurePassword}
                          onChange={(e) => setEliteSecurePassword(e.target.value)}
                          disabled={eliteIsDeploying}
                          className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-white font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase text-zinc-500 font-bold">MFA Verification</label>
                        <button
                          type="button"
                          disabled={eliteIsDeploying}
                          onClick={() => setEliteRequireMfa(!eliteRequireMfa)}
                          className={`w-full py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${
                            eliteRequireMfa 
                              ? "bg-teal-500/10 text-teal-400 border-teal-500/30" 
                              : "bg-zinc-950 text-zinc-500 border-zinc-850"
                          }`}
                        >
                          {eliteRequireMfa ? "MFA ENABLED" : "MFA DISABLED"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Part 3: Website Builder Visual Layout */}
                  <div className="bg-zinc-905 border border-zinc-900 rounded-2xl p-4 space-y-3.5">
                    <span className="text-[10px] font-mono font-extrabold uppercase text-pink-400 tracking-wider flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5" /> SECTION 3: Visual Template Grid Configuration
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase text-zinc-500 font-bold">Design Layout Model</label>
                        <select
                          value={eliteTemplate}
                          onChange={(e) => setEliteTemplate(e.target.value)}
                          disabled={eliteIsDeploying}
                          className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-zinc-300"
                        >
                          <option value="Modern SaaS Grid">Modern SaaS Grid Block</option>
                          <option value="Bento Layout Portfolio">Bento Layout Portfolio</option>
                          <option value="Secure E-Commerce Slate">Secure E-Commerce Slate</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase text-zinc-500 font-bold">SSL Security handshake</label>
                        <input
                          type="text"
                          value={eliteHandshakeProtocol}
                          onChange={(e) => setEliteHandshakeProtocol(e.target.value)}
                          disabled={eliteIsDeploying}
                          className="w-full bg-zinc-950 border border-zinc-850 rounded-lg py-1.5 px-2.5 text-xs text-zinc-400 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Live action deployment status */}
                  {eliteIsDeploying && (
                    <div className="space-y-3 bg-zinc-950 border border-zinc-900 p-4 rounded-2xl">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-zinc-400 flex items-center gap-2">
                          <RefreshCw className="h-3.5 w-3.5 text-indigo-400 animate-spin" />
                          Deploying sandbox architecture...
                        </span>
                        <span className="text-indigo-400 font-bold">{Math.round((eliteProgressStep / 4) * 100)}%</span>
                      </div>
                      
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 rounded-full transition-all duration-300" 
                          style={{ width: `${(eliteProgressStep / 4) * 100}%` }}
                        />
                      </div>

                      <div className="bg-zinc-950/90 text-[10px] font-mono text-zinc-500 p-2 border border-zinc-900 rounded-lg space-y-1 select-text max-h-[120px] overflow-y-auto">
                        {eliteDeployLogs.map((log, lIdx) => (
                          <div key={lIdx} className={log.startsWith("[SYSTEM]") ? "text-indigo-400 font-bold" : log.startsWith("[BANK]") ? "text-emerald-400 font-bold" : "text-zinc-400"}>
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Success Screen */
                <div className="text-center py-6 space-y-5">
                  <span className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full inline-block">
                    <Award className="h-10 w-10 animate-bounce" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-white tracking-tight">SANDBOX LAB SUCCESSFULLY RESOLVED!</h3>
                    <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                      Excellent work, <strong className="text-white">{eliteStudentName}</strong>! Your visual block layout on <strong className="text-pink-400">{eliteDomain}</strong> resolves flawlessly. The secure authentication gate has cleared credential hashing check validation.
                    </p>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-2xl max-w-md mx-auto font-mono text-[11px] text-zinc-500 space-y-1.5 text-left">
                    <div className="flex justify-between">
                      <span>Corporate Registry Suffix:</span>
                      <span className="text-orange-400 font-bold">{eliteDomain}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Visual Grid Blueprint:</span>
                      <span className="text-pink-400 font-bold">{eliteTemplate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Identity Salt Gate:</span>
                      <span className="text-teal-400 font-bold">{eliteHandshakeProtocol}</span>
                    </div>
                    <div className="flex justify-between border-t border-zinc-900 pt-1.5 text-zinc-400">
                      <span>allied bank grant reward:</span>
                      <span className="text-emerald-400 font-black">+$5,000.00 USD</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setEliteProgressStep(0);
                        setShowElitePracticeLabModal(false);
                      }}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all font-bold text-xs font-mono"
                    >
                      Acknowledge & Save Progress
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {eliteProgressStep < 4 && (
              <div className="p-6 border-t border-zinc-900 bg-zinc-950/40 flex justify-end gap-3 font-mono text-xs">
                <button
                  disabled={eliteIsDeploying}
                  onClick={() => setShowElitePracticeLabModal(false)}
                  className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white px-5 py-2.5 rounded-xl transition-all"
                >
                  Cancel Sandbox
                </button>
                <button
                  disabled={eliteIsDeploying}
                  onClick={handleDeployEliteLab}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/15"
                >
                  {eliteIsDeploying ? "Deploying Code..." : "Deploy Practice Lab Setup"}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}

