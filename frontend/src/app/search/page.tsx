"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ResultsGrid from "@/components/ResultsGrid";
import Footer from "@/components/Footer";
import { Part } from "@/types/part";
import { SearchFields } from "@/components/SearchBar";

const EMPTY_FIELDS: SearchFields = { year: "", make: "", model: "", part: "", address: "" };

export default function SearchPage() {
  const [fields, setFields] = useState<SearchFields>(EMPTY_FIELDS);
  const [submittedLabel, setSubmittedLabel] = useState("");
  const [results, setResults] = useState<Part[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failedSources, setFailedSources] = useState<string[]>([]);

  async function handleSearch() {
    const { year, make, model, part, address } = fields;
    if (!year && !make && !model && !part) return;

    setLoading(true);
    setHasSearched(false);
    setFailedSources([]);

    try {
      const params = new URLSearchParams({ year, make, model, part, address });
      const res = await fetch(`http://localhost:8000/search?${params}`);
      const data = await res.json();

      setResults(data.results ?? []);
      setFailedSources(Object.keys(data.errors ?? {}));
    } catch {
      setResults([]);
      setFailedSources(["ebay"]);
    } finally {
      const label = [year, make, model, part].filter(Boolean).join(" ");
      setSubmittedLabel(label);
      setHasSearched(true);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero fields={fields} setFields={setFields} onSearch={handleSearch} />
      <main className="flex-1">
        {loading && (
          <div className="flex justify-center items-center py-16 gap-3">
            <svg className="animate-spin w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <span className="text-gray-400 text-sm">Searching suppliers…</span>
          </div>
        )}

        {!loading && hasSearched && (
          <>
            {failedSources.length > 0 && (
              <p className="text-center text-yellow-500/80 text-xs px-6 pt-4">
                Could not reach: {failedSources.join(", ")} — results may be partial.
              </p>
            )}
            <ResultsGrid results={results} query={submittedLabel} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
