import { HeroStatsProps } from "../types/hero.types";

export const HeroStats = ({ title, description }: HeroStatsProps) => {
  return (
    <div>
      <h3 className="text-3xl font-bold text-purple">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};
