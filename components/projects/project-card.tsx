import ProjectLinks from "@/components/projects/project-links";
import ProjectImage from "@/components/projects/project-image";
import Link from "next/link";

import { Icons } from "../common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { projectHighlights } from "@/constants/ProjectHighlights";
import type { ProjectInterface } from "@/types/portfolio";
import { WobbleCard } from "@/components/ui/wobble-card";
import { GlowingEffect } from "@/components/ui/glowing-effect";


interface ProjectCardProps {
    project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const highlight = projectHighlights[project.id];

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
                    alt="img"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </WobbleCard>
            <div className="flex flex-grow flex-col gap-3 pt-5">
                {project.badges.length > 0 && <div className="flex flex-wrap gap-2">{project.badges.map(badge => (
                    <span key={badge} className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${project.isFlagship ? "bg-primary text-primary-foreground" : "border border-border bg-muted text-muted-foreground"}`}>{badge}</span>
                ))}</div>}
                <h5 className="text-2xl font-bold tracking-tight text-foreground">
                    {project.companyName}
                </h5>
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
                <ProjectLinks project={project} />
                <Link href={`/projects/${project.id}`} className="mt-auto">
                    <Button variant={"default"} className="mt-2 w-full sm:w-auto">
                        Read more
                        <Icons.chevronRight className="w-4 ml-1" />
                    </Button>
                </Link>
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
