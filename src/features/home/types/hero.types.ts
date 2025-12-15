import { ComponentType } from "react";

export type HeroCardProps = {
  link: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  cta: string;
};

export type HeroStatsProps = {
  title: string;
  description: string;
};
