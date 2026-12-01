import { useId } from "react";
import { cn } from "@/lib/utils";

export function AmnaMark({ className, title = "AMNA logo" }) {
  const id = useId().replace(/:/g, "");
  const aGrad = `amna-a-${id}`;
  const orbitGrad = `amna-orbit-${id}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={aGrad} x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F8FAFC" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
        <linearGradient id={orbitGrad} x1="10" y1="18" x2="54" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#60A5FA" stopOpacity="0.2" />
          <stop offset="0.45" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <path d="M32 11L15.5 47.5H22.2L25.2 40.7H38.8L41.8 47.5H48.5L32 11Z" fill={`url(#${aGrad})`} />
      <path d="M32 20.2L27.4 35.2H36.6L32 20.2Z" fill="#0B1020" fillOpacity="0.18" />
      <path
        d="M12 37.5C16.2 43.4 23.4 47 32 47C43.2 47 52.5 41 56.5 32.2"
        stroke={`url(#${orbitGrad})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M52.2 28.4L56.8 31.7L51.4 33.2"
        stroke="#93C5FD"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="24" y="52.5" width="3.2" height="3.2" rx="0.8" fill="#60A5FA" />
      <rect x="30.4" y="52.5" width="3.2" height="3.2" rx="0.8" fill="#2563EB" />
      <rect x="36.8" y="52.5" width="3.2" height="3.2" rx="0.8" fill="#60A5FA" fillOpacity="0.75" />
      <path d="M27.2 54.1H30.4M33.6 54.1H36.8" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function AmnaLogo({
  className,
  markClassName = "h-10 w-10 sm:h-11 sm:w-11",
  wordmarkClassName,
  hover = false,
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 transition-[transform,filter] duration-300 ease-out",
        hover &&
          "group-hover:-translate-y-0.5 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_14px_rgba(96,165,250,0.35)]",
        className,
      )}
      aria-label="AMNA"
    >
      <AmnaMark className={cn("shrink-0", markClassName)} title="" />
      <span
        className={cn(
          "text-lg font-extrabold tracking-[0.14em] text-foreground sm:text-xl",
          wordmarkClassName,
        )}
        aria-hidden="true"
      >
        AMNA
      </span>
    </span>
  );
}
