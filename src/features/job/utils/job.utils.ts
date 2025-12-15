export const salaryRangeMap: Record<string, [number, number]> = {
  "Under $100k": [0, 100_000],
  "$100k - $150k": [100_000, 150_000],
  "$150k - $200k": [150_000, 200_000],
  "$200k+": [200_000, Infinity],
};
