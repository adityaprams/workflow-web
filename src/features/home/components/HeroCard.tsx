"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HeroCardProps } from "../types/hero.types";

export const HeroCard = ({
  title,
  description,
  icon: Icon,
  link,
  cta,
}: HeroCardProps) => {
  return (
    <Link href={link}>
      <motion.div
        initial="rest"
        whileHover="hover"
        animate="rest"
        className={cn(
          "flex flex-col justify-center items-center gap-4",
          "p-6 border rounded-xl shadow-sm hover:shadow-md",
          "hover:border-purple hover:bg-purple/5"
        )}
      >
        <div className="p-4 rounded-full bg-purple/10">
          <Icon className="w-6 h-6 text-purple" />
        </div>

        <h2 className="text-2xl font-bold">{title}</h2>

        <p className="text-muted-foreground max-w-xs">{description}</p>

        <motion.p
          variants={{
            rest: { x: 0 },
            hover: { x: 8 },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="flex items-center gap-2 font-semibold text-purple"
        >
          {cta}
          <ArrowRight size={20} />
        </motion.p>
      </motion.div>
    </Link>
  );
};
