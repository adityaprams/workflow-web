"use client";

import { FilterLayout } from "@/components/layout/FilterLayout";
import { EmptyResultCard } from "@/components/shared/EmptyResultCard";
import { Briefcase } from "lucide-react";
import { useState } from "react";
import { JobCard } from "../components/JobCard";
import { JobSidebar } from "../components/JobSidebar";
import { jobsCardData } from "../data/job.data";
import { JobFilters } from "../types/job.types";
import { salaryRangeMap } from "../utils/job.utils";

const JobPage = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<JobFilters>({
    types: [],
    locations: [],
    salaries: [],
  });

  const toggleFilter = (key: keyof JobFilters, value: string) => {
    setFilters((prev) => {
      const exists = prev[key].includes(value);

      return {
        ...prev,
        [key]: exists
          ? prev[key].filter((v) => v !== value)
          : [...prev[key], value],
      };
    });
  };

  const filteredJobs = jobsCardData.filter((job) => {
    const query = search.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.location.toLowerCase().includes(query);

    const matchesType =
      filters.types.length === 0 || filters.types.includes(job.type);

    const matchesLocation =
      filters.locations.length === 0 ||
      filters.locations.includes(job.location);

    const matchesSalary =
      filters.salaries.length === 0 ||
      filters.salaries.some((label) => {
        const [min, max] = salaryRangeMap[label];
        return job.salaryMin <= max && job.salaryMax >= min;
      });

    return matchesSearch && matchesType && matchesLocation && matchesSalary;
  });

  return (
    <FilterLayout
      sidebar={
        <JobSidebar
          search={search}
          onSearchChange={setSearch}
          filters={filters}
          onToggleFilter={toggleFilter}
        />
      }
    >
      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-4">
          Found {filteredJobs.length} jobs
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>

        {filteredJobs.length === 0 ? (
          <EmptyResultCard icon={Briefcase} title="No jobs found" />
        ) : null}
      </div>
    </FilterLayout>
  );
};

export default JobPage;
