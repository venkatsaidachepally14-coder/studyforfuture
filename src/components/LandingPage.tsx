import React from "react";
import { ArrowRight, BookOpen, Compass, FolderKanban, MessageSquare, Sparkles } from "lucide-react";
import { DEMO_PROFILES } from "../data/demoProfiles";
import type { StudentProfile } from "../types/career";

interface LandingPageProps {
  hasSavedProfile: boolean;
  onStartOnboarding: () => void;
  onOpenWorkspace: () => void;
  onSelectDemoProfile: (profile: StudentProfile) => void;
}

const TRACK_IMAGES: Record<string, { src: string; alt: string; summary: string }> = {
  "demo-class10": {
    src: "/src/assets/images/track_science_preview_1796377273017.jpg",
    alt: "Mathematics and physics study workspace for Class 10 stream planning",
    summary: "Post-Class 10 stream selection comparing PCM, Economics, and Commerce with Applied Math.",
  },
  "demo-btech-cs": {
    src: "/src/assets/images/track_engineering_preview_1796377272436.jpg",
    alt: "Software engineering laptop and architecture sketchpad",
    summary: "Sequenced HTML, CSS, JavaScript, React, TypeScript, and internship project roadmap.",
  },
  "demo-bcom-finance": {
    src: "/src/assets/images/track_finance_preview_1796377273134.jpg",
    alt: "Corporate finance ledger and balance sheet workspace",
    summary: "Corporate finance, accounting, DCF valuation modeling, and banking career pathways.",
  },
};

export const LandingPage: React.FC<LandingPageProps> = ({
  hasSavedProfile,
  onStartOnboarding,
  onOpenWorkspace,
  onSelectDemoProfile,
}) => {
  const [heroImgFailed, setHeroImgFailed] = React.useState(false);
  const [failedTrackIds, setFailedTrackIds] = React.useState<Record<string, boolean>>({});

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CareerOS
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#personas"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Student Tracks
            </a>
            <a
              href="#capabilities"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Capabilities
            </a>
            <a
              href="#roadmap-preview"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Roadmaps
            </a>
            <a
              href="#prep-preview"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Interview Prep
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={hasSavedProfile ? onOpenWorkspace : onStartOnboarding}
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
            >
              {hasSavedProfile ? "Open Workspace" : "Get Started"}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Split Section */}
        <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-blue-700">
                Personal AI Career Companion for Students
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
                Clear career paths built around your background, not generic templates.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                Whether you are choosing your stream after Class 10, sequencing web development skills
                during B.Tech, or launching a finance career after B.Com, CareerOS turns your
                interests and skills into an actionable roadmap, portfolio projects, and interview
                readiness.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartOnboarding}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
                >
                  <span>Start Personalized Onboarding</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {hasSavedProfile ? (
                  <button
                    type="button"
                    onClick={onOpenWorkspace}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    Return to Dashboard
                  </button>
                ) : (
                  <a
                    href="#personas"
                    className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Instant Demo Profiles</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    Class 10 – Grad
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Stream to first role</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    3-Stage Plans
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Beginner to Advanced</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    Profile-Aware
                  </p>
                  <p className="mt-1 text-xs text-slate-500">AI + rule-based fallback</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_careeros_studio_1796377271193.jpg"
                    alt="Students collaborating inside a sunlit modern university career studio"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                    <Compass className="h-10 w-10 text-blue-700" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-slate-900">
                      CareerOS Student Studio
                    </p>
                    <p className="mt-1 max-w-sm text-sm text-slate-600">
                      Unified workspace for academic stream guidance, skill roadmaps, and job prep.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Instant Demo Profiles Section */}
        <section id="personas" className="border-y border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-blue-700">Contextual Decision Engine</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                  Test how recommendations adapt across student backgrounds
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Launch any sample student profile below to immediately inspect tailored career
                comparisons, sequenced roadmaps, projects, and AI mentor responses.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {DEMO_PROFILES.map((profile) => {
                const media = TRACK_IMAGES[profile.id];
                const imgBroken = failedTrackIds[profile.id];
                return (
                  <article
                    key={profile.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-colors hover:border-slate-300"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-200">
                      {!imgBroken && media ? (
                        <img
                          src={media.src}
                          alt={media.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedTrackIds((prev) => ({ ...prev, [profile.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
                          <BookOpen className="h-8 w-8 text-blue-700" aria-hidden="true" />
                          <p className="mt-2 text-sm font-semibold text-slate-900">
                            {profile.currentQualification}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{profile.educationLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{profile.interests.slice(0, 2).join(" & ")}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                        {profile.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-700">
                        {profile.currentQualification}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {media?.summary || profile.careerGoals}
                      </p>

                      <div className="mt-5 border-t border-slate-200 pt-4">
                        <p className="text-xs text-slate-500">
                          Existing skills: {profile.existingSkills.join(", ")}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectDemoProfile(profile)}
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                        >
                          <span>Load {profile.name.split(" ")[0]}'s Workspace</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Capabilities Bento Section */}
        <section id="capabilities" className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Unified Platform Architecture</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Everything required to move from confusion to career readiness
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  01. AI Career Discovery & Side-by-Side Comparison
                </h3>
                <Compass className="h-5 w-5 text-blue-700 shrink-0" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Receive ranked career or post-Class 10 stream recommendations with explicit match
                explanations, qualification requirements, technical and soft skills, and interactive
                side-by-side comparison tables.
              </p>
            </div>

            <div
              id="roadmap-preview"
              className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  02. Sequenced Learning Roadmaps
                </h3>
                <BookOpen className="h-5 w-5 text-blue-700 shrink-0" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Progress step-by-step from Beginner to Intermediate to Advanced with weekly goals,
                estimated timelines, verified courses, and live completion tracking.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  03. Practical Build-Ready Projects
                </h3>
                <FolderKanban className="h-5 w-5 text-blue-700 shrink-0" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Stop guessing what to build. Follow track-specific project blueprints with required
                technologies, expected skills gained, and checkable implementation steps.
              </p>
            </div>

            <div
              id="prep-preview"
              className="rounded-xl border border-slate-200 bg-white p-7 lg:col-span-7"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  04. Contextual AI Mentor, Opportunities & Interview Prep
                </h3>
                <MessageSquare className="h-5 w-5 text-blue-700 shrink-0" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Ask career questions to an AI assistant grounded in your profile, browse verified
                internships, hackathons, and scholarships, and rehearse technical + HR interviews
                alongside an interactive resume checklist.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-slate-900 p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold">
                Ready to generate your personal career plan?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Takes under 60 seconds. Your profile saves locally so you can track progress anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartOnboarding}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Create My Profile</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row sm:items-center lg:px-10">
          <p className="font-medium text-slate-700">
            CareerOS — Personal AI Career Companion
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#personas" className="hover:text-slate-900">
              Demo Profiles
            </a>
            <a href="#capabilities" className="hover:text-slate-900">
              Features
            </a>
            <button
              type="button"
              onClick={onStartOnboarding}
              className="font-medium text-blue-700 hover:text-blue-800"
            >
              Start Onboarding
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
