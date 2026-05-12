// =========================
// SEARCH WITH FILTER COMPONENT
// Combines name/breed search + age filter
// in a single unified search bar UI.
//
// Props:
//   nameValue   {string}   - controlled value for name/breed search
//   onNameChange {fn}      - setter for name value
//   ageValue    {string}   - controlled value for age filter
//   onAgeChange  {fn}      - setter for age value
// =========================

import { useState } from "react";

export default function SearchWithFilter({
  nameValue,
  onNameChange,
  ageValue,
  onAgeChange,
}) {
  const [showAgeFilter, setShowAgeFilter] = useState(false);

  const hasActiveFilter = ageValue !== "";

  return (
    <div className="flex flex-col gap-2 w-full max-w-2xl">

      {/* MAIN SEARCH ROW */}
      <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-2xl shadow-sm px-4 py-1 focus-within:ring-2 focus-within:ring-blue-500 transition">

        {/* SEARCH ICON */}
        <span className="text-gray-400 text-lg select-none">🔍</span>

        {/* NAME / BREED INPUT */}
        <input
          type="text"
          value={nameValue}
          placeholder="Search by name or breed..."
          onChange={(e) => onNameChange(e.target.value)}
          className="flex-1 py-2 bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm"
        />

        {/* DIVIDER */}
        <div className="w-px h-6 bg-gray-200" />

        {/* FILTER TOGGLE BUTTON */}
        <button
          type="button"
          onClick={() => setShowAgeFilter((prev) => !prev)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition ${
            hasActiveFilter
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <span>🎂</span>
          <span>Age{hasActiveFilter ? `: ${ageValue}` : ""}</span>
          <span className="text-xs">{showAgeFilter ? "▲" : "▼"}</span>
        </button>

      </div>

      {/* AGE FILTER DROPDOWN */}
      {showAgeFilter && (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md px-4 py-3 flex items-center gap-3 animate-fade-in">

          <label className="text-sm text-gray-500 whitespace-nowrap">
            Filter by age:
          </label>

          <input
            type="number"
            min="0"
            value={ageValue}
            placeholder="e.g. 3"
            onChange={(e) => onAgeChange(e.target.value)}
            className="w-28 border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          {/* CLEAR BUTTON */}
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => onAgeChange("")}
              className="text-xs text-red-500 hover:text-red-700 transition underline"
            >
              Clear
            </button>
          )}

        </div>
      )}

    </div>
  );
}