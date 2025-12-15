import { Briefcase, Users } from "lucide-react";
import { HeroCardProps, HeroStatsProps } from "../types/hero.types";

export const heroCardData: HeroCardProps[] = [
  {
    title: "Find Jobs",
    description:
      "Browse thousands of opportunities and find your next great role",
    icon: Briefcase,
    link: "/jobs",
    cta: "Browse Jobs",
  },
  {
    title: "Find Recruiters",
    description:
      "Connect with talented recruiters ready to help with your hiring needs",
    icon: Users,
    link: "/recruiters",
    cta: "Browse Recruiters",
  },
];

export const heroStatsData: HeroStatsProps[] = [
  {
    title: "500+",
    description: "Active Jobs",
  },
  {
    title: "200+",
    description: "Recruiters",
  },
  {
    title: "1000+",
    description: "Users",
  },
];
