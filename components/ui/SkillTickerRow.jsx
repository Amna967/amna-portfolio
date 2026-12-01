import { cn } from "@/lib/utils";

function SkillPill({ skill }) {
  return (
    <li className="shrink-0 list-none">
      <span className="inline-flex items-center whitespace-nowrap rounded-full border border-line bg-card/70 px-4 py-2.5 text-sm font-medium text-foreground shadow-[0_4px_20px_rgb(0_0_0/0.18)] sm:px-5 sm:py-3 sm:text-[0.95rem]">
        {skill}
      </span>
    </li>
  );
}

export default function SkillTickerRow({
  skills,
  direction = "left",
  duration = 36,
}) {
  const copies = [0, 1, 2, 3];

  return (
    <div
      className="group relative w-full max-w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] motion-reduce:overflow-visible motion-reduce:[mask-image:none]"
      aria-label="Scrolling skills row"
    >
      <div
        className={cn(
          "skill-marquee-track flex w-max max-w-none gap-3 sm:gap-4",
          direction === "right" ? "skill-marquee-right" : "skill-marquee-left",
          "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
        )}
        style={{ "--skill-marquee-duration": `${duration}s` }}
      >
        {copies.map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0}
            className={cn(
              "m-0 flex shrink-0 gap-3 p-0 sm:gap-4",
              copy > 0 && "motion-reduce:hidden",
            )}
          >
            {skills.map((skill) => (
              <SkillPill key={`${copy}-${skill}`} skill={skill} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
