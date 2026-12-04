import React, { useState } from "react";
import { Bookmark, ExternalLink, Search } from "lucide-react";
import { OPPORTUNITIES_CATALOG } from "../data/demoProfiles";
import { detectStudentTrack } from "../engine/decisionEngine";
import type { OpportunityCategory, StudentProfile } from "../types/career";

interface OpportunitiesViewProps {
  profile: StudentProfile;
  savedOpportunityIds: string[];
  onToggleSaveOpportunity: (id: string) => void;
}

const CATEGORIES: Array<"All" | OpportunityCategory> = [
  "All",
  "Internship",
  "Entry-Level Job",
  "Hackathon",
  "Scholarship",
  "Career Event",
];

export const OpportunitiesView: React.FC<OpportunitiesViewProps> = ({
  profile,
  savedOpportunityIds,
  onToggleSaveOpportunity,
}) => {
  const [category, setCategory] = useState<"All" | OpportunityCategory>("All");
  const [scope, setScope] = useState<"recommended" | "all" | "saved">("recommended");
  const [searchQuery, setSearchQuery] = useState("");

  const trackKey = detectStudentTrack(profile);
  const trackTag = trackKey.startsWith("class10")
    ? "class10"
    : trackKey === "finance"
    ? "finance"
    : "tech";

  const filtered = OPPORTUNITIES_CATALOG.filter((item) => {
    if (category !== "All" && item.category !== category) return false;
    if (scope === "recommended") {
      if (!item.tracks.includes(trackTag) && !item.tracks.includes("general")) return false;
    } else if (scope === "saved") {
      if (!savedOpportunityIds.includes(item.id)) return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const haystack = `${item.title} ${item.organization} ${item.description} ${item.eligibility}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-blue-700">Opportunities & Events</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Internships, Jobs, Hackathons & Scholarships
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Direct portals to live applications alongside clearly marked sample role templates so
            you know what to target for your profile.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 shrink-0 self-start">
          {(
            [
              { key: "recommended", label: "For Your Track" },
              { key: "all", label: "All Listings" },
              { key: "saved", label: `Saved (${savedOpportunityIds.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setScope(tab.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                scope === tab.key
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                category === cat
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roles, portals, eligibility..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Listings */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-900">No matching opportunities found.</p>
          <p className="mt-1 text-xs text-slate-500">
            Try switching to "All Listings" or clearing your search filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setScope("all");
              setSearchQuery("");
            }}
            className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isSaved = savedOpportunityIds.includes(item.id);
            const isSample = item.listingType === "Sample Listing (Demo)";
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-medium ${
                          isSample ? "text-amber-700" : "text-emerald-700"
                        }`}
                      >
                        {item.listingType}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSaveOpportunity(item.id)}
                      aria-label={isSaved ? "Remove bookmark" : "Save opportunity"}
                      className={`rounded-md p-1.5 transition-colors ${
                        isSaved
                          ? "text-blue-700 bg-blue-50"
                          : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <h2 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="space-y-1 text-xs text-slate-500">
                    <p>
                      <span className="font-semibold text-slate-700">Eligibility:</span>{" "}
                      {item.eligibility}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-700">Location & Timing:</span>{" "}
                      {item.location} · {item.deadlineOrTiming}
                    </p>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                  >
                    <span>{item.urlLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
