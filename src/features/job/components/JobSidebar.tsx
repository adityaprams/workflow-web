import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import {
  jobTypeFilterData,
  locationsFilterData,
  salariesFilterData,
} from "@/features/job/data/job-filter.data";
import { ChevronLeft, SearchIcon } from "lucide-react";
import Link from "next/link";
import { JobSidebarProps } from "../types/job.types";

export const JobSidebar = ({
  search,
  onSearchChange,
  filters,
  onToggleFilter,
}: JobSidebarProps) => {
  return (
    <aside className="w-72 h-screen px-4">
      <div className="h-16 flex items-center mb-6 gap-4">
        <Link href="/">
          <Button variant="ghost">
            <ChevronLeft className="w-6 h-6" />
            Back
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Find Jobs</h1>
      </div>

      <div className="flex flex-col justify-center items-center gap-6">
        <InputGroup className="bg-white">
          <InputGroupInput
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>

        <div className="w-full p-4 border rounded-lg bg-white">
          <h3 className="text-sm font-semibold mb-3">JOB TYPE</h3>

          <div className="space-y-2">
            {jobTypeFilterData.map((job) => (
              <div
                key={job}
                className="flex items-center gap-2 hover:text-purple"
              >
                <Checkbox
                  id={job}
                  checked={filters.types.includes(job)}
                  onCheckedChange={() => onToggleFilter("types", job)}
                />
                <Label htmlFor={job}>{job}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full p-4 border rounded-lg bg-white">
          <h3 className="text-sm font-semibold mb-3">LOCATION</h3>

          <div className="space-y-2 max-h-36 overflow-y-auto pr-2">
            {locationsFilterData.map((location) => (
              <div
                key={location}
                className="flex items-center gap-2 hover:text-purple"
              >
                <Checkbox
                  id={location}
                  checked={filters.locations.includes(location)}
                  onCheckedChange={() => onToggleFilter("locations", location)}
                />
                <Label htmlFor={location}>{location}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full p-4 border rounded-lg bg-white">
          <h3 className="text-sm font-semibold mb-3">SALARY RANGE</h3>

          <div className="space-y-2">
            {salariesFilterData.map((salary) => (
              <div
                key={salary}
                className="flex items-center gap-2 hover:text-purple"
              >
                <Checkbox
                  id={salary}
                  checked={filters.salaries.includes(salary)}
                  onCheckedChange={() => onToggleFilter("salaries", salary)}
                />
                <Label htmlFor={salary}>{salary}</Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
