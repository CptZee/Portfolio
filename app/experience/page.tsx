import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import PageContainer from "@/components/common/page-container";
import Timeline from "@/components/experience/timeline";
import { Button } from "@/components/ui/button";
import { getExperiences } from "@/lib/experiences";
import { connection } from "next/server";
import { pagesConfig } from "@/constants/Pages";
import { siteConfig } from "@/constants/Site";
import { Suspense } from "react";
import { SectionLoading } from "@/components/common/page-loading";

export const metadata: Metadata = {
    title: `${pagesConfig.experience.metadata.title} | Professional Experience Timeline`,
    description: `${pagesConfig.experience.metadata.description} Explore my professional journey and career milestones in software development.`,
    keywords: [
        "experience timeline",
        "professional experience",
        "software developer experience",
        "developer portfolio",
        "work experience",
    ],
    alternates: {
        canonical: `${siteConfig.url}/experience`,
    },
};

async function ExperienceContent() {
    await connection();
    const experiences = await getExperiences();
    const currentRoles = experiences.filter(experience => experience.endDate === "Present");

    return (
        <div className="space-y-8">
            {currentRoles.length > 0 && (
                <section aria-labelledby="current-work">
                    <h2 id="current-work" className="mb-3 font-heading text-2xl">Current work</h2>
                    <div className="space-y-3">
                        {currentRoles.map(role => (
                            <article key={role.id} className="flex flex-wrap items-start gap-4 rounded-lg border border-border bg-card p-4 sm:flex-nowrap sm:p-5">
                                {role.logo && (
                                    <Image
                                        src={role.logo}
                                        alt=""
                                        width={48}
                                        height={48}
                                        className="size-12 shrink-0 rounded-lg border border-border bg-white object-contain p-1.5"
                                    />
                                )}
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold">{role.position}</h3>
                                    <p className="text-sm text-muted-foreground">{role.company}</p>
                                    {role.description[0] && (
                                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{role.description[0]}</p>
                                    )}
                                </div>
                                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                                    <Link href={`/experience/${role.id}`} aria-label={`View details for ${role.position} at ${role.company}`}>
                                        View Details
                                    </Link>
                                </Button>
                            </article>
                        ))}
                    </div>
                </section>
            )}
            <section aria-labelledby="career-timeline">
                <h2 id="career-timeline" className="mb-3 font-heading text-2xl">Career timeline</h2>
                <Timeline experiences={experiences} />
            </section>
        </div>
    );
}

export default function ExperiencePage() {
    return (
        <PageContainer
            title={pagesConfig.experience.title}
            description={pagesConfig.experience.description}
        >
            <Suspense fallback={<SectionLoading label="Loading experience" variant="timeline" />}>
                <ExperienceContent />
            </Suspense>
        </PageContainer>
    );
}
