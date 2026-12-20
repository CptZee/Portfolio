import ProjectLinks from "@/components/projects/project-links";
import { projectDestinations } from "@/constants/ProjectDestinations";
import { Code, FileText } from "lucide-react";
import ProjectImage from "@/components/projects/project-image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import ProjectDescription from "@/components/projects/project-description";
import { EngineeringDecisionCarousel } from "@/components/projects/engineering-decision-carousel";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getProject } from "@/lib/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { projectHighlights } from "@/constants/ProjectHighlights";
import { getProjectArchitecture } from "@/constants/ProjectArchitectures";
import { getProjectEngineeringEvidence } from "@/constants/ProjectEngineeringEvidence";
import { getProjectMilestones } from "@/constants/ProjectMilestones";
import { getProjectQuality } from "@/constants/ProjectQuality";
import { getProjectDecision, getTechnologyDecisions } from "@/constants/ProjectDecisions";
import { siteConfig } from "@/constants/Site";
import { cn, formatDateFromObj } from "@/lib/utils";
import profileImg from "@/public/profile-img.png";

const architectureNodeClass = "mx-auto flex min-h-16 w-full max-w-xs items-center justify-center rounded-xl border-2 border-muted-foreground/40 bg-muted px-3 py-3 font-medium sm:min-h-[4.5rem] sm:text-base";
const architectureArrowClass = "relative mx-auto block h-8 w-0.5 bg-current text-muted-foreground after:absolute after:bottom-0 after:left-1/2 after:size-2 after:-translate-x-1/2 after:rotate-45 after:border-b-2 after:border-r-2 after:border-current after:content-['']";

const timelineDateFormat = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
});

const milestoneTimestampFormat = new Intl.DateTimeFormat("en-PH", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Manila",
});

interface ProjectPageProps {
    params: Promise<{
        projectId: string;
    }>;
}

