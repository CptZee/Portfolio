import ProjectImage from "@/components/projects/project-image";
import Link from "next/link";

import { Icons } from "../common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { projectHighlights } from "@/constants/ProjectHighlights";
import { projectDestinations } from "@/constants/ProjectDestinations";
import type { ProjectInterface } from "@/types/portfolio";
import { WobbleCard } from "@/components/ui/wobble-card";
import { GlowingEffect } from "@/components/ui/glowing-effect";


interface ProjectCardProps {
    project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const highlight = projectHighlights[project.id];
    const destinations = projectDestinations[project.id];

    return (
        <div className="relative p-6 w-full bg-background border border-border rounded-lg h-full flex flex-col">
            <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
            />
            <WobbleCard className="relative w-full h-[200px] flex-shrink-0">
                <ProjectImage
                    className="rounded-lg border border-border object-cover"
                    src={project.companyLogoImg}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </WobbleCard>
            <div className="flex flex-grow flex-col gap-3 pt-5">
                {project.badges.length > 0 && <div className="flex flex-wrap gap-2">{project.badges.map(badge => (
                    <span key={badge} className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${project.isFlagship ? "bg-primary text-primary-foreground" : "border border-border bg-muted text-muted-foreground"}`}>{badge}</span>
                ))}</div>}
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                    {project.companyName}
                </h3>
                <p className="line-clamp-3 font-normal text-muted-foreground">
                    {project.shortDescription}
                </p>
                <dl className="space-y-2 text-sm">
                    <div>
                        <dt className="font-semibold">Technical focus</dt>
                        <dd className="text-muted-foreground">
                            {highlight?.specialization ?? project.techStack.join(", ")}
                        </dd>
                    </div>
                    {highlight ? (
                        <div>
                            <dt className="font-semibold">Accomplishment</dt>
                            <dd className="text-muted-foreground">{highlight.accomplishment}</dd>
                        </div>
                    ) : null}
                </dl>
                <div className="flex gap-2 flex-wrap">
                    <ChipContainer textArr={project.category} />
                </div>
                {destinations?.repository && (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium">
                        <a href={destinations.repository} target="_blank" rel="noreferrer"
                            aria-label={`View ${project.companyName} repository on GitHub`}
                            className="inline-flex items-center gap-1.5 py-2 underline-offset-4 hover:underline">
                            <Icons.gitHub aria-hidden="true" className="size-4" /> GitHub
                        </a>
                        {destinations.demo && (
                            <a href={destinations.demo.href} target="_blank" rel="noreferrer"
                                className="inline-flex items-center gap-1.5 py-2 underline-offset-4 hover:underline">
                                <Icons.externalLink aria-hidden="true" className="size-4" /> {destinations.demo.label}
                            </a>
                        )}
                    </div>
                )}
                <Button asChild className="mt-auto h-auto min-h-10 w-full whitespace-normal text-center sm:w-fit">
                    <Link href={`/projects/${project.id}`}>
                        Explore {project.companyName}
                        <Icons.chevronRight aria-hidden="true" className="ml-1 w-4" />
                    </Link>
                </Button>
            </div>
            <div className="absolute bottom-4 right-4 p-3 rounded-full bg-background border border-border hidden md:block">
                {project.type === "Personal" ? (
                    <Icons.userFill className="h-4 w-4" />
                ) : (
                    <Icons.work className="h-4 w-4" />
                )}
            </div>
        </div >
    );
}
