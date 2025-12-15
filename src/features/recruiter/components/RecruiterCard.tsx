import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Building2, MapPin } from "lucide-react";
import { RecruiterCardProps } from "../types/recruiter.types";

export const RecruiterCard = ({
  name,
  company,
  experience,
  description,
  region,
}: RecruiterCardProps) => {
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
          <h3 className="text-xl font-bold group-hover:text-purple">{name}</h3>
          <p className="text-sm">{company}</p>
        </div>

        <Badge variant="slate">{experience} years</Badge>
      </div>

      <p className="text-sm py-4">{description}</p>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {region}
        </div>

        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4" />
          {company}
        </div>
      </div>
    </div>
  );
};
