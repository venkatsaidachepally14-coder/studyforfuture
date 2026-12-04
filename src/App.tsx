import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Briefcase,
  Compass,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MessageSquare,
  UserPlus,
  X,
} from "lucide-react";
import { CareerDiscoveryView } from "./components/CareerDiscoveryView";
import { ChatbotView } from "./components/ChatbotView";
import { DashboardView, type WorkspaceTab } from "./components/DashboardView";
import { LandingPage } from "./components/LandingPage";
import { OnboardingWizard } from "./components/OnboardingWizard";
import { OpportunitiesView } from "./components/OpportunitiesView";
import { ProjectsView } from "./components/ProjectsView";
import { ResumeInterviewView } from "./components/ResumeInterviewView";
import { RoadmapView } from "./components/RoadmapView";
import { DEMO_PROFILES } from "./data/demoProfiles";
import {
  createWelcomeChatMessage,
  generateContextualCareerPlan,
  generateFallbackProject,
  generateRuleBasedChatResponse,
} from "./engine/decisionEngine";
import type {
  ChatMessage,
  DifficultyLevel,
  GeneratedCareerPlan,
  ModuleStatus,
  ProjectRecommendation,
  StudentProfile,
  WeeklyGoalItem,
  WorkspaceProgress,
} from "./types/career";

type AppView = "landing" | "onboarding" | "workspace";

const STORAGE_KEYS = {
  profile: "careeros_v1_profile",
  plan: "careeros_v1_plan",
  progress: "careeros_v1_progress",
  chat: "careeros_v1_chat",
  view: "careeros_v1_view",
};

function safeReadStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function buildInitialProgress(plan: GeneratedCareerPlan): WorkspaceProgress {
  return {
    moduleStatuses: {},
    completedProjectSteps: {},
    completedChecklistIds: [],
    savedOpportunityIds: [],
    weeklyGoals: plan.weeklyGoals,
  };
}

const NAV_ITEMS: Array<{ id: WorkspaceTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "discovery", label: "Career Discovery", icon: Compass },
  { id: "roadmap", label: "Learning Roadmap", icon: BookOpen },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "opportunities", label: "Opportunities", icon: Briefcase },
  { id: "chat", label: "AI Career Chat", icon: MessageSquare },
  { id: "prep", label: "Resume & Interview", icon: FileText },
];

