import { Icons } from "../common/icons";
import { projectDestinations } from "@/constants/ProjectDestinations";
import type { ProjectInterface } from "@/types/portfolio";

export default function ProjectLinks({ project }: { project: ProjectInterface }) {
    const destinations = projectDestinations[project.id];
    if (!destinations?.repository) return null;

    return (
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
    );
}
