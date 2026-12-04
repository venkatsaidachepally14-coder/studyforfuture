import React, { useState } from "react";
import { CheckCircle2, Clock, ExternalLink } from "lucide-react";
import type {
  DifficultyLevel,
  GeneratedCareerPlan,
  ModuleStatus,
  StudentProfile,
  WorkspaceProgress,
} from "../types/career";

interface RoadmapViewProps {
  profile: StudentProfile;
  plan: GeneratedCareerPlan;
  progress: WorkspaceProgress;
  onUpdateModuleStatus: (moduleId: string, status: ModuleStatus) => void;
}

const LEVELS: Array<"All" | DifficultyLevel> = ["All", "Beginner", "Intermediate", "Advanced"];

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  profile,
  plan,
  progress,
  onUpdateModuleStatus,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<"All" | DifficultyLevel>("All");

  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];

  const completedCount = plan.roadmap.filter(
    (m) => progress.moduleStatuses[m.id] === "completed"
  ).length;
  const pct = plan.roadmap.length > 0 ? Math.round((completedCount / plan.roadmap.length) * 100) : 0;

  const visibleModules =
    selectedLevel === "All"
      ? plan.roadmap
      : plan.roadmap.filter((m) => m.level === selectedLevel);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-blue-700">Personalized Learning Roadmap</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Step-by-Step Plan for {activeCareer.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Adapted for {profile.name}'s {profile.preferredLearningStyle} style ·{" "}
            {completedCount} of {plan.roadmap.length} modules completed ({pct}%).
          </p>
        </div>

        {/* Segmented Filter Control */}
        <div
          className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 shrink-0 self-start"
          role="tablist"
          aria-label="Filter roadmap by skill level"
        >
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              role="tab"
              aria-selected={selectedLevel === lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedLevel === lvl
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-700">
          <span>Overall Curriculum Completion</span>
          <span className="font-mono tabular-nums">
            {completedCount} / {plan.roadmap.length} Modules ({pct}%)
          </span>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Sequenced Modules */}
      <div className="space-y-4">
        {visibleModules.map((mod, idx) => {
          const status: ModuleStatus = progress.moduleStatuses[mod.id] || "not_started";
          return (
            <article
              key={mod.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      Module {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        mod.level === "Beginner"
                          ? "text-emerald-700"
                          : mod.level === "Intermediate"
                          ? "text-blue-700"
                          : "text-slate-800"
                      }`}
                    >
                      {mod.level}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{mod.estimatedDuration}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                    {mod.title}
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>

                {/* Progress Status Selector */}
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 shrink-0 self-start">
                  {(
                    [
                      { value: "not_started", label: "To Do" },
                      { value: "in_progress", label: "In Progress" },
                      { value: "completed", label: "Completed" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onUpdateModuleStatus(mod.id, opt.value)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        status === opt.value
                          ? opt.value === "completed"
                            ? "bg-emerald-700 text-white"
                            : opt.value === "in_progress"
                            ? "bg-amber-600 text-white"
                            : "bg-slate-900 text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {opt.value === "completed" && status === "completed" && (
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      {opt.value === "in_progress" && status === "in_progress" && (
                        <Clock className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Skills You Will Learn</h3>
                  <p className="mt-1 text-sm text-slate-600">{mod.skillsToLearn.join(" · ")}</p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Weekly Learning Goal</h3>
                  <p className="mt-1 text-sm text-slate-600">{mod.weeklyGoal}</p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Recommended Resources</h3>
                  <ul className="mt-1 space-y-1.5">
                    {mod.resources.map((res) => (
                      <li key={res.url + res.title}>
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline"
                        >
                          <span>
                            {res.title} ({res.provider})
                          </span>
                          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
