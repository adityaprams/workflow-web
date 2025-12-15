import { ComponentType } from "react";

type EmptyResultCardProps = {
  icon: ComponentType<{ className?: string }>;
  title: string;
};

export const EmptyResultCard = ({
  icon: Icon,
  title,
}: EmptyResultCardProps) => {
  return (
    <div className="w-full p-6 border rounded-lg shadow-sm bg-white">
      <div className="flex flex-col justify-center items-center gap-6">
        <Icon className="w-10 h-10 text-muted-foreground" />
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground">
          Try adjusting your search or filters
        </p>
      </div>
    </div>
  );
};
