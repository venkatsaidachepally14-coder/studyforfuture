import React, { useState } from "react";
import { Check, CheckCircle2, ChevronDown, ChevronUp, Circle, Copy } from "lucide-react";
import { INTERVIEW_QUESTIONS, RESUME_CHECKLIST } from "../data/demoProfiles";
import { detectStudentTrack } from "../engine/decisionEngine";
import type { GeneratedCareerPlan, StudentProfile } from "../types/career";

interface ResumeInterviewViewProps {
  profile: StudentProfile;
  plan: GeneratedCareerPlan;
  completedChecklistIds: string[];
  onToggleChecklistItem: (id: string) => void;
}

export const ResumeInterviewView: React.FC<ResumeInterviewViewProps> = ({
  profile,
  plan,
  completedChecklistIds,
  onToggleChecklistItem,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"resume" | "interview" | "communication">(
    "resume"
  );
  const [questionFilter, setQuestionFilter] = useState<"All" | "Technical" | "HR & Behavioral">(
    "All"
  );
  const [openQuestionIds, setOpenQuestionIds] = useState<string[]>([INTERVIEW_QUESTIONS[0].id]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];
  const trackKey = detectStudentTrack(profile);
  const trackTag = trackKey.startsWith("class10")
    ? "class10"
    : trackKey === "finance"
    ? "finance"
    : "tech";

  const relevantQuestions = INTERVIEW_QUESTIONS.filter((q) => {
    const matchesTrack = q.track === trackTag || q.track === "general";
    if (!matchesTrack) return false;
    if (questionFilter !== "All" && q.type !== questionFilter) return false;
    return true;
  });

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const resumeSummaryTemplate = `${profile.name} | ${profile.currentQualification}
Target Focus: ${activeCareer.title}
Core Strengths: ${[...profile.existingSkills, ...activeCareer.technicalSkills.slice(0, 3)]
    .slice(0, 5)
    .join(", ")}
Goal: ${profile.careerGoals}`;

  const projectBulletTemplate = plan.projects[0]
    ? `• Built "${plan.projects[0].title}" using ${plan.projects[0].technologies.join(
        ", "
      )}, implementing ${plan.projects[0].implementationSteps.length} structured milestones to demonstrate ${plan.projects[0].skillsGained.join(
        " and "
      )}.`
    : "";

  const elevatorPitch = `Hi, I'm ${profile.name}, currently a ${profile.currentQualification} student focusing on ${profile.interests
    .slice(0, 2)
    .join(" and ")}. I've built foundational skills in ${
    profile.existingSkills.slice(0, 2).join(" and ") || "core analytical subjects"
  }, and I'm actively working on ${
    plan.projects[0]?.title || "applied portfolio projects"
  } as I prepare for opportunities in ${activeCareer.title}.`;

  const outreachEmailTemplate = `Subject: Student Inquiry — ${activeCareer.title} Opportunities (${profile.name})

Hello [Hiring Manager / Mentor Name],

I am ${profile.name}, a ${profile.currentQualification} student passionate about ${profile.interests
    .slice(0, 2)
    .join(" and ")}. I recently built "${
    plan.projects[0]?.title || "an applied portfolio project"
  }" using ${
    plan.projects[0]?.technologies.slice(0, 3).join(", ") || "industry tools"
  } and am actively building towards ${activeCareer.title}.

If your team has upcoming internship openings or short project collaborations, I would welcome the chance to share my work and learn how I can contribute.

Best regards,
${profile.name}`;

  const checklistScore = Math.round(
    (completedChecklistIds.length / RESUME_CHECKLIST.length) * 100
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-blue-700">Career Readiness Studio</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Resume & Interview Preparation
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Tailored guidance, ATS checklist, technical & HR questions, and communication drills for{" "}
            {activeCareer.title}.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 shrink-0 self-start">
          {(
            [
              { key: "resume", label: "Resume Guide & Checklist" },
              { key: "interview", label: "Technical & HR Prep" },
              { key: "communication", label: "Communication Lab" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveSubTab(tab.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeSubTab === tab.key
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeSubTab === "resume" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Checklist */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Interactive Resume Checklist
                </h2>
                <p className="text-xs text-slate-500">
                  Check off items as you verify your CV—feeds directly into Dashboard readiness.
                </p>
              </div>
              <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                {checklistScore}% ready
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {RESUME_CHECKLIST.map((item) => {
                const checked = completedChecklistIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleChecklistItem(item.id)}
                    className="flex w-full items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-colors hover:border-slate-300"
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
                    <div>
                      <p className="text-xs font-semibold text-slate-500">{item.section}</p>
                      <p
                        className={`mt-0.5 text-sm font-medium ${
                          checked ? "text-slate-400 line-through" : "text-slate-900"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">{item.tip}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Copyable Resume Snippets */}
          <section className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Personalized Header Summary
                </h2>
                <button
                  type="button"
                  onClick={() => copyText("summary", resumeSummaryTemplate)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  {copiedKey === "summary" ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 font-sans">
                {resumeSummaryTemplate}
              </pre>
            </div>

            {projectBulletTemplate && (
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Project Impact Bullet Template
                  </h2>
                  <button
                    type="button"
                    onClick={() => copyText("bullet", projectBulletTemplate)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                  >
                    {copiedKey === "bullet" ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  {projectBulletTemplate}
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {activeSubTab === "interview" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
              {(["All", "Technical", "HR & Behavioral"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setQuestionFilter(type)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    questionFilter === type
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Showing {relevantQuestions.length} track-relevant practice questions
            </p>
          </div>

          <div className="space-y-3">
            {relevantQuestions.map((q) => {
              const isOpen = openQuestionIds.includes(q.id);
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(q.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50"
                  >
                    <div>
                      <span className="text-xs font-semibold text-blue-700">{q.type}</span>
                      <h2 className="mt-0.5 font-display text-base font-bold text-slate-900">
                        {q.question}
                      </h2>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-5 space-y-4">
                      <div>
                        <h3 className="text-xs font-semibold text-slate-900">
                          Key Concepts Interviewers Look For
                        </h3>
                        <ul className="mt-1.5 space-y-1 text-sm text-slate-600">
                          {q.keyPoints.map((pt) => (
                            <li key={pt}>· {pt}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-slate-900">
                          Strong Sample Answer Framework
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {q.sampleAnswer}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === "communication" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                30-Second Personal Introduction Script
              </h2>
              <button
                type="button"
                onClick={() => copyText("pitch", elevatorPitch)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                {copiedKey === "pitch" ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Script</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Practice speaking this aloud clearly in 25–30 seconds without rushing.
            </p>
            <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
              {elevatorPitch}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <h3 className="text-xs font-semibold text-slate-900">
                3 High-Impact Communication Habits
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                <li>
                  · Answer in 3 parts: direct conclusion first, supporting reason second, concrete
                  example third.
                </li>
                <li>
                  · Pause 1 full second before answering technical questions instead of filling
                  silence with "um".
                </li>
                <li>
                  · When you do not know an exact answer, explain how you would test or look it up.
                </li>
              </ul>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Cold Outreach & Internship Email Template
              </h2>
              <button
                type="button"
                onClick={() => copyText("email", outreachEmailTemplate)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                {copiedKey === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Short, respectful outreach message pre-filled with your current profile and project.
            </p>
            <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800 font-sans">
              {outreachEmailTemplate}
            </pre>
          </section>
        </div>
      )}
    </div>
  );
};
