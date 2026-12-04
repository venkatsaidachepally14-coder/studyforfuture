import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { OPPORTUNITIES_CATALOG, RESUME_CHECKLIST } from "../data/demoProfiles";
import { detectStudentTrack } from "../engine/decisionEngine";
import type {
  GeneratedCareerPlan,
  StudentProfile,
  WeeklyGoalItem,
  WorkspaceProgress,
} from "../types/career";

export type WorkspaceTab =
  | "dashboard"
  | "discovery"
  | "roadmap"
  | "projects"
  | "opportunities"
  | "chat"
  | "prep";

interface DashboardViewProps {
  profile: StudentProfile;
  plan: GeneratedCareerPlan;
  progress: WorkspaceProgress;
  isRefreshingAI: boolean;
  onRefreshWithAI: () => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onToggleWeeklyGoal: (goalId: string) => void;
  onAddWeeklyGoal: (title: string, category: WeeklyGoalItem["category"]) => void;
  onDeleteWeeklyGoal: (goalId: string) => void;
  onEditProfile: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  plan,
  progress,
  isRefreshingAI,
  onRefreshWithAI,
  onNavigate,
  onToggleWeeklyGoal,
  onAddWeeklyGoal,
  onDeleteWeeklyGoal,
  onEditProfile,
}) => {
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalCategory, setNewGoalCategory] = useState<WeeklyGoalItem["category"]>("Learning");

  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];

  const totalModules = plan.roadmap.length;
  const completedModules = plan.roadmap.filter(
    (m) => progress.moduleStatuses[m.id] === "completed"
  ).length;
  const inProgressModules = plan.roadmap.filter(
    (m) => progress.moduleStatuses[m.id] === "in_progress"
  ).length;
  const roadmapPct = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const completedSkillsSet = new Set<string>(profile.existingSkills);
  plan.roadmap.forEach((m) => {
    if (progress.moduleStatuses[m.id] === "completed") {
      m.skillsToLearn.forEach((s) => completedSkillsSet.add(s));
    }
  });
  const totalTargetSkills = new Set<string>([
    ...profile.existingSkills,
    ...plan.roadmap.flatMap((m) => m.skillsToLearn),
  ]).size;

  const weeklyGoals = progress.weeklyGoals;
  const completedGoals = weeklyGoals.filter((g) => g.completed).length;

  const checklistCompleted = progress.completedChecklistIds.length;
  const checklistTotal = RESUME_CHECKLIST.length;

  const projectStepsCompleted = plan.projects.reduce(
    (acc, proj) => acc + (progress.completedProjectSteps[proj.id]?.length ?? 0),
    0
  );
  const projectStepsTotal = plan.projects.reduce(
    (acc, proj) => acc + proj.implementationSteps.length,
    0
  );

  // Real weighted readiness computed strictly from completed modules, project steps, and resume checklist
  const readinessScore = Math.round(
    (totalModules > 0 ? (completedModules / totalModules) * 45 : 0) +
      (projectStepsTotal > 0 ? (projectStepsCompleted / projectStepsTotal) * 35 : 0) +
      (checklistTotal > 0 ? (checklistCompleted / checklistTotal) * 20 : 0)
  );

  const trackKey = detectStudentTrack(profile);
  const trackTag = trackKey.startsWith("class10")
    ? "class10"
    : trackKey === "finance"
    ? "finance"
    : "tech";

  const upcomingOpportunities = OPPORTUNITIES_CATALOG.filter(
    (opp) => opp.tracks.includes(trackTag) || opp.tracks.includes("general")
  ).slice(0, 3);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    onAddWeeklyGoal(newGoalTitle.trim(), newGoalCategory);
    setNewGoalTitle("");
  };

  return (
    <div className="space-y-8">
      {/* Welcome & Active Context Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{profile.educationLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.currentQualification}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.preferredLearningStyle}</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back, {profile.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.advisorSummary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onEditProfile}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Edit Profile
            </button>
            <button
              type="button"
              onClick={onRefreshWithAI}
              disabled={isRefreshingAI}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshingAI ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>{isRefreshingAI ? "Analyzing with AI..." : "Analyze with Gemini AI"}</span>
            </button>
          </div>
        </div>

        {plan.sourceNote && (
          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
            <span className="font-semibold">
              {plan.source === "gemini" ? "Live Gemini AI Plan:" : "Demo Rule-Based Fallback:"}
            </span>{" "}
            {plan.sourceNote}
          </div>
        )}

        {/* 4 Computed Metric Blocks */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Learning Progress</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {roadmapPct}%
            </p>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              {completedModules} completed · {inProgressModules} active of {totalModules} modules
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Skills Completed</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {completedSkillsSet.size} / {totalTargetSkills}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Includes {profile.existingSkills.length} starting skills
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Weekly Goals</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {completedGoals} / {weeklyGoals.length}
            </p>
            <p className="mt-1 text-xs text-slate-600">Tasks checked off this week</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Career Readiness</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {readinessScore}%
            </p>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              {projectStepsCompleted}/{projectStepsTotal} project steps · {checklistCompleted}/
              {checklistTotal} resume checks
            </p>
          </div>
        </div>
      </section>

      {/* Primary Recommendation + Weekly Goals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-700">Primary Recommended Path</p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                {activeCareer.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {activeCareer.category} · {activeCareer.timeToReadiness} ·{" "}
                {activeCareer.entrySalaryRange}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("discovery")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <span>Compare Paths</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">{activeCareer.whyItMatches}</p>

          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-slate-900">Key Technical Skills</p>
              <p className="mt-1.5 text-sm text-slate-600">
                {activeCareer.technicalSkills.join(" · ")}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900">Immediate Next Milestone</p>
              <p className="mt-1.5 text-sm text-slate-600">{activeCareer.nextMilestone}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("roadmap")}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              Continue Learning Roadmap
            </button>
            <button
              type="button"
              onClick={() => onNavigate("chat")}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Ask AI Mentor About This Path
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">Weekly Goals</h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {completedGoals}/{weeklyGoals.length} done
            </span>
          </div>

          <ul className="mt-4 divide-y divide-slate-100">
            {weeklyGoals.map((goal) => (
              <li key={goal.id} className="flex items-start justify-between gap-3 py-3">
                <button
                  type="button"
                  onClick={() => onToggleWeeklyGoal(goal.id)}
                  className="flex flex-1 items-start gap-3 text-left"
                >
                  {goal.completed ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  )}
                  <div>
                    <span
                      className={`block text-sm ${
                        goal.completed ? "text-slate-400 line-through" : "text-slate-800"
                      }`}
                    >
                      {goal.title}
                    </span>
                    <span className="text-xs text-slate-500">{goal.category}</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteWeeklyGoal(goal.id)}
                  aria-label={`Remove goal ${goal.title}`}
                  className="p-1 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddGoal} className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4 sm:flex-row">
            <input
              type="text"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="Add a weekly goal..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <select
              value={newGoalCategory}
              onChange={(e) => setNewGoalCategory(e.target.value as WeeklyGoalItem["category"])}
              aria-label="Goal category"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-700 focus:border-blue-600 focus:outline-none"
            >
              <option value="Learning">Learning</option>
              <option value="Project">Project</option>
              <option value="Career Prep">Career Prep</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </form>
        </section>
      </div>

      {/* Recommended Projects & Upcoming Opportunities */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">Recommended Projects</h2>
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              View All ({plan.projects.length})
            </button>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {plan.projects.map((proj) => {
              const doneSteps = progress.completedProjectSteps[proj.id]?.length ?? 0;
              return (
                <div key={proj.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-slate-900">{proj.title}</h3>
                    <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                      {doneSteps}/{proj.implementationSteps.length} steps
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {proj.difficulty} · {proj.technologies.join(", ")} · {proj.estimatedTime}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Upcoming Opportunities
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("opportunities")}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              Explore Directory
            </button>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {upcomingOpportunities.map((opp) => (
              <div key={opp.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{opp.title}</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {opp.category} · {opp.organization} · {opp.listingType}
                    </p>
                  </div>
                  <a
                    href={opp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 shrink-0"
                  >
                    <span>Open</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
