import { experiences, trackLabel, type Experience, type Track } from "@/lib/experience";
import { cn } from "@/lib/utils";

// Work history drawn to scale: one row per role, grouped by employer, newest
// first like the Resume section. Every bar carries the name of its track, and a
// role that covered both tracks gets one bar for each, with the months they
// overlapped marked underneath. Months are real, taken from lib/experience.ts.

const FIRST_YEAR = 2022;
const LAST_YEAR = 2026; // Raise by one each January; the current role runs to the end.
const TOTAL_MONTHS = (LAST_YEAR - FIRST_YEAR + 1) * 12;

const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
const barColor: Record<Track, string> = { infra: "bg-infra", data: "bg-data" };
const textColor: Record<Track, string> = { infra: "text-infra", data: "text-data" };
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const toMonths = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return (year - FIRST_YEAR) * 12 + (month - 1);
};

const monthLabel = (value?: string) => {
  if (!value) return "Now";
  const [year, month] = value.split("-");
  return `${monthNames[Number(month) - 1]} ${year}`;
};

const pct = (months: number) => `${(months / TOTAL_MONTHS) * 100}%`;

const roles = experiences.map((role, i) => {
  const from = toMonths(role.start);
  // When one role ends and the next begins in the same month, that month is
  // drawn on the next role, so two jobs never look like they overlapped.
  const next = experiences[i - 1];
  const lastMonth = role.end ? toMonths(role.end) : TOTAL_MONTHS - 1;
  const to = next && toMonths(next.start) === lastMonth ? lastMonth : lastMonth + 1;
  const bars = role.tracks
    .map((track) => {
      const start = role.trackStart?.[track] ?? role.start;
      return { track, name: trackLabel(role, track), start, from: toMonths(start), to };
    })
    .sort((a, b) => a.from - b.from);
  return { ...role, from, to, bars, order: experiences.length - 1 - i };
});

type Role = (typeof roles)[number];

const employers = roles.reduce<{ name: string; roles: Role[] }[]>((groups, role) => {
  const current = groups[groups.length - 1];
  if (current?.name === role.company) current.roles.push(role);
  else groups.push({ name: role.company, roles: [role] });
  return groups;
}, []);

const YearLines = () => (
  <div aria-hidden="true">
    {years.map((year) => (
      <span
        key={year}
        className="absolute inset-y-0 w-px bg-border"
        style={{ left: pct((year - FIRST_YEAR) * 12) }}
      />
    ))}
  </div>
);

const Bar = ({ bar, order }: { bar: Role["bars"][number]; order: number }) => {
  // The track name goes on whichever side of the bar has more room.
  const nameAfter = TOTAL_MONTHS - bar.to > bar.from;
  return (
    <div className="relative h-[19px]">
      <div
        className={cn("draw-x absolute top-1 h-[11px]", barColor[bar.track])}
        style={{ left: pct(bar.from), width: pct(bar.to - bar.from), animationDelay: `${200 + order * 260}ms` }}
      />
      <span
        className={cn("absolute top-0 whitespace-nowrap bg-background px-1 text-sm font-medium leading-[19px]", textColor[bar.track])}
        style={
          nameAfter
            ? { left: `calc(${pct(bar.to)} + 4px)` }
            : { right: `calc(${pct(TOTAL_MONTHS - bar.from)} + 4px)` }
        }
      >
        {bar.name}
      </span>
    </div>
  );
};

// Marks the months in which a role covered more than one track.
const Overlap = ({ role }: { role: Role }) => {
  const last = role.bars[role.bars.length - 1];
  return (
    <div className="relative mt-0.5" style={{ paddingLeft: pct(last.from) }}>
      <div
        aria-hidden="true"
        className="h-1.5 border-x border-b border-foreground"
        style={{ width: `${((last.to - last.from) / (TOTAL_MONTHS - last.from)) * 100}%` }}
      />
      <p className="mt-1.5 text-sm leading-tight">
        <span className="bg-background pr-1 font-medium">Both in parallel</span>{" "}
        <span className="inline-block whitespace-nowrap bg-background pr-1 tabular-nums text-muted">
          {monthLabel(last.start)} - {monthLabel(role.end)}
        </span>
      </p>
    </div>
  );
};

const RoleLabel = ({ role }: { role: Experience }) => (
  <a href={`#${role.id}`} className="group block text-sm leading-snug lg:py-2.5">
    <span className="block font-medium decoration-1 underline-offset-4 group-hover:underline">{role.title}</span>
    <span className="block tabular-nums text-muted">{role.period}</span>
  </a>
);

const CareerTrack = () => (
  <nav aria-labelledby="career-timeline">
    <div className="grid gap-y-4 lg:grid-cols-[24rem_1fr] lg:items-end">
      <h2 id="career-timeline" className="text-2xl font-semibold leading-none lg:pb-2">
        Career timeline
      </h2>
      <div aria-hidden="true" className="relative h-6">
        {years.map((year) => (
          <span
            key={year}
            className="absolute bottom-0 border-l border-border pb-2 pl-1.5 text-xs leading-none tabular-nums text-muted"
            style={{ left: pct((year - FIRST_YEAR) * 12) }}
          >
            {year}
          </span>
        ))}
      </div>
    </div>

    <ol>
      {employers.map((employer) => (
        <li
          key={employer.roles[0].id}
          className="border-t pb-5 pt-4 last:pb-0 lg:grid lg:grid-cols-[11rem_1fr] lg:py-0"
        >
          <h3 className="text-2xl font-semibold leading-none lg:pr-6 lg:pt-3">{employer.name}</h3>
          <ol>
            {employer.roles.map((role) => (
              <li key={role.id} className="mt-4 lg:mt-0 lg:grid lg:grid-cols-[13rem_1fr]">
                <RoleLabel role={role} />
                <div className="relative py-2 lg:py-[1.125rem]">
                  <YearLines />
                  {role.bars.map((bar) => (
                    <Bar key={bar.track} bar={bar} order={role.order} />
                  ))}
                  {role.bars.length > 1 && <Overlap role={role} />}
                </div>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  </nav>
);

export default CareerTrack;
