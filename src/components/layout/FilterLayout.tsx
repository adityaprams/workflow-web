"use client";

import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";

type FilterLayoutProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export const FilterLayout = ({ sidebar, children }: FilterLayoutProps) => {
  const [openFilter, setOpenFilter] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex max-w-6xl mx-auto">
        <aside className="hidden md:block">{sidebar}</aside>

        <div className="flex-1 mt-16">
          <div className="md:hidden flex justify-start px-6 mb-2">
            <Button variant="outline" onClick={() => setOpenFilter(true)}>
              Filter
            </Button>
          </div>

          <main className="flex flex-col">{children}</main>
        </div>
      </div>

      {openFilter ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpenFilter(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl">
            {sidebar}
          </div>
        </div>
      ) : null}
    </div>
  );
};
