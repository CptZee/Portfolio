"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { TechnologyDecision } from "@/constants/ProjectDecisions";

interface EngineeringDecisionCarouselProps {
    decisions: TechnologyDecision[];
}

export function EngineeringDecisionCarousel({ decisions }: EngineeringDecisionCarouselProps) {
    const [index, setIndex] = useState(0);
    const count = decisions.length;
    const decision = decisions[index % count];
    if (!decision) return null;

    return (
        <section aria-label="Technology choices" className="mt-6 rounded-lg border border-border bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-lg">Technology choices</h2>
                {count > 1 && (
                    <div className="flex min-w-0 items-center gap-1.5">
                        <select
                            aria-label="Choose a technology"
                            value={index % count}
                            onChange={event => setIndex(Number(event.target.value))}
                            className="min-w-0 rounded-md border border-border bg-background px-2 py-1.5 text-sm"
                        >
                            {decisions.map(({ technology }, itemIndex) => (
                                <option key={technology} value={itemIndex}>{technology}</option>
                            ))}
                        </select>
                        <Button type="button" size="icon" variant="outline" className="size-8" aria-label="Previous technology" onClick={() => setIndex(current => (current + count - 1) % count)}>
                            <ChevronLeft aria-hidden="true" className="size-4" />
                        </Button>
                        <Button type="button" size="icon" variant="outline" className="size-8" aria-label="Next technology" onClick={() => setIndex(current => (current + 1) % count)}>
                            <ChevronRight aria-hidden="true" className="size-4" />
                        </Button>
                    </div>
                )}
            </div>
            <div className="mt-4 min-h-24" aria-live="polite">
                <h3 className="font-semibold">{decision.technology}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{decision.rationale}</p>
            </div>
        </section>
    );
}
