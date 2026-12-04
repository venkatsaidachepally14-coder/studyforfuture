import React, { useState } from "react";
import { Check, Scale } from "lucide-react";
import type { CareerRecommendation, GeneratedCareerPlan, StudentProfile } from "../types/career";

interface CareerDiscoveryViewProps {
  profile: StudentProfile;
  plan: GeneratedCareerPlan;
  onSelectPrimaryCareer: (careerId: string) => void;
}

export const CareerDiscoveryView: React.FC<CareerDiscoveryViewProps> = ({
  profile,
  plan,
  onSelectPrimaryCareer,
}) => {
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    plan.recommendations.slice(0, 2).map((r) => r.id)
  );
  const [showCompareTable, setShowCompareTable] = useState(false);

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      if (compareIds.length > 1) {
        setCompareIds(compareIds.filter((c) => c !== id));
      }
    } else if (compareIds.length < 3) {
      setCompareIds([...compareIds, id]);
    }
  };

  const comparedCareers: CareerRecommendation[] = plan.recommendations.filter((r) =>
    compareIds.includes(r.id)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-blue-700">AI Career & Stream Discovery</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            {plan.headline}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Ranked for {profile.name} ({profile.currentQualification}) based on interests in{" "}
            {profile.interests.join(", ")}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCompareTable((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            showCompareTable
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
          }`}
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {showCompareTable
              ? "Hide Comparison Table"
              : `Compare Selected (${comparedCareers.length})`}
          </span>
        </button>
      </div>

      {/* Career Comparison Matrix */}
      {showCompareTable && comparedCareers.length >= 2 && (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Side-by-Side Career Comparison
            </h2>
            <p className="text-xs text-slate-500">
              Select up to 3 careers below to compare qualifications, skills, and entry roles.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-white">
                  <th className="w-48 px-6 py-3.5 text-xs font-semibold text-slate-500">
                    Dimension
                  </th>
                  {comparedCareers.map((c) => (
                    <th key={c.id} className="px-6 py-3.5 font-display text-sm font-bold text-slate-900">
                      {c.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-6 py-3.5 text-xs font-semibold text-slate-600">Profile Match</td>
                  {comparedCareers.map((c) => (
                    <td key={c.id} className="px-6 py-3.5 font-mono text-sm font-semibold text-blue-700 tabular-nums">
                      {c.fitScore}% match
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 text-xs font-semibold text-slate-600">
                    Required Qualifications
                  </td>
                  {comparedCareers.map((c) => (
                    <td key={c.id} className="px-6 py-3.5 text-xs leading-relaxed text-slate-700">
                      {c.requiredQualifications.join(" · ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 text-xs font-semibold text-slate-600">
                    Technical Skills
                  </td>
                  {comparedCareers.map((c) => (
                    <td key={c.id} className="px-6 py-3.5 text-xs leading-relaxed text-slate-700">
                      {c.technicalSkills.join(", ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 text-xs font-semibold text-slate-600">Soft Skills</td>
                  {comparedCareers.map((c) => (
                    <td key={c.id} className="px-6 py-3.5 text-xs leading-relaxed text-slate-700">
                      {c.softSkills.join(", ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 text-xs font-semibold text-slate-600">
                    Career Opportunities
                  </td>
                  {comparedCareers.map((c) => (
                    <td key={c.id} className="px-6 py-3.5 text-xs leading-relaxed text-slate-700">
                      {c.careerOpportunities.join(" · ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 text-xs font-semibold text-slate-600">
                    Time to Readiness
                  </td>
                  {comparedCareers.map((c) => (
                    <td key={c.id} className="px-6 py-3.5 font-mono text-xs text-slate-800 tabular-nums">
                      {c.timeToReadiness}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Career Cards */}
      <div className="grid grid-cols-1 gap-6">
        {plan.recommendations.map((career) => {
          const isPrimary = career.id === plan.selectedCareerId;
          const isCompared = compareIds.includes(career.id);

          return (
            <article
              key={career.id}
              className={`rounded-xl border bg-white p-6 transition-colors ${
                isPrimary ? "border-blue-600" : "border-slate-200"
              }`}
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{career.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-blue-700 tabular-nums">
                      {career.fitScore}% Profile Fit
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{career.timeToReadiness}</span>
                    {isPrimary && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-700">Active Primary Goal</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
                    {career.title}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {career.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      toggleCompare(career.id);
                      setShowCompareTable(true);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isCompared
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {isCompared && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{isCompared ? "In Comparison" : "Add to Compare"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPrimaryCareer(career.id)}
                    disabled={isPrimary}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isPrimary
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`}
                  >
                    {isPrimary ? "Selected Primary Goal" : "Set as Primary Goal"}
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Why It Matches You</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {career.whyItMatches}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Required Qualifications</h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-slate-600">
                    {career.requiredQualifications.map((q) => (
                      <li key={q}>· {q}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">
                    Technical & Soft Skills
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-700">
                    <span className="font-medium text-slate-900">Technical:</span>{" "}
                    {career.technicalSkills.join(", ")}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600">
                    <span className="font-medium text-slate-900">Soft:</span>{" "}
                    {career.softSkills.join(", ")}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Career Opportunities</h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-slate-600">
                    {career.careerOpportunities.map((role) => (
                      <li key={role}>· {role}</li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-xs text-slate-500 tabular-nums">
                    {career.entrySalaryRange}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
