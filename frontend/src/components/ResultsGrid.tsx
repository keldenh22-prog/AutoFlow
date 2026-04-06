import { Part } from "@/types/part";
import PartCard from "./PartCard";

interface ResultsGridProps {
  results: Part[];
  query: string;
}

export default function ResultsGrid({ results, query }: ResultsGridProps) {
  if (results.length === 0) {
    return (
      <section className="px-6 py-12 flex flex-col items-center gap-3 text-center">
        <p className="text-gray-400 text-lg">No results found for &ldquo;{query}&rdquo;.</p>
        <p className="text-gray-600 text-sm">Try a different part name or vehicle.</p>
      </section>
    );
  }

  // Find cheapest and fastest indices
  // TODO: once real delivery-time data is available via geolocation/API,
  // split these onto separate cards instead of combining on the cheapest.
  const cheapestIdx = results.reduce(
    (best, r, i) => (r.price < results[best].price ? i : best),
    0
  );
  const fastestIdx = results.reduce(
    (best, r, i) => (r.shipping_days < results[best].shipping_days ? i : best),
    0
  );

  return (
    <section className="px-6 py-8 max-w-6xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-5">
        <p className="text-gray-400 text-sm">
          {results.length} result{results.length !== 1 ? "s" : ""} for{" "}
          <span className="text-white font-medium">&ldquo;{query}&rdquo;</span>
        </p>
        <p className="text-gray-500 text-xs italic">
          Showing best options based on price and delivery speed.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((part, i) => (
          <PartCard
            key={i}
            part={part}
            isBestPrice={i === cheapestIdx}
            isFastest={i === fastestIdx}
          />
        ))}
      </div>
    </section>
  );
}
