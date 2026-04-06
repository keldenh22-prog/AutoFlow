import SearchBar, { SearchFields } from "./SearchBar";

interface HeroProps {
  fields: SearchFields;
  setFields: (f: SearchFields) => void;
  onSearch: () => void;
}

export default function Hero({ fields, setFields, onSearch }: HeroProps) {
  return (
    <section
      className="pt-24 pb-16 px-6 flex flex-col items-center text-center gap-10"
      style={{
        background: "radial-gradient(ellipse at 50% -10%, #1a2a4a 0%, #000000 60%)",
      }}
    >
      {/* Apple-style headline */}
      <div className="flex flex-col gap-4 max-w-3xl">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-tight tracking-tight">
          The right part.
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #a8c8f8 0%, #5b9de3 50%, #3d6db8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            The best deal.
          </span>
        </h1>
        <p className="text-gray-400 text-lg sm:text-xl font-light leading-relaxed">
          Compare prices and delivery times across top suppliers — all in one search.
        </p>
      </div>

      {/* Search bar */}
      <SearchBar fields={fields} setFields={setFields} onSearch={onSearch} />

      {/* Delivery location */}
      <div className="w-full max-w-4xl">
        <div className="flex flex-col bg-white/[0.06] backdrop-blur-sm border border-white/[0.1] rounded-2xl px-5 py-4 shadow-xl">
          <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-2 text-center">
            Delivery Location
          </label>
          <input
            type="text"
            value={fields.address}
            onChange={(e) => setFields({ ...fields, address: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            placeholder="Enter your address (e.g., Calgary, AB)"
            className="bg-transparent text-white text-sm outline-none placeholder:text-gray-600 text-center w-full"
          />
        </div>
      </div>
    </section>
  );
}
