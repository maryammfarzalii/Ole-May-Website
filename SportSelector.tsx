"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { SPORTS } from "@/lib/data/services";

const SportIcon = ({ id, size = 40 }: { id: string; size?: number }) => {
  if (id === "football") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.5" />
        <polygon
          points="24,8 20,15 12,15 9,22 14,28 12,36 18,39 24,34 30,39 36,36 34,28 39,22 36,15 28,15"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="21" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  if (id === "basketball") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.5" />
        <path d="M3 24 Q16 14 24 24 Q32 34 45 24" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M24 3 Q14 16 24 24 Q34 32 24 45" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="24" cy="24" rx="8" ry="14" stroke="currentColor" strokeWidth="2" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="currentColor" strokeWidth="2" />
      <path d="M11 12 Q24 18 37 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M11 36 Q24 30 37 36" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
};

export default function SportSelector() {
  return (
    <Tabs.Root defaultValue="football" className="w-full">
      {/* Sport tab buttons */}
      <Tabs.List className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {SPORTS.map((sport) => (
          <Tabs.Trigger
            key={sport.id}
            value={sport.id}
            className="group p-8 border-2 border-gray-200 bg-white text-ole-dark text-center cursor-pointer transition-all duration-200 hover:border-ole-red data-[state=active]:border-ole-red data-[state=active]:bg-ole-red data-[state=active]:text-white focus:outline-none"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="transition-colors text-ole-gray group-hover:text-ole-red data-[state=active]:text-white">
                <SportIcon id={sport.id} size={44} />
              </div>
              <span className="font-heading font-semibold uppercase tracking-widest text-sm">
                {sport.label}
              </span>
            </div>
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* Content panels */}
      {SPORTS.map((sport) => (
        <Tabs.Content
          key={sport.id}
          value={sport.id}
          className="bg-white border-l-4 border-ole-red p-8 shadow-sm focus:outline-none"
        >
          <h3 className="font-heading font-normal text-2xl uppercase tracking-wide text-ole-dark mb-2">
            {sport.label}
          </h3>
          <div className="h-0.5 w-10 bg-ole-red mb-5" />
          <p className="text-ole-gray leading-relaxed text-base">{sport.description}</p>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
