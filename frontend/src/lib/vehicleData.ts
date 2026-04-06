export const partGroups: { label: string; parts: string[] }[] = [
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

export const modelsByMake: Record<string, string[]> = {
  Toyota: [],
  Ford: [
    "F-150",
    "F-150 Lightning",
    "Super Duty",
    "Ranger",
    "Ranger Raptor",
    "Maverick",
    "Escape",
    "Explorer",
    "Expedition",
    "Bronco",
    "Bronco Sport",
    "Edge",
    "Mustang",
    "Mustang Mach-E",
    "Transit",
    "E-Transit",
  ],
  Chevrolet: [],
  Honda: [],
  Hyundai: [],
  Nissan: [],
  Kia: [],
  GMC: [],
  Subaru: [],
  Jeep: [],
};
