"use client";

import { FilterLayout } from "@/components/layout/FilterLayout";
import { EmptyResultCard } from "@/components/shared/EmptyResultCard";
import { Users } from "lucide-react";
import { useState } from "react";
import { RecruiterCard } from "../components/RecruiterCard";
import { RecruiterSidebar } from "../components/RecruiterSidebar";
import { recruitersCardData } from "../data/recruiter.data";
import { RecruiterFilters } from "../types/recruiter.types";
import {
  getRegionGroup,
  getSeniority,
  mapNicheCategory,
} from "../utils/recruiter.utils";

const RecruiterPage = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<RecruiterFilters>({
    regions: [],
    seniorities: [],
    niches: [],
  });

  const toggleFilter = (key: keyof RecruiterFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }));
  };

  const filteredRecruiters = recruitersCardData.filter((recruiter) => {
    const query = search.toLowerCase();

    const matchesSearch =
      recruiter.name.toLowerCase().includes(query) ||
      recruiter.company.toLowerCase().includes(query);

    const matchesRegion =
      filters.regions.length === 0 ||
      filters.regions.includes(getRegionGroup(recruiter.region));

    const matchesSeniority =
      filters.seniorities.length === 0 ||
      filters.seniorities.includes(getSeniority(recruiter.experience));

    const matchesNiche =
      filters.niches.length === 0 ||
      recruiter.niches.some((niche) =>
        filters.niches.includes(mapNicheCategory(niche))
      );

    return matchesSearch && matchesRegion && matchesSeniority && matchesNiche;
  });

  return (
    <FilterLayout
      sidebar={
        <RecruiterSidebar
          search={search}
          onSearchChange={setSearch}
          filters={filters}
          onToggleFilter={toggleFilter}
        />
      }
    >
      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-4">
          Found {filteredRecruiters.length} recruiters
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredRecruiters.map((recruiter) => (
            <RecruiterCard key={recruiter.id} {...recruiter} />
          ))}
        </div>

        {filteredRecruiters.length === 0 ? (
          <EmptyResultCard icon={Users} title="No recruiters found" />
        ) : null}
      </div>
    </FilterLayout>
  );
};

export default RecruiterPage;