export default function App() {
  const [profile, setProfile] = useState<StudentProfile | null>(() =>
    safeReadStorage<StudentProfile>(STORAGE_KEYS.profile)
  );
  const [plan, setPlan] = useState<GeneratedCareerPlan | null>(() =>
    safeReadStorage<GeneratedCareerPlan>(STORAGE_KEYS.plan)
  );
  const [progress, setProgress] = useState<WorkspaceProgress>(() => {
    const saved = safeReadStorage<WorkspaceProgress>(STORAGE_KEYS.progress);
    if (saved) return saved;
    const savedPlan = safeReadStorage<GeneratedCareerPlan>(STORAGE_KEYS.plan);
    return savedPlan
      ? buildInitialProgress(savedPlan)
      : {
          moduleStatuses: {},
          completedProjectSteps: {},
          completedChecklistIds: [],
          savedOpportunityIds: [],
          weeklyGoals: [],
        };
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = safeReadStorage<ChatMessage[]>(STORAGE_KEYS.chat);
    return saved ?? [];
  });

  const [view, setView] = useState<AppView>(() => {
    const savedProfile = safeReadStorage<StudentProfile>(STORAGE_KEYS.profile);
    const savedView = safeReadStorage<AppView>(STORAGE_KEYS.view);
    if (savedView === "workspace" && savedProfile) return "workspace";
    return "landing";
  });

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isRefreshingAI, setIsRefreshingAI] = useState(false);
  const [isGeneratingProject, setIsGeneratingProject] = useState(false);
  const [projectFeedbackMessage, setProjectFeedbackMessage] = useState<string | null>(null);
  const [isChatSending, setIsChatSending] = useState(false);
  const [editingExistingProfile, setEditingExistingProfile] = useState(false);

  // Persist core state
  useEffect(() => {
    try {
      if (profile) localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
      if (plan) localStorage.setItem(STORAGE_KEYS.plan, JSON.stringify(plan));
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
      localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(chatMessages));
      localStorage.setItem(STORAGE_KEYS.view, JSON.stringify(view));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, plan, progress, chatMessages, view]);

  const enrichPlanWithAI = async (
    targetProfile: StudentProfile,
    fallbackPlan: GeneratedCareerPlan,
    focusCareerTitle?: string
  ) => {
    setIsRefreshingAI(true);
    try {
      const response = await fetch("/api/ai/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: targetProfile, focusCareerTitle }),
      });

      const result = await response.json();
      if (response.ok && result.aiAvailable && result.plan?.recommendations?.length > 0) {
        const aiPlan: GeneratedCareerPlan = {
          source: "gemini",
          sourceNote: "Personalized via Gemini AI using your saved academic profile.",
          headline: result.plan.headline || fallbackPlan.headline,
          advisorSummary: result.plan.advisorSummary || fallbackPlan.advisorSummary,
          recommendations: result.plan.recommendations,
          selectedCareerId: result.plan.recommendations[0].id,
          roadmap:
            Array.isArray(result.plan.roadmap) && result.plan.roadmap.length > 0
              ? result.plan.roadmap
              : fallbackPlan.roadmap,
          projects:
            Array.isArray(result.plan.projects) && result.plan.projects.length > 0
              ? result.plan.projects
              : fallbackPlan.projects,
          weeklyGoals:
            Array.isArray(result.plan.weeklyGoals) && result.plan.weeklyGoals.length > 0
              ? result.plan.weeklyGoals.map((g: { id?: string; title: string; category?: string }, i: number) => ({
                  id: g.id || `wg-ai-${i}`,
                  title: g.title,
                  category:
                    g.category === "Project" || g.category === "Career Prep"
                      ? g.category
                      : "Learning",
                  completed: false,
                }))
              : fallbackPlan.weeklyGoals,
          generatedAt: new Date().toISOString(),
        };

        setPlan(aiPlan);
        setProgress((prev) => ({
          ...prev,
          weeklyGoals: aiPlan.weeklyGoals,
        }));
      } else {
        const reason =
          result?.reason || "External AI API is currently unavailable.";
        setPlan({
          ...fallbackPlan,
          source: "rule-engine",
          sourceNote: `${reason} Showing tailored recommendations from the contextual profile engine.`,
        });
      }
    } catch {
      setPlan({
        ...fallbackPlan,
        source: "rule-engine",
        sourceNote:
          "Could not reach the AI server endpoint. Showing tailored recommendations from the contextual profile engine.",
      });
    } finally {
      setIsRefreshingAI(false);
    }
  };

  const activateProfile = (nextProfile: StudentProfile, callLiveAI: boolean) => {
    const initialPlan = generateContextualCareerPlan(nextProfile);
    const initialProgress = buildInitialProgress(initialPlan);
    const welcomeMsg = createWelcomeChatMessage(nextProfile, initialPlan);

    setProfile(nextProfile);
    setPlan(initialPlan);
    setProgress(initialProgress);
    setChatMessages([welcomeMsg]);
    setProjectFeedbackMessage(null);
    setActiveTab("dashboard");
    setView("workspace");
    setMobileMenuOpen(false);

    if (callLiveAI) {
      void enrichPlanWithAI(nextProfile, initialPlan);
    }
  };

  const handleOnboardingComplete = (savedProfile: StudentProfile) => {
    setEditingExistingProfile(false);
    activateProfile(savedProfile, true);
  };

  const handleSelectDemoProfile = (demo: StudentProfile) => {
    setEditingExistingProfile(false);
    activateProfile(demo, false);
  };

  const handleRefreshWithAI = () => {
    if (!profile || !plan) return;
    const activeCareer = plan.recommendations.find((r) => r.id === plan.selectedCareerId);
    void enrichPlanWithAI(profile, plan, activeCareer?.title);
  };

  const handleSelectPrimaryCareer = (careerId: string) => {
    if (!plan) return;
    setPlan({ ...plan, selectedCareerId: careerId });
  };

  const handleUpdateModuleStatus = (moduleId: string, status: ModuleStatus) => {
    setProgress((prev) => ({
      ...prev,
      moduleStatuses: {
        ...prev.moduleStatuses,
        [moduleId]: status,
      },
    }));
  };

  const handleToggleProjectStep = (projectId: string, stepIndex: number) => {
    setProgress((prev) => {
      const current = prev.completedProjectSteps[projectId] || [];
      const exists = current.includes(stepIndex);
      const updated = exists
        ? current.filter((idx) => idx !== stepIndex)
        : [...current, stepIndex];
      return {
        ...prev,
        completedProjectSteps: {
          ...prev.completedProjectSteps,
          [projectId]: updated,
        },
      };
    });
  };

  const handleGenerateProject = async (difficulty: DifficultyLevel) => {
    if (!profile || !plan) return;
    const activeCareer =
      plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];
    setIsGeneratingProject(true);
    setProjectFeedbackMessage(null);

    try {
      const response = await fetch("/api/ai/project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          careerTitle: activeCareer.title,
          difficulty,
        }),
      });
      const result = await response.json();

      if (response.ok && result.aiAvailable && result.project?.title) {
        const newProj: ProjectRecommendation = {
          id: result.project.id || `proj-ai-${Date.now()}`,
          title: result.project.title,
          description: result.project.description,
          difficulty:
            result.project.difficulty === "Beginner" ||
            result.project.difficulty === "Advanced"
              ? result.project.difficulty
              : difficulty,
          technologies: result.project.technologies || [],
          skillsGained: result.project.skillsGained || [],
          estimatedTime: result.project.estimatedTime || "2 weeks",
          implementationSteps: result.project.implementationSteps || [],
        };
        setPlan({
          ...plan,
          projects: [newProj, ...plan.projects],
        });
      } else {
        const fallbackProj = generateFallbackProject(profile, activeCareer.title, difficulty);
        setPlan({
          ...plan,
          projects: [fallbackProj, ...plan.projects],
        });
        setProjectFeedbackMessage(
          `Demo Fallback Project Added (${result?.reason || "External AI API unavailable"}).`
        );
      }
    } catch {
      const fallbackProj = generateFallbackProject(profile, activeCareer.title, difficulty);
      setPlan({
        ...plan,
        projects: [fallbackProj, ...plan.projects],
      });
      setProjectFeedbackMessage(
        "Demo Fallback Project Added (could not connect to AI endpoint)."
      );
    } finally {
      setIsGeneratingProject(false);
    }
  };

  const handleToggleWeeklyGoal = (goalId: string) => {
    setProgress((prev) => ({
      ...prev,
      weeklyGoals: prev.weeklyGoals.map((g) =>
        g.id === goalId ? { ...g, completed: !g.completed } : g
      ),
    }));
  };

  const handleAddWeeklyGoal = (title: string, category: WeeklyGoalItem["category"]) => {
    setProgress((prev) => ({
      ...prev,
      weeklyGoals: [
        ...prev.weeklyGoals,
        { id: `wg-${Date.now()}`, title, category, completed: false },
      ],
    }));
  };

  const handleDeleteWeeklyGoal = (goalId: string) => {
    setProgress((prev) => ({
      ...prev,
      weeklyGoals: prev.weeklyGoals.filter((g) => g.id !== goalId),
    }));
  };

  const handleToggleSaveOpportunity = (id: string) => {
    setProgress((prev) => {
      const exists = prev.savedOpportunityIds.includes(id);
      return {
        ...prev,
        savedOpportunityIds: exists
          ? prev.savedOpportunityIds.filter((item) => item !== id)
          : [...prev.savedOpportunityIds, id],
      };
    });
  };

  const handleToggleChecklistItem = (id: string) => {
    setProgress((prev) => {
      const exists = prev.completedChecklistIds.includes(id);
      return {
        ...prev,
        completedChecklistIds: exists
          ? prev.completedChecklistIds.filter((item) => item !== id)
          : [...prev.completedChecklistIds, id],
      };
    });
  };

  const handleSendChatMessage = async (text: string) => {
    if (!profile || !plan) return;
    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    const nextMessages = [...chatMessages, userMsg];
    setChatMessages(nextMessages);
    setIsChatSending(true);

    const activeCareer =
      plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];
    const completedModulesCount = plan.roadmap.filter(
      (m) => progress.moduleStatuses[m.id] === "completed"
    ).length;

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          profile,
          selectedCareer: activeCareer.title,
          progressSummary: `${completedModulesCount} of ${plan.roadmap.length} roadmap modules completed`,
          history: nextMessages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const result = await response.json();

      if (response.ok && result.aiAvailable && result.reply) {
        setChatMessages((prev) => [
          ...prev,
          {
            id: `msg-a-${Date.now()}`,
            role: "assistant",
            content: result.reply,
            timestamp: new Date().toISOString(),
            responseMode: "gemini",
          },
        ]);
      } else {
        const fallbackText = generateRuleBasedChatResponse(
          text,
          profile,
          plan,
          completedModulesCount
        );
        setChatMessages((prev) => [
          ...prev,
          {
            id: `msg-a-${Date.now()}`,
            role: "assistant",
            content: fallbackText,
            timestamp: new Date().toISOString(),
            responseMode: "demo-fallback",
            fallbackReason: result?.reason || "External AI API unavailable",
          },
        ]);
      }
    } catch {
      const fallbackText = generateRuleBasedChatResponse(
        text,
        profile,
        plan,
        completedModulesCount
      );
      setChatMessages((prev) => [
        ...prev,
        {
          id: `msg-a-${Date.now()}`,
          role: "assistant",
          content: fallbackText,
          timestamp: new Date().toISOString(),
          responseMode: "demo-fallback",
          fallbackReason: "Network connection to AI endpoint failed",
        },
      ]);
    } finally {
      setIsChatSending(false);
    }
  };

  const handleResetChat = () => {
    if (!profile || !plan) return;
    setChatMessages([createWelcomeChatMessage(profile, plan)]);
  };

  if (view === "landing") {
    return (
      <LandingPage
        hasSavedProfile={Boolean(profile && plan)}
        onStartOnboarding={() => {
          setEditingExistingProfile(false);
          setView("onboarding");
        }}
        onOpenWorkspace={() => setView("workspace")}
        onSelectDemoProfile={handleSelectDemoProfile}
      />
    );
  }

  if (view === "onboarding" || !profile || !plan) {
    return (
      <OnboardingWizard
        initialProfile={editingExistingProfile ? profile : null}
        onComplete={handleOnboardingComplete}
        onCancel={() => {
          setEditingExistingProfile(false);
          setView(profile && plan ? "workspace" : "landing");
        }}
      />
    );
  }

  const activeNavLabel = NAV_ITEMS.find((item) => item.id === activeTab)?.label || "Dashboard";

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={() => setView("landing")}
            className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700"
          >
            CareerOS
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Workspace navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-800 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${active ? "text-blue-700" : "text-slate-400"}`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Demo Profile Switcher for Evaluators */}
        <div className="border-t border-slate-200 p-4 space-y-3">
          <div>
            <label
              htmlFor="demo-switcher-desktop"
              className="block text-xs font-semibold text-slate-500"
            >
              Switch Student Profile
            </label>
            <select
              id="demo-switcher-desktop"
              value={profile.id.startsWith("demo-") ? profile.id : "custom"}
              onChange={(e) => {
                const selected = DEMO_PROFILES.find((d) => d.id === e.target.value);
                if (selected) handleSelectDemoProfile(selected);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {!profile.id.startsWith("demo-") && (
                <option value="custom">Custom: {profile.name}</option>
              )}
              {DEMO_PROFILES.map((d) => (
                <option key={d.id} value={d.id}>
                  Demo: {d.name} ({d.educationLevel.split(" ")[0]})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingExistingProfile(false);
              setView("onboarding");
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New Onboarding Profile</span>
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView("landing");
                }}
                className="font-display text-lg font-bold text-slate-900"
              >
                CareerOS
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 p-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-blue-50 text-blue-800 font-semibold"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-slate-200 p-4 space-y-3">
              <label
                htmlFor="demo-switcher-mobile"
                className="block text-xs font-semibold text-slate-500"
              >
                Switch Student Profile
              </label>
              <select
                id="demo-switcher-mobile"
                value={profile.id.startsWith("demo-") ? profile.id : "custom"}
                onChange={(e) => {
                  const selected = DEMO_PROFILES.find((d) => d.id === e.target.value);
                  if (selected) handleSelectDemoProfile(selected);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
              >
                {!profile.id.startsWith("demo-") && (
                  <option value="custom">Custom: {profile.name}</option>
                )}
                {DEMO_PROFILES.map((d) => (
                  <option key={d.id} value={d.id}>
                    Demo: {d.name} ({d.educationLevel.split(" ")[0]})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setEditingExistingProfile(false);
                  setView("onboarding");
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>New Onboarding Profile</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open workspace navigation"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline">CareerOS</span>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-slate-900 truncate">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden text-xs text-slate-500 md:inline">
              {profile.name} · {profile.educationLevel}
            </span>
            <button
              type="button"
              onClick={() => setActiveTab("chat")}
              className="rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
            >
              Ask AI Mentor
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 p-4 sm:p-8">
          {activeTab === "dashboard" && (
            <DashboardView
              profile={profile}
              plan={plan}
              progress={progress}
              isRefreshingAI={isRefreshingAI}
              onRefreshWithAI={handleRefreshWithAI}
              onNavigate={setActiveTab}
              onToggleWeeklyGoal={handleToggleWeeklyGoal}
              onAddWeeklyGoal={handleAddWeeklyGoal}
              onDeleteWeeklyGoal={handleDeleteWeeklyGoal}
              onEditProfile={() => {
                setEditingExistingProfile(true);
                setView("onboarding");
              }}
            />
          )}

          {activeTab === "discovery" && (
            <CareerDiscoveryView
              profile={profile}
              plan={plan}
              onSelectPrimaryCareer={handleSelectPrimaryCareer}
            />
          )}

          {activeTab === "roadmap" && (
            <RoadmapView
              profile={profile}
              plan={plan}
              progress={progress}
              onUpdateModuleStatus={handleUpdateModuleStatus}
            />
          )}

          {activeTab === "projects" && (
            <ProjectsView
              profile={profile}
              plan={plan}
              progress={progress}
              isGeneratingProject={isGeneratingProject}
              projectFeedbackMessage={projectFeedbackMessage}
              onToggleProjectStep={handleToggleProjectStep}
              onGenerateProject={handleGenerateProject}
            />
          )}

          {activeTab === "opportunities" && (
            <OpportunitiesView
              profile={profile}
              savedOpportunityIds={progress.savedOpportunityIds}
              onToggleSaveOpportunity={handleToggleSaveOpportunity}
            />
          )}

          {activeTab === "chat" && (
            <ChatbotView
              profile={profile}
              plan={plan}
              messages={chatMessages}
              isSending={isChatSending}
              onSendMessage={handleSendChatMessage}
              onResetChat={handleResetChat}
            />
          )}

          {activeTab === "prep" && (
            <ResumeInterviewView
              profile={profile}
              plan={plan}
              completedChecklistIds={progress.completedChecklistIds}
              onToggleChecklistItem={handleToggleChecklistItem}
            />
          )}
        </main>
      </div>
    </div>
  );
}