export default async function Project({ params }: ProjectPageProps) {
    const { projectId } = await params;
    const project = await getProject(projectId);
    if (!project) {
        redirect("/projects");
    }
    const highlight = projectHighlights[project.id];
    const practices = highlight?.engineeringPractices ?? [];
    const architecture = getProjectArchitecture(project.id);
    const technologies = architecture?.technologies ?? project.techStack;
    const repository = projectDestinations[project.id]?.repository ?? project.githubLink;
    const tags = [...new Set([...project.category, ...technologies])];
    const evidence = getProjectEngineeringEvidence(repository);
    const quality = getProjectQuality(project.id);
    const decision = getProjectDecision(project.id);
    const technologyDecisions = getTechnologyDecisions(project.id, technologies);
    const hasQuality = Boolean(quality.status || quality.labels.length);
    const showTimeline = project.id !== "fallen-tear";
    const showTechnical = project.id !== "fallen-tear"
        && Boolean(architecture || decision || practices.length || evidence || repository || hasQuality);
    const tabCount = 1 + Number(Boolean(highlight)) + Number(showTechnical) + Number(showTimeline);
    const startDate = project.startDate.toISOString().slice(0, 10);
    const endDate = project.endDate.toISOString().slice(0, 10);
    const milestones = getProjectMilestones(project.id);

    return (
        <article className="container relative max-w-3xl py-6 lg:py-10">
            <Link
                href="/projects"
                className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "absolute left-[-200px] top-14 hidden xl:inline-flex"
                )}
            >
                <Icons.chevronLeft className="mr-2 h-4 w-4" />
                All Projects
            </Link>
            <div>
                <time
                    dateTime={project.startDate.toISOString()}
                    className="block text-sm text-muted-foreground"
                >
                    {formatDateFromObj(project.startDate)}
                </time>
                {projectDestinations[project.id] ? (
                    <>
                        <h1 className="mt-2 font-heading text-4xl leading-tight lg:text-5xl">{project.companyName}</h1>
                        <ProjectLinks project={project} />
                    </>
                ) : (
                    <h1 className="flex items-center justify-between mt-2 font-heading text-4xl leading-tight lg:text-5xl">
                        {project.companyName}
                        <div className="flex items-center">
                            {repository && (
                                <CustomTooltip text="Link to the source code.">
                                    <Link href={repository} target="_blank">
                                        <Icons.gitHub className="w-6 ml-4 text-muted-foreground hover:text-foreground" />
                                    </Link>
                                </CustomTooltip>
                            )}
                            {project.websiteLink && (
                                <CustomTooltip text="Please note that some project links may be temporarily unavailable.">
                                    <Link href={project.websiteLink} target="_blank">
                                        <Icons.externalLink className="w-6 ml-4 text-muted-foreground hover:text-foreground " />
                                    </Link>
                                </CustomTooltip>
                            )}
                        </div>
                    </h1>
                )}
                <ChipContainer textArr={tags} />
                {project.badges.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{project.badges.map(badge => <span key={badge} className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">{badge}</span>)}</div>}
                <div className="mt-4 flex space-x-4">
                    <Link
                        href={siteConfig.links.github}
                        className="flex items-center space-x-2 text-sm"
                    >
                        <ProjectImage
                            src={profileImg}
                            alt={"naman"}
                            width={42}
                            height={42}
                            className="rounded-full bg-background"
                        />

                        <div className="flex-1 text-left leading-tight">
                            <p className="font-medium">{"Aaron James R. Mission"}</p>
                            <p className="text-[12px] text-muted-foreground">
                                @{siteConfig.username}
                            </p>
                        </div>
                    </Link>
                </div>
            </div>

            {project.media.length > 0 ? <ProjectGallery key={`${project.id}:${project.media.map(item => item.id).join(",")}`} items={project.media} projectName={project.companyName} /> : <ProjectImage
                src={project.companyLogoImg}
                alt={project.companyName}
                width={720}
                height={405}
                className="my-8 rounded-md border bg-muted transition-colors"
                priority
            />}

            <Tabs key={project.id} defaultValue="description" className="mb-7 min-w-0 rounded-lg border border-border bg-card">
                <TabsList
                    aria-label="Project details"
                    className={cn(
                        "grid h-auto w-full rounded-b-none",
                        tabCount === 4 && "grid-cols-2 sm:grid-cols-4",
                        tabCount === 3 && "grid-cols-3",
                        tabCount === 2 && "grid-cols-2"
                    )}
                >
                    <TabsTrigger value="description" className="whitespace-normal px-1.5 text-xs sm:text-sm">Description</TabsTrigger>
                    {highlight && <TabsTrigger value="accomplishments" className="whitespace-normal px-1.5 text-xs sm:text-sm">Accomplishments</TabsTrigger>}
                    {showTechnical && <TabsTrigger value="technical" className="whitespace-normal px-1.5 text-xs sm:text-sm">Technical Overview</TabsTrigger>}
                    {showTimeline && <TabsTrigger value="timeline" className="whitespace-normal px-1.5 text-xs sm:text-sm">Timeline</TabsTrigger>}
                </TabsList>

                <TabsContent value="description" className="m-0 p-5 sm:p-6">
                    <ProjectDescription
                        paragraphs={project.descriptionDetails.paragraphs}
                        bullets={project.descriptionDetails.bullets}
                    />
                </TabsContent>

                {highlight && (
                    <TabsContent value="accomplishments" className="m-0 p-5 sm:p-6">
                        <p className="leading-relaxed">{highlight.accomplishment}</p>
                    </TabsContent>
                )}

                {showTechnical && <TabsContent value="technical" className="m-0 rounded-b-lg bg-muted/40 p-4 sm:p-6">
                    {hasQuality && (
                        <section className={cn(architecture && "mb-5 border-b border-border pb-5")}>
                            <h2 className="text-sm font-semibold">Quality badges</h2>
                            <ul className="mt-2 flex flex-wrap items-center gap-2">
                                {quality.status && (
                                    <li>
                                        <Link href={quality.status.href} target="_blank" rel="noreferrer" className="block rounded-sm focus-visible:ring-2 focus-visible:ring-ring">
                                            <ProjectImage src={quality.status.image} alt={quality.status.label} width={145} height={20} unoptimized className="h-5 w-auto" />
                                        </Link>
                                    </li>
                                )}
                                {quality.labels.map(label => (
                                    <li key={label} className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium">
                                        {label}
                                    </li>
                                ))}
                            </ul>
                            {quality.verifiedOn && (
                                <p className="mt-2 text-xs text-muted-foreground">
                                    Verified snapshot from <time dateTime={quality.verifiedOn}>{timelineDateFormat.format(new Date(quality.verifiedOn))}</time>.
                                </p>
                            )}
                        </section>
                    )}
                    {architecture && (
                        <figure>
                            <figcaption className="text-sm font-semibold">Technical architecture</figcaption>
                            <ol className="mt-5 text-center text-sm">
                                {architecture.stages.map((stage, index) => (
                                    <li key={stage}>
                                        {index > 0 && <span aria-hidden="true" className={architectureArrowClass} />}
                                        <div className={architectureNodeClass}>{stage}</div>
                                        {index === architecture.stages.length - 1 && architecture.branches && (
                                            <>
                                                <div aria-hidden="true" className="mx-auto h-6 w-0.5 bg-muted-foreground" />
                                                <div aria-hidden="true" className="mx-auto h-0.5 w-1/2 bg-muted-foreground" />
                                                <ul aria-label="Connected components" className="grid grid-cols-2">
                                                    {architecture.branches.map(branch => (
                                                        <li key={branch} className="flex min-w-0 flex-col px-1 sm:px-3">
                                                            <span aria-hidden="true" className={architectureArrowClass} />
                                                            <div className={cn(architectureNodeClass, "flex-1")}>{branch}</div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </figure>
                    )}

                    {decision && (
                        <EngineeringDecisionCarousel decisions={technologyDecisions} overview={<>
                            <h3 className="font-semibold">{decision.title}</h3>
                            <dl className="mt-4 space-y-4 text-sm leading-relaxed">
                                <div>
                                    <dt className="font-semibold">Problem</dt>
                                    <dd className="mt-1 text-muted-foreground">{decision.problem}</dd>
                                </div>
                                <div>
                                    <dt className="font-semibold">Decision</dt>
                                    <dd className="mt-1 text-muted-foreground">{decision.decision}</dd>
                                </div>
                                <div>
                                    <dt className="font-semibold">Implementation</dt>
                                    <dd className="mt-1 text-muted-foreground">
                                        <ul className="list-disc space-y-1 pl-5">
                                            {decision.implementation.map(detail => <li key={detail}>{detail}</li>)}
                                        </ul>
                                    </dd>
                                </div>
                                <div>
                                    <dt className="font-semibold">Verification</dt>
                                    <dd className="mt-1 text-muted-foreground">{decision.verification}</dd>
                                </div>
                            </dl>
                        </>} />
                    )}

                    {practices.length > 0 && (
                        <section className="mt-6">
                            <h3 className="text-sm font-semibold">Engineering practices</h3>
                            <ul className="mt-3 grid gap-x-5 gap-y-3 text-sm leading-relaxed sm:grid-cols-2">
                                {practices.map(practice => (
                                    <li key={practice} className="flex items-start gap-2">
                                        <Code aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-muted-foreground" />
                                        <span>{practice}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {(evidence || repository) && (
                        <section className="mt-5 border-t border-border pt-5">
                            <h3 className="text-sm font-semibold">Technical evidence</h3>
                            {evidence && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{evidence.summary}</p>}
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {repository && (
                                    <li>
                                        <Link href={repository} target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2 bg-transparent")}>
                                            <Icons.gitHub aria-hidden="true" className="size-4" />
                                            Source code
                                        </Link>
                                    </li>
                                )}
                                {evidence?.links.map(({ label, href }) => (
                                    <li key={href}>
                                        <Link href={href} target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2 bg-transparent")}>
                                            <FileText aria-hidden="true" className="size-4" />
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </TabsContent>}
                {showTimeline && (
                    <TabsContent value="timeline" className="m-0 p-5 sm:p-6">
                        <h2 className="font-heading text-xl font-semibold">Project timeline</h2>
                        {project.id === "sellers-notebook" ? (
                            <p className="mt-1 text-sm text-muted-foreground">
                                Development spanned several weeks. The dates below are recorded milestones.
                            </p>
                        ) : (
                            <p className="mt-1 text-sm text-muted-foreground">
                                <time dateTime={startDate}>{timelineDateFormat.format(project.startDate)}</time>
                                {startDate !== endDate && (
                                    <> – <time dateTime={endDate}>{timelineDateFormat.format(project.endDate)}</time></>
                                )}
                            </p>
                        )}
                        {milestones && (
                            <ol aria-label="Development milestones" className="ml-2 mt-6">
                                {milestones.map(({ title, description, timestamp }) => (
                                    <li key={title} className={cn("group", timestamp && "sm:grid sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-x-4")}>
                                        {timestamp && (
                                            <time dateTime={timestamp} className="block border-l border-border pb-1 pl-5 text-xs leading-5 text-muted-foreground sm:border-0 sm:pl-0 sm:text-right">
                                                {timestamp.length === 10
                                                    ? timelineDateFormat.format(new Date(timestamp))
                                                    : `${milestoneTimestampFormat.format(new Date(timestamp))} (Manila time)`}
                                            </time>
                                        )}
                                        <div className="relative min-w-0 border-l border-border pb-6 pl-5 group-last:border-transparent group-last:pb-0">
                                            <span aria-hidden="true" className="absolute -left-1.5 top-1 size-3 rounded-full border-2 border-card bg-primary" />
                                            <h3 className="text-sm font-semibold">{title}</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        )}
                    </TabsContent>
                )}
            </Tabs>

            {project.pagesInfoArr.length > 0 && (
                <div className="mb-7 ">
                    <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-5">
                        Page Info
                    </h2>
                    {project.pagesInfoArr.map((page, ind) => (
                        <div key={ind}>
                            <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-3">
                                <Icons.star className="h-5 w-5 mr-2" /> {page.title}
                            </h3>
                            <div>
                                <p>{page.description}</p>
                                {page.imgArr.map((img, ind) => (
                                    <ProjectImage
                                        src={img}
                                        key={ind}
                                        alt={img}
                                        width={720}
                                        height={405}
                                        className="my-4 rounded-md border bg-muted transition-colors"
                                        priority
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}


            <hr className="mt-12" />
            <div className="flex justify-center py-6 lg:py-10">
                <Link
                    href="/projects"
                    className={cn(buttonVariants({ variant: "ghost" }))}
                >
                    <Icons.chevronLeft className="mr-2 h-4 w-4" />
                    All Projects
                </Link>
            </div>
        </article>
    );
}
