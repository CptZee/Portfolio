export interface TechnologyDecision {
    technology: string;
    rationale: string;
}

const laravelStack = (interfaceWork: string, workflow: string, records: string) => ({
    "Next.js": `Use Next.js for ${interfaceWork} so the interface can evolve independently of the Laravel workflow.`,
    Laravel: `Keep ${workflow} in Laravel so the backend owns the workflow rules and record changes.`,
    MySQL: `Store ${records} in MySQL so related records can be queried together for tracking and reports.`,
    Git: "Track interface and backend changes in version control so changes to the two layers can be reviewed together.",
    Docker: "Use containers to give the application and database a repeatable local environment.",
});

const technologyDecisions: Readonly<Record<string, Readonly<Record<string, string>> | undefined>> = {
    cielata: {
        Rust: "Rust enums and ownership rules help keep playback state and background work separate as viewers switch titles.",
        egui: "The catalog, player controls and settings share one Rust interface that supports mouse, keyboard and gamepad navigation.",
        eframe: "eframe manages the native window, input events and rendering loop for the Windows app.",
        Tokio: "Tokio lets a download respond to cancellation or a timeout while network work is still in progress.",
        libmpv: "libmpv handles decoding, seeking and subtitle playback so Cielata can focus on the controls and viewing experience.",
        "OpenAI Codex": "I used Codex as a coding assistant during development and to help produce the feature video shown in the gallery.",
    },
    "sellers-notebook": {
        "Next.js": "Keep the notebook interface and authenticated API routes in one application so both use the same session and business logic.",
        React: "Build the notebook around interactive views so sellers can enter sales, review stock, and move between workflows without leaving the workspace.",
        TypeScript: "Use strict type checking for notebook commands and data shapes so invalid assumptions surface before deployment.",
        "Neon PostgreSQL": "Use transactions to write orders and stock changes together, with revision checks to reject updates based on stale records.",
        "REST API": "Expose versioned endpoints so mobile and external clients can use documented contracts without depending on the web interface.",
    },
    surprises: {
        "Next.js": "Host the message browser and submission API in one app so server-side validation stays behind the public form.",
        React: "Keep category selection and browser-local favorites interactive without requiring a user account.",
        TypeScript: "Type message categories and request data so the browser and API use consistent values.",
        Supabase: "Use a managed database client so the application can retrieve and submit messages without running a separate database service.",
        PostgreSQL: "Store messages by category so the server can retrieve relevant entries for randomized discovery.",
        "Upstash Redis": "Share rate-limit counters across server instances so repeated submissions are counted consistently.",
    },
    heartfleet: {
        React: "Use interactive views for the game board, room controls, and Heartbeat prompts.",
        "Next.js": "Keep the browser game and its application routes together so room and match flows share one web app.",
        PostgreSQL: "Store rooms and game sessions as persistent records so players can refer to the same match state.",
        Supabase: "Use Supabase PostgreSQL through a server-only database client and check application sessions before accessing multiplayer records.",
        Vercel: "Use a web host for the Next.js client so players can reach a match through their browser.",
    },
    hosting: {
        Pterodactyl: "Use Panel and Wings to manage instances centrally so routine server operations are available from one interface.",
        Docker: "Run each game server in a container so its dependencies and runtime stay separate from other instances.",
        Linux: "Use Linux as the host for Wings, Docker, and the networking configuration that serves the game instances.",
        MySQL: "Keep the panel’s management records in MySQL so server configuration persists independently of game containers.",
        PHP: "Run the existing Pterodactyl Panel in its PHP environment to reuse its server management features.",
        Nginx: "Place Nginx in front of the panel to handle web traffic separately from the game server processes.",
    },
    ched2: laravelStack("voyage requests and staff scheduling screens", "travel request and status rules", "voyage requests, schedules, and travel history"),
    ched: laravelStack("staff document lookup and tracking screens", "routing and departmental handoff rules", "document records and status history"),
    health: laravelStack("community publishing and product browsing", "post, engagement, and product workflows", "community records and the product catalog"),
    dot: laravelStack("visitor registration and search screens", "visitor validation and spreadsheet import and export", "establishment and visitor records"),
    appcon: laravelStack("accident reporting and the community forum", "incident management and forum access", "incident and discussion records"),
    game: {
        Unity: "Build the Android game in Unity to implement travel levels and tourism management within the same project.",
        "C#": "Keep save, load, and reset logic in a C# component that restores the current scene, destination, and progress.",
        Android: "Target mobile play so users can explore the travel and tourism modes on an Android device.",
        Git: "Track game scripts, settings, and asset metadata together so a Unity project revision can be checked out as a unit.",
    },
    sprite: {
        Python: "Use a small desktop script to automate GIF extraction and output naming.",
        Tkinter: "Use file and folder dialogs to let users choose an input GIF and export destination without typing paths.",
        Pillow: "Read the GIF in playback order and export numbered PNG files so each animation frame can be reused.",
    },
    marvel: {
        "C#": "Separate catalog ordering from playback preferences so changing the viewing order does not require changing the playback code.",
        ".NET": "Use a Windows desktop runtime that can store local preferences and hand media off to the system playback components.",
        "Windows Forms": "Build a native catalog interface for browsing entries and resuming from the last selected movie.",
    },
};

export function getTechnologyDecisions(projectId: string, technologies: readonly string[]): TechnologyDecision[] {
    const decisions = Object.hasOwn(technologyDecisions, projectId) ? technologyDecisions[projectId] : undefined;
    return technologies.flatMap(technology => {
        const rationale = decisions && Object.hasOwn(decisions, technology) ? decisions[technology] : undefined;
        return rationale ? [{ technology, rationale }] : [];
    });
}
