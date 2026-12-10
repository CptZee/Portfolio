import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import ProjectDescription from "@/components/projects/project-description";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { getProject } from "@/lib/projects";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { getProjectQuality } from "@/constants/ProjectQuality";
import { siteConfig } from "@/constants/Site";
import { cn, formatDateFromObj } from "@/lib/utils";
import profileImg from "@/public/profile-img.png";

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

    const quality = getProjectQuality(project.id);
    const hasQuality = Boolean(quality.status || quality.labels.length);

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
                <h1 className="flex items-center justify-between mt-2 font-heading text-4xl leading-tight lg:text-5xl">
                    {project.companyName}
                    <div className="flex items-center">
                        {project.githubLink && (
                            <CustomTooltip text="Link to the source code.">
                                <Link href={project.githubLink} target="_blank">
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
                <ChipContainer textArr={project.category} />
                {project.badges.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{project.badges.map(badge => <span key={badge} className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">{badge}</span>)}</div>}
                <div className="mt-4 flex space-x-4">
                    <Link
                        href={siteConfig.links.github}
                        className="flex items-center space-x-2 text-sm"
                    >
                        <Image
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

            {hasQuality && (
                <section className="mb-7">
                    <h2 className="text-sm font-semibold">Quality badges</h2>
                    <ul className="mt-2 flex flex-wrap items-center gap-2">
                        {quality.status && (
                            <li>
                                <Link href={quality.status.href} target="_blank" rel="noreferrer" className="block rounded-sm focus-visible:ring-2 focus-visible:ring-ring">
                                    <Image src={quality.status.image} alt={quality.status.label} width={145} height={20} unoptimized className="h-5 w-auto" />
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
                            Verified snapshot from <time dateTime={quality.verifiedOn}>{quality.verifiedOn}</time>.
                        </p>
                    )}
                </section>
            )}

            {project.media.length > 0 ? <ProjectGallery key={`${project.id}:${project.media.map(item => item.id).join(",")}`} items={project.media} projectName={project.companyName} /> : <Image
                src={project.companyLogoImg}
                alt={project.companyName}
                width={720}
                height={405}
                className="my-8 rounded-md border bg-muted transition-colors"
                priority
            />}

            <div className="mb-7 ">
                <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
                    Tech Stack
                </h2>
                <ChipContainer textArr={project.techStack} />
            </div>

            <div className="mb-7 ">
                <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
                    Description
                </h2>
                {/* {<project.descriptionComponent />} */}
                <ProjectDescription
                    paragraphs={project.descriptionDetails.paragraphs}
                    bullets={project.descriptionDetails.bullets}
                />
            </div>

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
                                    <Image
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
