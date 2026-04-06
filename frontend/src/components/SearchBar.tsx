"use client";

import { modelsByMake, partGroups } from "@/lib/vehicleData";

export interface SearchFields {
  year: string;
  make: string;
  model: string;
  part: string;
  address: string;
}

interface SearchBarProps {
  fields: SearchFields;
  setFields: (f: SearchFields) => void;
  onSearch: () => void;
}

const YEARS = Array.from({ length: 2026 - 1990 + 1 }, (_, i) =>
  String(2026 - i)
);

const MAKES = [
  "Toyota", "Ford", "Chevrolet", "Honda", "Hyundai",
  "Nissan", "Kia", "GMC", "Subaru", "Jeep",
];

const fieldClass = "flex flex-col bg-white/[0.07] backdrop-blur-sm border-r border-white/[0.08] px-5 py-3.5 last:border-r-0";
const labelClass = "text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5";
const selectClass = "bg-transparent text-white text-sm outline-none cursor-pointer [&>option]:bg-[#1c1c1e] [&>option]:text-white";

export default function SearchBar({ fields, setFields, onSearch }: SearchBarProps) {
  const modelOptions = modelsByMake[fields.make] ?? [];

  function set(key: keyof SearchFields, value: string) {
    setFields({ ...fields, [key]: value });
  }

  function setMake(value: string) {
    setFields({ ...fields, make: value, model: "" });
  }

  return (
    <div className="w-full max-w-4xl">
      {/* Desktop */}
      <div className="hidden sm:flex rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/[0.1]">
        {/* Year */}
        <div className={`${fieldClass} w-32 shrink-0`}>
          <label className={labelClass}>Year</label>
          <select value={fields.year} onChange={(e) => set("year", e.target.value)} className={selectClass}>
            <option value="">Any</option>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        {/* Make */}
        <div className={`${fieldClass} flex-1`}>
          <label className={labelClass}>Make</label>
          <select value={fields.make} onChange={(e) => setMake(e.target.value)} className={selectClass}>
            <option value="">Any</option>
            {MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        {/* Model */}
        <div className={`${fieldClass} flex-1`}>
          <label className={labelClass}>Model</label>
          <select value={fields.model} onChange={(e) => set("model", e.target.value)} className={selectClass}>
            <option value="">Any</option>
            {modelOptions.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        {/* Part */}
        <div className={`${fieldClass} flex-1`}>
          <label className={labelClass}>Part</label>
          <select value={fields.part} onChange={(e) => set("part", e.target.value)} aria-label="Select a part" className={selectClass}>
            <option value="">Any</option>
            {partGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.parts.map((part) => <option key={part} value={part}>{part}</option>)}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Search button */}
        <button
          onClick={onSearch}
          className="bg-accent hover:bg-accent-hover transition-all duration-200 px-8 text-white font-semibold text-sm whitespace-nowrap tracking-wide"
        >
          Search
        </button>
      </div>

      {/* Mobile: 2x2 grid */}
      <div className="flex sm:hidden flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Year", content: <select value={fields.year} onChange={(e) => set("year", e.target.value)} className={selectClass}><option value="">Any</option>{YEARS.map((y) => <option key={y} value={y}>{y}</option>)}</select> },
            { label: "Make", content: <select value={fields.make} onChange={(e) => setMake(e.target.value)} className={selectClass}><option value="">Any</option>{MAKES.map((m) => <option key={m} value={m}>{m}</option>)}</select> },
            { label: "Model", content: <select value={fields.model} onChange={(e) => set("model", e.target.value)} className={selectClass}><option value="">Any</option>{modelOptions.map((m) => <option key={m} value={m}>{m}</option>)}</select> },
            { label: "Part", content: <select value={fields.part} onChange={(e) => set("part", e.target.value)} className={selectClass}><option value="">Any</option>{partGroups.map((g) => <optgroup key={g.label} label={g.label}>{g.parts.map((p) => <option key={p} value={p}>{p}</option>)}</optgroup>)}</select> },
          ].map(({ label, content }) => (
            <div key={label} className="flex flex-col bg-white/[0.07] border border-white/[0.1] rounded-xl px-4 py-3">
              <label className={labelClass}>{label}</label>
              {content}
            </div>
          ))}
        </div>
        <button
          onClick={onSearch}
          className="bg-accent hover:bg-accent-hover transition-all duration-200 rounded-2xl py-4 text-white font-semibold text-sm w-full tracking-wide"
        >
          Search
        </button>
      </div>
    </div>
  );
}
