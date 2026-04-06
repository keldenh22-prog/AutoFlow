import { Part } from "@/types/part";

interface PartCardProps {
  part: Part;
  isBestPrice?: boolean;
  isFastest?: boolean;
}

export default function PartCard({ part, isBestPrice, isFastest }: PartCardProps) {
  const highlighted = isBestPrice || isFastest;

  return (
    <div className={`relative flex flex-col gap-4 rounded-2xl p-5 transition-all duration-300 hover:scale-[1.015] hover:shadow-2xl ${
      highlighted
        ? "bg-white/[0.09] border border-accent/30 shadow-lg shadow-accent/10"
        : "bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15]"
    }`}>

      {/* Badges */}
      {highlighted && (
        <div className="absolute top-3.5 right-3.5 flex flex-col items-end gap-1">
          {isBestPrice && (
            <span className="flex items-center gap-1 bg-green-500/20 text-green-400 border border-green-500/25 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-sm">
              <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                <path d="M5 0l1.2 3.8H10L6.9 6.1 8.1 10 5 7.6 1.9 10l1.2-3.9L0 3.8h3.8z"/>
              </svg>
              Best Price
            </span>
          )}
          {isFastest && (
            <span className="flex items-center gap-1 bg-yellow-400/15 text-yellow-300 border border-yellow-400/25 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-sm">
              <svg width="8" height="11" viewBox="0 0 10 14" fill="currentColor" aria-hidden="true">
                <path d="M6 0L0 8h4.5L4 14l6-8H5.5z"/>
              </svg>
              Fastest
            </span>
          )}
        </div>
      )}

      {/* Title + vehicle */}
      <div className="flex flex-col gap-1">
        <p className="text-white font-semibold text-[15px] leading-snug pr-20">{part.title}</p>
        <p className="text-gray-500 text-sm">{part.vehicle}</p>
      </div>

      {/* Price + shipping */}
      <div className="flex flex-col gap-2">
        <p className="text-white text-3xl font-semibold tracking-tight">
          ${part.price.toFixed(2)}
          <span className="text-sm font-normal text-gray-500 ml-1.5">{part.currency}</span>
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-400">
          <svg width="14" height="14" viewBox="0 0 15 15" fill="none" aria-hidden="true">
            <circle cx="7.5" cy="7.5" r="6.5" stroke="#5b9de3" strokeWidth="1.2" />
            <path d="M7.5 4v3.5l2 2" stroke="#5b9de3" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Arrives in ~{part.shipping_days} day{part.shipping_days !== 1 ? "s" : ""}
        </div>

        <p className="text-gray-600 text-xs">Sold by {part.seller}</p>
      </div>

      {/* CTA */}
      <a
        href={part.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto bg-accent/10 hover:bg-accent hover:text-white border border-accent/30 text-accent transition-all duration-200 rounded-xl py-2.5 text-center text-sm font-semibold tracking-wide"
      >
        View Deal
      </a>
    </div>
  );
}
