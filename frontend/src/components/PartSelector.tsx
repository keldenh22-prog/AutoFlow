"use client";

// Groups and items rendered as <optgroup> / <option> in a native <select>.
// Native select gives keyboard nav and ARIA for free.
const PART_GROUPS: { label: string; parts: string[] }[] = [
  {
    label: "Engine & Ignition",
    parts: ["Spark plugs", "Ignition coils", "Engine air filter", "PCV valve"],
  },
  {
    label: "Fuel & Induction",
    parts: ["Fuel pump / fuel filter", "Throttle body"],
  },
  {
    label: "Cooling & Thermal",
    parts: ["Thermostat", "Radiator hoses", "Coolant temperature sensor"],
  },
  {
    label: "Electrical & Charging",
    parts: ["Battery", "Alternator", "Starter motor"],
  },
  {
    label: "Brakes & Wheels",
    parts: ["Brake pads", "Brake rotors", "Wheel bearings", "Tires"],
  },
  {
    label: "Suspension & Steering",
    parts: [
      "Ball joints",
      "Control arm bushings / control arms",
      "Tie rod ends / steering linkage",
      "Sway bar links / end links",
    ],
  },
  {
    label: "Exhaust & Emissions",
    parts: ["Oxygen sensors", "Catalytic converter"],
  },
  {
    label: "Miscellaneous / Consumables",
    parts: [
      "Oil filter & engine oil",
      "Cabin air filter",
      "Headlight / taillight bulbs and assemblies",
      "Door handles and trim",
    ],
  },
];

interface PartSelectorProps {
  make: string;
  model: string;
  year: number | string;
  onPartSelect: (part: { part_name: string }) => void;
}

export default function PartSelector({
  make,
  model,
  year,
  onPartSelect,
}: PartSelectorProps) {
  // Only render for this specific vehicle; otherwise show a placeholder
  const isCompatible =
    make === "Ford" && model === "F-150" && String(year) === "2020";

  if (!isCompatible) {
    return (
      <p className="text-gray-500 text-sm italic">
        Select a compatible vehicle to choose parts.
      </p>
    );
  }

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;
    if (!value) return;
    onPartSelect({ part_name: value });
    // Reset to blank so the same part can be re-selected
    e.target.value = "";
  }

  return (
    <select
      defaultValue=""
      onChange={handleChange}
      aria-label="Select a part for your Ford F-150 2020"
      className="bg-white text-gray-900 text-sm border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-accent w-full max-w-sm"
    >
      <option value="" disabled>
        Select a part…
      </option>

      {PART_GROUPS.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.parts.map((part) => (
            <option key={part} value={part}>
              {part}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

/*
 * Usage example:
 *
 * import PartSelector from "@/components/PartSelector";
 *
 * <PartSelector
 *   make="Ford"
 *   model="F-150"
 *   year={2020}
 *   onPartSelect={(part) => console.log("Selected:", part.part_name)}
 * />
 *
 * When the user picks "Brake pads", onPartSelect is called with:
 *   { part_name: "Brake pads" }
 */
