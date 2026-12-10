"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { TechnologyDecision } from "@/constants/ProjectDecisions";

interface EngineeringDecisionCarouselProps {
    overview: ReactNode;
    decisions: TechnologyDecision[];
}

export function EngineeringDecisionCarousel({ overview, decisions }: EngineeringDecisionCarouselProps) {
    const [index, setIndex] = useState(0);
    const decision = decisions[index - 1];
    const count = decisions.length + 1;

    return (
        <section aria-label="Engineering decisions" className="mt-6 rounded-lg border border-border bg-background/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-lg">Engineering decisions</h2>
                {decisions.length > 0 && (
                    <div className="flex min-w-0 items-center gap-1.5">
                        <select
                            aria-label="Choose an engineering decision"
                            value={index}
                            onChange={event => setIndex(Number(event.target.value))}
                            className="min-w-0 rounded-md border border-border bg-background px-2 py-1.5 text-sm"
                        >
                            <option value={0}>Case study</option>
                            {decisions.map(({ technology }, itemIndex) => (
                                <option key={technology} value={itemIndex + 1}>{technology}</option>
                            ))}
                        </select>
                        <Button type="button" size="icon" variant="outline" className="size-8" aria-label="Previous decision" onClick={() => setIndex(current => (current + count - 1) % count)}>
                            <ChevronLeft aria-hidden="true" className="size-4" />
                        </Button>
                        <Button type="button" size="icon" variant="outline" className="size-8" aria-label="Next decision" onClick={() => setIndex(current => (current + 1) % count)}>
                            <ChevronRight aria-hidden="true" className="size-4" />
                        </Button>
                    </div>
                )}
            </div>
            <div className="mt-4" aria-live="polite">
                {decision ? (
                    <div className="min-h-24">
                        <h3 className="font-semibold">{decision.technology}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{decision.rationale}</p>
                    </div>
                ) : overview}
            </div>
        </section>
    );
}
