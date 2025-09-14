"use client";
import { useMemo, useState } from "react";

export type FilterState = { q: string; tag: string };

export function useFilters() {
  const [state, setState] = useState<FilterState>({ q: "", tag: "all" });
  return { state, setState };
}

export function Filters({
  allTags,
  state,
  setState,
}: {
  allTags: string[];
  state: FilterState;
  setState: (s: FilterState) => void;
}) {
  const tagOptions = useMemo(() => ["all", ...allTags], [allTags]);
  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <input
        className="border rounded-md px-3 py-2"
        placeholder="Search projects…"
        value={state.q}
        onChange={(e) => setState({ ...state, q: e.target.value })}
      />
      <select
        className="border rounded-md px-3 py-2 w-40"
        value={state.tag}
        onChange={(e) => setState({ ...state, tag: e.target.value })}
      >
        {tagOptions.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );
}
