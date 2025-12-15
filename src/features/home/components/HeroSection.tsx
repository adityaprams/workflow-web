"use client";

import { motion } from "framer-motion";
import { HeroCard } from "../components/HeroCard";
import { heroCardData, heroStatsData } from "../data/hero.data";
import { HeroStats } from "./HeroStats";

export const HeroSection = () => {
  return (
    <section>
      <div className="flex flex-col justify-center items-center text-center gap-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-7xl font-bold mb-6">
            Find Your Perfect <span className="text-purple">Match</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Connect with top talent or discover amazing opportunities. Whether
            you&apos;re hiring or job hunting, find what you&apos;re looking
            for.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 sm:mt-12"
        >
          {heroCardData.map((hero) => (
            <HeroCard key={hero.title} {...hero} />
          ))}
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-3 w-full max-w-2xl gap-8 mt-10 sm:mt-20"
        >
          {heroStatsData.map((stat) => (
            <HeroStats key={stat.title} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
