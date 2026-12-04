import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Plus, X } from "lucide-react";
import { DEMO_PROFILES } from "../data/demoProfiles";
import type { EducationLevel, LearningStyle, StudentProfile } from "../types/career";

interface OnboardingWizardProps {
  initialProfile?: StudentProfile | null;
  onComplete: (profile: StudentProfile) => void;
  onCancel: () => void;
}

const EDUCATION_LEVELS: EducationLevel[] = [
  "Class 10",
  "Class 11-12",
  "Undergraduate (B.Tech / B.E.)",
  "Undergraduate (B.Com / BBA / B.A. / B.Sc.)",
  "Postgraduate / Diploma",
];

const LEARNING_STYLES: LearningStyle[] = [
  "Project-Based & Hands-On",
  "Visual & Interactive",
  "Structured Reading & Case Studies",
  "Video & Guided Courses",
];

const SUGGESTED_INTERESTS = [
  "Mathematics",
  "Science & Physics",
  "Web Development",
  "Data Science & AI",
  "Finance & Accounting",
  "Corporate Banking",
  "UI/UX Design",
  "Software Engineering",
  "Business Strategy",
  "Cybersecurity",
];

const SUGGESTED_SKILLS = [
  "Algebra & Geometry",
  "HTML & CSS",
  "JavaScript Basics",
  "C / C++ Basics",
  "Python Basics",
  "MS Excel",
  "Financial Accounting",
  "Tally Fundamentals",
  "Communication",
  "Logical Reasoning",
];

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  initialProfile,
  onComplete,
  onCancel,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(initialProfile?.name ?? "");
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(
    initialProfile?.educationLevel ?? "Undergraduate (B.Tech / B.E.)"
  );
  const [currentQualification, setCurrentQualification] = useState(
    initialProfile?.currentQualification ?? ""
  );
  const [academicStream, setAcademicStream] = useState(
    initialProfile?.academicStream ?? ""
  );
  const [interests, setInterests] = useState<string[]>(initialProfile?.interests ?? []);
  const [existingSkills, setExistingSkills] = useState<string[]>(
    initialProfile?.existingSkills ?? []
  );
  const [careerGoals, setCareerGoals] = useState(initialProfile?.careerGoals ?? "");
  const [preferredLearningStyle, setPreferredLearningStyle] = useState<LearningStyle>(
    initialProfile?.preferredLearningStyle ?? "Project-Based & Hands-On"
  );

  const [customInterest, setCustomInterest] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const addCustomInterest = () => {
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (!interests.includes(trimmed)) {
      setInterests([...interests, trimmed]);
    }
    setCustomInterest("");
    setErrors((prev) => ({ ...prev, interests: "" }));
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!existingSkills.includes(trimmed)) {
      setExistingSkills([...existingSkills, trimmed]);
    }
    setCustomSkill("");
  };

  const applyDemoPreset = (preset: StudentProfile) => {
    setName(preset.name);
    setEducationLevel(preset.educationLevel);
    setCurrentQualification(preset.currentQualification);
    setAcademicStream(preset.academicStream);
    setInterests(preset.interests);
    setExistingSkills(preset.existingSkills);
    setCareerGoals(preset.careerGoals);
    setPreferredLearningStyle(preset.preferredLearningStyle);
    setErrors({});
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (!name.trim()) nextErrors.name = "Please enter your name.";
      if (!currentQualification.trim()) {
        nextErrors.currentQualification = "Please specify your current class, degree, or year.";
      }
      if (!academicStream.trim()) {
        nextErrors.academicStream =
          "Please enter your stream (or write 'Undecided' if exploring after Class 10).";
      }
    }
    if (targetStep === 2) {
      if (interests.length === 0) {
        nextErrors.interests = "Select or add at least one area of interest.";
      }
    }
    if (targetStep === 3) {
      if (!careerGoals.trim() || careerGoals.trim().length < 8) {
        nextErrors.careerGoals = "Describe your career or academic goal in a short sentence.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => (prev === 1 ? 2 : 3));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!validateStep(3)) return;

    const savedProfile: StudentProfile = {
      id: initialProfile?.id && !initialProfile.id.startsWith("demo-")
        ? initialProfile.id
        : `student-${Date.now()}`,
      name: name.trim(),
      educationLevel,
      currentQualification: currentQualification.trim(),
      academicStream: academicStream.trim(),
      interests,
      existingSkills,
      careerGoals: careerGoals.trim(),
      preferredLearningStyle,
      updatedAt: new Date().toISOString(),
    };

    onComplete(savedProfile);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
            Step {step} of 3
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="border-b border-slate-200 pb-6">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {initialProfile ? "Update Your CareerOS Profile" : "Personalize Your CareerOS Plan"}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Share your academic background and goals so recommendations, roadmaps, and AI mentor
              answers adapt specifically to you.
            </p>

            {/* Quick Evaluator Presets */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Quick fill sample:</span>
              {DEMO_PROFILES.map((demo) => (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => applyDemoPreset(demo)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 whitespace-nowrap"
                >
                  {demo.name.split(" ")[0]} ({demo.educationLevel.split(" ")[0]})
                </button>
              ))}
            </div>

            {/* Step Indicator */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                { num: 1, label: "Academic Profile" },
                { num: 2, label: "Interests & Skills" },
                { num: 3, label: "Goals & Style" },
              ].map((s) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => {
                    if (s.num < step || validateStep(step)) {
                      setStep(s.num as 1 | 2 | 3);
                    }
                  }}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    step === s.num
                      ? "border-blue-700 bg-blue-50 text-blue-800"
                      : step > s.num
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  <span className="font-mono tabular-nums">0{s.num}.</span>
                  <span className="truncate">{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6" noValidate>
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="student-name" className="block text-sm font-medium text-slate-800">
                    Student Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="e.g., Ananya Kulkarni"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="edu-level" className="block text-sm font-medium text-slate-800">
                    Education Level
                  </label>
                  <select
                    id="edu-level"
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {EDUCATION_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="current-qual"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Current Qualification
                    </label>
                    <input
                      id="current-qual"
                      type="text"
                      value={currentQualification}
                      onChange={(e) => {
                        setCurrentQualification(e.target.value);
                        setErrors((prev) => ({ ...prev, currentQualification: "" }));
                      }}
                      placeholder="e.g., B.Tech CS 2nd Year / Class 10"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                    {errors.currentQualification && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.currentQualification}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="academic-stream"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Academic Stream
                    </label>
                    <input
                      id="academic-stream"
                      type="text"
                      value={academicStream}
                      onChange={(e) => {
                        setAcademicStream(e.target.value);
                        setErrors((prev) => ({ ...prev, academicStream: "" }));
                      }}
                      placeholder="e.g., Computer Science / Commerce / Undecided"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                    {errors.academicStream && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.academicStream}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-800">
                    Areas of Interest (select at least one)
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SUGGESTED_INTERESTS.map((item) => {
                      const active = interests.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            toggleItem(interests, setInterests, item);
                            setErrors((prev) => ({ ...prev, interests: "" }));
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-blue-700 bg-blue-700 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={customInterest}
                      onChange={(e) => setCustomInterest(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomInterest();
                        }
                      }}
                      placeholder="Add another interest (e.g., Robotics, Auditing)"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={addCustomInterest}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>

                  {interests.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {interests.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleItem(interests, setInterests, item)}
                          className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800"
                        >
                          <span>{item}</span>
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}

                  {errors.interests && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.interests}</p>
                  )}
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <label className="block text-sm font-medium text-slate-800">
                    Existing Skills (optional — helps sequence your roadmap)
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SUGGESTED_SKILLS.map((skill) => {
                      const active = existingSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleItem(existingSkills, setExistingSkills, skill)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-slate-900 bg-slate-900 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{skill}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={customSkill}
                      onChange={(e) => setCustomSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomSkill();
                        }
                      }}
                      placeholder="Add another skill (e.g., Figma, SQL, Public Speaking)"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={addCustomSkill}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label htmlFor="career-goals" className="block text-sm font-medium text-slate-800">
                    Career or Academic Goal
                  </label>
                  <textarea
                    id="career-goals"
                    rows={3}
                    value={careerGoals}
                    onChange={(e) => {
                      setCareerGoals(e.target.value);
                      setErrors((prev) => ({ ...prev, careerGoals: "" }));
                    }}
                    placeholder="e.g., Choose the right stream after Class 10, or build projects to land a web development internship."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.careerGoals && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.careerGoals}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-800">
                    Preferred Learning Style
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {LEARNING_STYLES.map((style) => {
                      const active = preferredLearningStyle === style;
                      return (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setPreferredLearningStyle(style)}
                          className={`flex items-center justify-between rounded-lg border p-3.5 text-left text-sm font-medium transition-colors ${
                            active
                              ? "border-blue-700 bg-blue-50 text-blue-900"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <span>{style}</span>
                          {active && <Check className="h-4 w-4 text-blue-700 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-200 pt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <span>Generate My Career Plan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
