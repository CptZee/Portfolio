interface ProjectArchitecture {
    stages: readonly [string, ...string[]];
    branches?: readonly [string, string];
    summary?: string;
    technologies?: readonly string[];
}

const projectArchitectures: Readonly<Record<string, ProjectArchitecture | undefined>> = {
    cielata: {
        stages: ["Movie or episode selection in egui", "Sources from enabled add-ons", "Smart Play ranking or manual selection", "Playback through libmpv"],
        branches: ["Local profile and resume position", "Optional watch party sync"],
    },
    "sellers-notebook": {
        stages: ["Next.js notebook workspace", "Authenticated API routes", "Notebook and business logic"],
        branches: ["Neon PostgreSQL records", "Private attachments and live sync"],
        technologies: ["Next.js", "React", "TypeScript", "Neon PostgreSQL", "REST API"],
    },
    "fallen-tear": {
        summary: "Unity gameplay systems for exploration, environmental puzzles, hazards, and quest progression.",
        stages: ["Player and environment triggers", "Unity gameplay scripts (C#)", "Scripted events and objective tracking"],
        branches: ["Quest progression", "Environmental and audio effects"],
        technologies: ["Unity", "C#", "Git"],
    },
    surprises: {
        stages: ["Next.js message browser and submission form", "Message and submission API routes"],
        branches: ["Supabase PostgreSQL messages", "Upstash Redis submission limits"],
        technologies: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Upstash Redis"],
    },
    heartfleet: {
        stages: ["Next.js and React game client", "Next.js session and room-membership checks", "PostgreSQL game functions"],
        branches: ["Rooms, fleets, and turns", "Hearts and Heartbeat transitions"],
    },
    hosting: {
        stages: ["Pterodactyl Panel", "Wings on Linux", "Isolated Docker game servers"],
        branches: ["Server provisioning and monitoring", "Backups and resource allocation"],
    },
    ched2: {
        stages: ["Staff request and scheduling interface", "Laravel travel workflows", "MySQL voyage records"],
        branches: ["Status and travel history", "Administrative reports"],
    },
    ched: {
        stages: ["Staff document tracking interface", "Laravel routing and status workflows", "MySQL document records"],
        branches: ["Department handoffs and history", "Administrative reports"],
    },
    health: {
        stages: ["Next.js community and marketplace interface", "Laravel application backend"],
        branches: ["Posts, comments, shares, and reactions", "Health and wellness product catalog"],
    },
    dot: {
        summary: "A visitor and accommodation tracking system for establishments in Tanauan.",
        stages: ["Establishment registration interface", "Laravel visitor records and search", "MySQL visitor and accommodation records"],
        branches: ["Tourism reports", "Excel import and export"],
    },
    appcon: {
        stages: ["Next.js reporting and forum interface", "Laravel backend with user authentication"],
        branches: ["Accident reports and incident tracking", "Community forum"],
    },
    game: {
        stages: ["Android game in Unity", "Travel and tourism gameplay", "Progress saved with Unity PlayerPrefs"],
        technologies: ["Unity", "C#", "Android", "Git"],
    },
    sprite: {
        summary: "A desktop utility that extracts animated GIF frames into a numbered PNG sequence.",
        stages: ["GIF and output folder selected in Tkinter", "Pillow reads the animation frame by frame", "Numbered PNG files written to the output folder"],
        technologies: ["Python", "Tkinter", "Pillow"],
    },
    marvel: {
        summary: "A Windows application for browsing a Marvel media library and tracking playback progress.",
        stages: ["Windows Forms library interface", "Movie catalog and viewing order"],
        branches: ["Local watch progress", "Playback through the system media handler"],
        technologies: ["C#", ".NET", "Windows Forms"],
    },
};

export function getProjectArchitecture(projectId: string) {
    return Object.hasOwn(projectArchitectures, projectId) ? projectArchitectures[projectId] : undefined;
}
