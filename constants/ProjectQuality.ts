const publicWorkflows: Readonly<Record<string, {
    repository: string;
    branch: string;
    label: string;
    badges: readonly string[];
} | undefined>> = {
    surprises: {
        repository: "my-little-surprises", branch: "master", label: "Build, lint, and type checks",
        badges: ["TypeScript · Strict", "Next.js · App", "Supabase · Backend"],
    },
    game: {
        repository: "Byahe", branch: "main", label: "Unity project checks",
        badges: ["Unity · 2022.3.13f1", "Platform · Mobile", "Unity packages · Locked"],
    },
    sprite: {
        repository: "GifToSpriteSequence", branch: "main", label: "Python syntax check",
        badges: ["License · MIT", "Runtime · Python", "Imaging · Pillow"],
    },
    marvel: {
        repository: "Movie-Player", branch: "master", label: "Windows project checks",
        badges: ["UI · WinForms", ".NET Framework · 4.7.2", "Playback · VLC"],
    },
};

export function getProjectQuality(projectId: string) {
    const workflow = Object.hasOwn(publicWorkflows, projectId) ? publicWorkflows[projectId] : undefined;
    const workflowUrl = workflow && `https://github.com/CptZee/${workflow.repository}/actions/workflows/portfolio-quality.yml`;
    const status = workflow && workflowUrl && {
        label: workflow.label,
        href: workflowUrl,
        image: `${workflowUrl}/badge.svg?branch=${workflow.branch}`,
    };
    const snapshot = projectId === "sellers-notebook" ? {
        verifiedOn: "2026-12-11",
        labels: ["Build · Passed", "Quality gate · Passed", "TypeScript · Strict", "License · Free Use 1.0"],
    } : undefined;

    return { status, labels: snapshot?.labels ?? workflow?.badges ?? [], verifiedOn: snapshot?.verifiedOn };
}
