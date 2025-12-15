import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { ChevronLeft, SearchIcon } from "lucide-react";
import Link from "next/link";
import {
  nichesFilterData,
  regionsFilterData,
  senioritiesFilterData,
} from "../data/recruiter-filter.data";
import { RecruiterSidebarProps } from "../types/recruiter.types";

export const RecruiterSidebar = ({
  search,
  onSearchChange,
  filters,
  onToggleFilter,
}: RecruiterSidebarProps) => {
  return (
    <aside className="w-72 h-screen px-4">
      <div className="h-16 flex items-center mb-6 gap-4">
        <Link href="/">
          <Button variant="ghost">
            <ChevronLeft className="w-6 h-6" />
            Back
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Find Recruiters</h1>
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
          <h3 className="text-sm font-semibold mb-3">REGION</h3>

          <div className="space-y-2">
            {regionsFilterData.map((region) => (
              <div
                key={region}
                className="flex items-center gap-2 hover:text-purple"
              >
                <Checkbox
                  id={region}
                  checked={filters.regions.includes(region)}
                  onCheckedChange={() => onToggleFilter("regions", region)}
                />
                <Label htmlFor={region}>{region}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full p-4 border rounded-lg bg-white">
          <h3 className="text-sm font-semibold mb-3">NICHE</h3>

          <div className="space-y-2 max-h-36 overflow-y-auto pr-2">
            {nichesFilterData.map((niche) => (
              <div
                key={niche}
                className="flex items-center gap-2 hover:text-purple"
              >
                <Checkbox
                  id={niche}
                  checked={filters.niches.includes(niche)}
                  onCheckedChange={() => onToggleFilter("niches", niche)}
                />
                <Label htmlFor={niche}>{niche}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full p-4 border rounded-lg bg-white">
          <h3 className="text-sm font-semibold mb-3">SENIORITY</h3>

          <div className="space-y-2">
            {senioritiesFilterData.map((seniority) => (
              <div
                key={seniority}
                className="flex items-center gap-2 hover:text-purple"
              >
                <Checkbox
                  id={seniority}
                  checked={filters.seniorities.includes(seniority)}
                  onCheckedChange={() =>
                    onToggleFilter("seniorities", seniority)
                  }
                />
                <Label htmlFor={seniority}>{seniority}</Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
