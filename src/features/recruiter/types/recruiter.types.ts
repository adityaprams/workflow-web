export type RecruiterSidebarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filters: RecruiterFilters;
  onToggleFilter: (key: keyof RecruiterFilters, value: string) => void;
};

export type RecruiterCardProps = {
  id: string;
  name: string;
  company: string;
  experience: number;
  description: string;
  region: string;
  niches: string[];
};

export type RecruiterFilters = {
  regions: string[];
  seniorities: string[];
  niches: string[];
};
