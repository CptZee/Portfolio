import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ExperienceInterface } from "@/types/portfolio";

const monthFormat = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

interface CareerEvent {
    date: Date;
    kind: "start" | "end";
    experience: ExperienceInterface;
}

interface TimelineProps {
    experiences: ExperienceInterface[];
}

export default function Timeline({ experiences }: TimelineProps) {
    const events = experiences.flatMap((experience): CareerEvent[] => {
        const start: CareerEvent = { experience, date: experience.startDate, kind: "start" };
        return experience.endDate === "Present"
            ? [start]
            : [start, { experience, date: experience.endDate, kind: "end" }];
    }).sort((a, b) => b.date.getTime() - a.date.getTime()
        || Number(b.kind === "end") - Number(a.kind === "end")
        || a.experience.id.localeCompare(b.experience.id));

    return (
        <ol aria-label="Career timeline" className="ml-2">
            {events.map(({ experience, date, kind }) => {
                const started = kind === "start";
                const ongoing = started && experience.endDate === "Present";
                return (
                    <li
                        key={`${experience.id}-${kind}`}
                        className="relative pb-5 pl-5 last:pb-0 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-border last:before:bottom-auto last:before:h-3 sm:grid sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8 sm:pl-0 sm:before:left-32"
                    >
                        <span aria-hidden="true" className={cn(
                            "absolute -left-1.5 top-1 size-3 rounded-full border-2 border-background bg-primary sm:left-[7.625rem]",
                            ongoing && "ring-2 ring-primary/40"
                        )} />
                        <time
                            dateTime={date.toISOString().slice(0, 7)}
                            className="mb-2 block text-sm font-medium text-muted-foreground sm:mb-0 sm:text-right"
                        >
                            {monthFormat.format(date)}
                        </time>
                        <div className={cn(
                            "min-w-0 rounded-lg border border-border bg-background p-4 sm:p-5",
                            ongoing && "border-primary/60 bg-primary/5"
                        )}>
                            <div className="flex items-start gap-3 sm:gap-4">
                                {started && experience.logo && (
                                    <div className="size-12 shrink-0 overflow-hidden rounded-lg border-2 border-border bg-white sm:size-14">
                                        <Image
                                            src={experience.logo}
                                            alt=""
                                            width={56}
                                            height={56}
                                            className="size-full object-contain p-2"
                                        />
                                    </div>
                                )}
                                <div className="min-w-0 flex-1">
                                    <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                                        {started ? "Started role" : "Ended role"}
                                        {ongoing && (
                                            <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                                                Ongoing
                                            </span>
                                        )}
                                    </p>
                                    <h3 className="mt-1 text-base font-bold text-foreground sm:text-lg">
                                        {experience.position}
                                    </h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {started && experience.companyUrl ? (
                                            <a
                                                href={experience.companyUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 hover:text-foreground"
                                            >
                                                {experience.company}
                                                <Icons.externalLink aria-hidden="true" className="size-3.5" />
                                            </a>
                                        ) : experience.company}
                                    </p>
                                    {started && (
                                        <>
                                            {experience.location && <p className="mt-1 text-sm text-muted-foreground">{experience.location}</p>}
                                            {experience.description[0] && (
                                                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{experience.description[0]}</p>
                                            )}
                                            <Button variant="outline" size="sm" className="mt-3 rounded-lg" asChild>
                                                <Link href={`/experience/${experience.id}`} aria-label={`View details for ${experience.position} at ${experience.company}`}>
                                                    View Details
                                                    <Icons.chevronRight aria-hidden="true" className="ml-2 size-4" />
                                                </Link>
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
