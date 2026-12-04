import React, { useState } from "react";
import { CheckCircle2, Circle, Plus, Sparkles } from "lucide-react";
import type {
  DifficultyLevel,
  GeneratedCareerPlan,
  ProjectRecommendation,
  StudentProfile,
  WorkspaceProgress,
} from "../types/career";

interface ProjectsViewProps {
  profile: StudentProfile;
  plan: GeneratedCareerPlan;
  progress: WorkspaceProgress;
  isGeneratingProject: boolean;
  projectFeedbackMessage: string | null;
  onToggleProjectStep: (projectId: string, stepIndex: number) => void;
  onGenerateProject: (difficulty: DifficultyLevel) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  profile,
  plan,
  progress,
  isGeneratingProject,
  projectFeedbackMessage,
  onToggleProjectStep,
  onGenerateProject,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<"All" | DifficultyLevel>("All");
  const [requestedDifficulty, setRequestedDifficulty] = useState<DifficultyLevel>("Intermediate");

  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];

  const visibleProjects: ProjectRecommendation[] =
    difficultyFilter === "All"
      ? plan.projects
      : plan.projects.filter((p) => p.difficulty === difficultyFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-blue-700">AI Project Recommendations</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Practical Projects for {activeCareer.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Selected for {profile.name} ({profile.preferredLearningStyle}). Track each step as you
            build portfolio-ready proof.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficultyFilter(lvl)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  difficultyFilter === lvl
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Generate Custom Project Control */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Want another tailored build idea?
          </h2>
          <p className="text-xs text-slate-600">
            Generate an additional practical project calibrated to your current skills and target
            career.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            value={requestedDifficulty}
            onChange={(e) => setRequestedDifficulty(e.target.value as DifficultyLevel)}
            aria-label="Project difficulty"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <button
            type="button"
            disabled={isGeneratingProject}
            onClick={() => onGenerateProject(requestedDifficulty)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap"
          >
            {isGeneratingProject ? (
              <Sparkles className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isGeneratingProject ? "Generating..." : "Add AI Project"}</span>
          </button>
        </div>
      </section>

      {projectFeedbackMessage && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          {projectFeedbackMessage}
        </div>
      )}

      {visibleProjects.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No {difficultyFilter} projects currently listed.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Switch to All levels or generate a {difficultyFilter} project above.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleProjects.map((project) => {
            const completedSteps = progress.completedProjectSteps[project.id] || [];
            return (
              <article
                key={project.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">{project.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.estimatedTime}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {completedSteps.length}/{project.implementationSteps.length} steps completed
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-4">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900">
                        Technologies & Tools Required
                      </h3>
                      <p className="mt-1 text-sm text-slate-700">
                        {project.technologies.join(" · ")}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900">Skills Gained</h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {project.skillsGained.join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="text-xs font-semibold text-slate-900">
                      Implementation Steps (click to track progress)
                    </h3>
                    <ol className="mt-2.5 space-y-2">
                      {project.implementationSteps.map((stepText, idx) => {
                        const checked = completedSteps.includes(idx);
                        return (
                          <li key={idx}>
                            <button
                              type="button"
                              onClick={() => onToggleProjectStep(project.id, idx)}
                              className="flex w-full items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left transition-colors hover:border-slate-300"
                            >
                              {checked ? (
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Circle
                                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                                  aria-hidden="true"
                                />
                              )}
                              <span
                                className={`text-sm ${
                                  checked ? "text-slate-400 line-through" : "text-slate-800"
                                }`}
                              >
                                <span className="font-mono text-xs text-slate-500 mr-1.5">
                                  {idx + 1}.
                                </span>
                                {stepText}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
