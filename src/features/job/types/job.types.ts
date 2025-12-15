export type JobSidebarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filters: JobFilters;
  onToggleFilter: (key: keyof JobFilters, value: string) => void;
};

export type JobCardProps = {
  id: string;
  title: string;
  company: string;
  type: "Full-time" | "Part-time" | "Contract" | "Freelance";
  description: string;
  location: string;
  salaryMin: number;
  salaryMax: number;
};

export type JobFilters = {
  types: string[];
  locations: string[];
  salaries: string[];
};
