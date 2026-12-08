import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

type DevPilotIconProps = SVGProps<SVGSVGElement> & {
  variant?: "color" | "mono";
};

export function DevPilotIcon({
  className,
  variant = "color",
  ...props
}: DevPilotIconProps) {
  const mono = variant === "mono";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <rect
        width="64"
        height="64"
        rx="15"
        fill={mono ? "currentColor" : "#0D9488"}
      />
      <circle
        cx="29"
        cy="29"
        r="12"
        stroke={mono ? "var(--background)" : "#FFFFFF"}
        strokeWidth="3.5"
      />
      <path
        d="M38 38L47 47"
        stroke={mono ? "var(--background)" : "#FFFFFF"}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M25.5 29h7M29 25.5v7"
        stroke={mono ? "var(--background)" : "#FFFFFF"}
        strokeWidth="2.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
