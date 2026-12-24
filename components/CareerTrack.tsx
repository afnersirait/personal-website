import { experiences, trackNames, type Experience, type Track } from "@/lib/experience";
import { cn } from "@/lib/utils";

// Work history drawn to scale on two lanes, infrastructure and data. It exists
// because the switches between the two are the point of this career, and a list
// of job titles hides them. Months are real, taken from lib/experience.ts.

const FIRST_YEAR = 2022;
const LAST_YEAR = 2026; // Raise by one each January; the current role runs to the end.
const TOTAL_MONTHS = (LAST_YEAR - FIRST_YEAR + 1) * 12;
const PX_PER_MONTH = 8; // Vertical scale of the small-screen version.

const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
const lanes: Track[] = ["infra", "data"];
const laneColor: Record<Track, string> = { infra: "bg-infra", data: "bg-data" };

const toMonths = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return (year - FIRST_YEAR) * 12 + (month - 1);
};

const roles = [...experiences].reverse().map((role, i, all) => {
  const from = toMonths(role.start);
  if (!role.end) return { ...role, from, to: TOTAL_MONTHS };
  // When one role ends and the next begins in the same month, that month is drawn on the next role.
  const lastMonth = toMonths(role.end);
  const next = all[i + 1];
  return { ...role, from, to: next && toMonths(next.start) === lastMonth ? lastMonth : lastMonth + 1 };
});

// A handover is where the next role leaves the lane the previous one was on.
const handovers = roles
  .map((role, i) => ({ at: role.from, index: i, previous: roles[i - 1] }))
  .filter(({ index, previous }) => previous && !previous.tracks.some((t) => roles[index].tracks.includes(t)));

// Where a role's bar begins on a lane: with the role, unless that work started later.
const laneFrom = (role: Experience & { from: number }, lane: Track) => {
  const start = role.trackStart?.[lane];
  return start ? toMonths(start) : role.from;
};

const pct = (months: number) => `${(months / TOTAL_MONTHS) * 100}%`;
const px = (months: number) => months * PX_PER_MONTH;

// A hairline separates two roles that follow each other on the same lane.
const gapAfter = (to: number, lane: Track) =>
  roles.some((role) => role.tracks.includes(lane) && laneFrom(role, lane) === to) ? 3 : 0;
const delay = (index: number) => ({ animationDelay: `${200 + index * 260}ms` });

const RoleLabel = ({ role, className, style }: { role: Experience; className?: string; style?: React.CSSProperties }) => (
  <a
    href={`#${role.id}`}
    className={cn("group block text-sm leading-snug", className)}
    style={style}
  >
    <span className="block font-medium decoration-1 underline-offset-4 group-hover:underline">{role.title}</span>
    <span className="block text-muted">{role.company}</span>
    <span className="block tabular-nums text-muted">{role.period}</span>
  </a>
);

const HorizontalTrack = () => (
  <div className="relative hidden h-[268px] lg:block">
    {/* Lanes */}
    {lanes.map((lane) => (
      <div key={lane} className={cn("absolute inset-x-0", lane === "infra" ? "top-[76px]" : "top-[164px]")}>
        <div className="absolute inset-x-0 top-[5px] h-px bg-border" />
        <span
          className={cn(
            "absolute -top-[5px] left-0 bg-background pr-2.5 text-sm font-medium",
            lane === "infra" ? "text-infra" : "text-data"
          )}
        >
          {trackNames[lane]}
        </span>
        {roles.map((role, i) =>
          role.tracks.includes(lane) ? (
            <div
              key={role.id}
              className={cn("draw-x absolute top-0 h-[11px]", laneColor[lane])}
              style={{ left: pct(laneFrom(role, lane)), width: `calc(${pct(role.to - laneFrom(role, lane))} - ${gapAfter(role.to, lane)}px)`, ...delay(i) }}
            />
          ) : null
        )}
      </div>
    ))}

    {/* Handovers between lanes */}
    {handovers.map(({ at, index }) => (
      <div
        key={index}
        className="absolute top-[87px] h-[77px] w-0.5 bg-foreground"
        style={{ left: pct(at) }}
      />
    ))}

    <ol>
      {roles.map((role) => {
        const both = role.tracks.length > 1;
        const position = both
          ? "top-[95px]"
          : role.tracks[0] === "infra"
            ? "top-0"
            : "top-[184px]";
        return (
          <li key={role.id}>
            <RoleLabel
              role={role}
              className={cn("absolute", position)}
              style={{ left: pct(role.from), maxWidth: pct(role.to - role.from + 6) }}
            />
          </li>
        );
      })}
    </ol>

    {/* Years */}
    <div aria-hidden="true">
      {years.map((year) => (
        <span
          key={year}
          className="absolute bottom-0 border-l border-border pl-1.5 text-xs leading-none tabular-nums text-muted"
          style={{ left: pct((year - FIRST_YEAR) * 12) }}
        >
          {year}
        </span>
      ))}
    </div>
  </div>
);

const VerticalTrack = () => (
  <div className="lg:hidden">
    <div className="mb-4 grid grid-cols-[1fr_44px_1fr] text-sm font-medium">
      <span className="text-right text-infra">{trackNames.infra}</span>
      <span />
      <span className="text-data">{trackNames.data}</span>
    </div>
    <div className="relative" style={{ height: px(TOTAL_MONTHS) }}>
      <div className="absolute inset-y-0 left-1/2 w-11 -translate-x-1/2">
        {lanes.map((lane) => (
          <div
            key={lane}
            className={cn("absolute inset-y-0 w-[11px]", lane === "infra" ? "left-0" : "right-0")}
          >
            <div className="absolute inset-y-0 left-[5px] w-px bg-border" />
            {roles.map((role, i) =>
              role.tracks.includes(lane) ? (
                <div
                  key={role.id}
                  className={cn("draw-y absolute inset-x-0", laneColor[lane])}
                  style={{
                    top: px(TOTAL_MONTHS - role.to) + gapAfter(role.to, lane),
                    height: px(role.to - laneFrom(role, lane)) - gapAfter(role.to, lane),
                    ...delay(i),
                  }}
                />
              ) : null
            )}
          </div>
        ))}
        {handovers.map(({ at, index }) => (
          <div
            key={index}
            className="absolute left-[11px] right-[11px] h-0.5 bg-foreground"
            style={{ top: px(TOTAL_MONTHS - at) - 2 }}
          />
        ))}
      </div>

      <ol>
        {[...roles].reverse().map((role) => {
          const infraOnly = role.tracks.length === 1 && role.tracks[0] === "infra";
          return (
            <li key={role.id}>
              <RoleLabel
                role={role}
                className={cn(
                  "absolute w-[calc(50%-34px)]",
                  infraOnly ? "left-0 text-right" : "right-0"
                )}
                style={{ top: px(TOTAL_MONTHS - role.to) - 4 }}
              />
            </li>
          );
        })}
      </ol>

      <div aria-hidden="true">
        {years.map((year) => (
          <span
            key={year}
            className="absolute left-0 -translate-y-1/2 text-xs leading-none tabular-nums text-muted"
            style={{ top: px(TOTAL_MONTHS - (year - FIRST_YEAR) * 12) }}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const CareerTrack = () => (
  <nav aria-label="Work history by track">
    <HorizontalTrack />
    <VerticalTrack />
  </nav>
);

export default CareerTrack;
