// The press kit, application chrome and exported assets use these same brand colors.
export const brand = {
  graphite: "#191B19",
  porcelain: "#F9F8F4",
  alloy: "#E8E9E2",
  copper: "#D98A65",
  oxide: "#914522",
} as const;

export const brandColors = Object.entries(brand).map(([key, value]) => ({
  name: key.charAt(0).toUpperCase() + key.slice(1),
  value,
}));
