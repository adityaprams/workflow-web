"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";

export const Header = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full border-b fixed top-0 bg-white z-50"
    >
      <div
        className={cn(
          "flex justify-between items-center",
          "h-16 max-w-5xl mx-auto",
          "px-4 sm:px-0"
        )}
      >
        <Link href="/">
          <span className="text-xl sm:text-2xl font-bold">WorkFlow</span>
        </Link>

        <nav className="flex items-center space-x-6">
          <Link href="/jobs" className="font-semibold hover:text-purple">
            Jobs
          </Link>
          <Link href="/recruiters" className="font-semibold hover:text-purple">
            Recruiters
          </Link>
        </nav>
      </div>
    </motion.header>
  );
};
