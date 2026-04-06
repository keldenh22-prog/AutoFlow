import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-black/80 backdrop-blur-xl h-14 flex items-center px-6 sticky top-0 z-50 border-b border-white/[0.08] justify-between">
      <Link href="/" className="flex items-center gap-3">

        {/* Car silhouette mark — matching the new logo */}
        <svg
          width="48"
          height="30"
          viewBox="0 0 96 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Car body outline */}
          <path
            d="M4 38 Q6 38 8 36 L16 24 Q20 17 30 15 L58 14 Q68 14 74 21 L86 36 Q88 38 88 38 L88 45 Q88 47 86 47 L76 47"
            stroke="#d1d1d6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"
          />
          <path
            d="M4 38 L4 45 Q4 47 6 47 L18 47"
            stroke="#d1d1d6" strokeWidth="2.2" strokeLinecap="round" fill="none"
          />
          {/* Hood open */}
          <path
            d="M8 35 Q12 22 7 11"
            stroke="#d1d1d6" strokeWidth="2" strokeLinecap="round" fill="none"
          />
          {/* Roofline / cabin */}
          <path
            d="M24 24 Q28 13 38 11 L56 11 Q64 11 70 19 L78 30"
            stroke="#d1d1d6" strokeWidth="2" strokeLinecap="round" fill="none"
          />
          {/* Windows */}
          <path
            d="M29 24 L33 15 L48 14 L48 24 Z"
            stroke="#d1d1d6" strokeWidth="1.2" fill="#d1d1d6" fillOpacity="0.18"
          />
          <path
            d="M50 24 L50 14 L58 15 Q65 17 70 24 Z"
            stroke="#d1d1d6" strokeWidth="1.2" fill="#d1d1d6" fillOpacity="0.18"
          />
          {/* Wheels */}
          <circle cx="26" cy="47" r="9" stroke="#d1d1d6" strokeWidth="2" fill="#000" />
          <circle cx="26" cy="47" r="4" fill="#d1d1d6" fillOpacity="0.35" />
          <circle cx="72" cy="47" r="9" stroke="#d1d1d6" strokeWidth="2" fill="#000" />
          <circle cx="72" cy="47" r="4" fill="#d1d1d6" fillOpacity="0.35" />
          {/* Ground line under car */}
          <path d="M35 47 L63 47" stroke="#d1d1d6" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Wordmark — bold italic to match logo */}
        <span className="text-xl font-bold italic tracking-tight text-white">
          AutoFlow
        </span>

      </Link>
      <Link
        href="/search"
        className="bg-accent hover:bg-accent-hover transition-colors text-white text-sm font-semibold px-5 py-2 rounded-full"
      >
        Search Parts
      </Link>
    </header>
  );
}
