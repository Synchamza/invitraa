"use client";

import { useRouter, usePathname } from "next/navigation";

const RANGES = [
  { label: "7 days",  value: 7  },
  { label: "14 days", value: 14 },
  { label: "30 days", value: 30 },
  { label: "90 days", value: 90 },
];

export default function AnalyticsRangePicker({ currentRange }: { currentRange: number }) {
  const router   = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex gap-1 bg-white border border-rose/20 rounded-xl p-1 flex-shrink-0">
      {RANGES.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => router.push(`${pathname}?range=${value}`)}
          className={`font-body text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
            currentRange === value
              ? "bg-wine text-blush shadow-sm"
              : "text-smoke/60 hover:text-smoke"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
