export const getSeniority = (years: number) => {
  if (years < 3) return "Junior";
  if (years < 6) return "Mid-level";
  if (years < 9) return "Senior";
  return "Executive";
};

export const getRegionGroup = (region: string) => {
  if (region === "Remote") return "Remote";
  if (region.includes("CA") || region.includes("WA")) return "West Coast";
  if (region.includes("NY")) return "East Coast";
  return "Central";
};

export const mapNicheCategory = (niche: string) => {
  if (["React", "Frontend"].includes(niche)) return "Frontend & Web";
  if (["Backend"].includes(niche)) return "Backend & Databases";
  if (["Startups", "SaaS"].includes(niche)) return "Tech & Startups";
  if (["Leadership"].includes(niche)) return "Leadership & Management";
  return "Other";
};
