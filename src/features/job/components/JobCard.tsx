import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { DollarSign, MapPin } from "lucide-react";
import { JobCardProps } from "../types/job.types";

export const JobCard = ({
  title,
  company,
  type,
  description,
  location,
  salaryMin,
  salaryMax,
}: JobCardProps) => {
  const formatSalary = (min: number, max: number) => {
    return `$${min / 1000}k - $${max / 1000}k`;
  };

  return (
    <div
      className={cn(
        "w-full p-6 bg-white cursor-pointer group",
        "border rounded-lg shadow-sm hover:shadow-md",
        "hover:border-purple/50"
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold group-hover:text-purple">{title}</h3>
          <p className="text-sm">{company}</p>
        </div>

        <Badge variant="slate">{type}</Badge>
      </div>

      <p className="text-sm py-4">{description}</p>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {location}
        </div>

        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4" />
          {formatSalary(salaryMin, salaryMax)}
        </div>
      </div>
    </div>
  );
};
