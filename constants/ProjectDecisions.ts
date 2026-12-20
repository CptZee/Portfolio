interface ProjectDecision {
    title: string;
    problem: string;
    decision: string;
    implementation: readonly string[];
    verification: string;
}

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
        Supabase: "Use managed authentication and database access to connect signed-in players with their multiplayer sessions.",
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

const projectDecisions: Readonly<Record<string, ProjectDecision | undefined>> = {
    cielata: {
        title: "Recovering playback without repeating a failed source",
        problem: "A source can match the viewer’s preferences and still fail to start. A replacement might use more data or switch to a different cut of the film.",
        decision: "During solo playback, keep the viewer’s filters and connection type when looking for a replacement. Leave manual selection available.",
        implementation: [
            "Rank eligible sources using playback history, language, quality and availability.",
            "When automatic recovery is enabled, check for a playback error, 35 seconds waiting for startup or 15 seconds of buffering.",
            "Exclude sources already tried and stop after two alternatives. Keep automatic switching off during watch parties so viewers stay on the same cut.",
        ],
        verification: "Rust tests use sample sources to check that Smart Play honors the previous selection, excludes failed candidates and returns no match when every eligible source has been tried.",
    },
    "sellers-notebook": {
        title: "Keeping order and inventory records consistent",
        problem: "A seller can submit a sale using stock or prices that another session has already changed. Saving the order and adjusting stock independently could leave the notebook inconsistent.",
        decision: "Apply related changes together in PostgreSQL and use the notebook revision to reject writes based on stale records.",
        implementation: [
            "Read the current notebook revision and validate the selected products, quantities, and prices on the server.",
            "Submit the order and stock adjustments together through the same database write.",
            "Return a conflict when the revision changes so the seller can review fresh records before retrying.",
        ],
        verification: "Automated order tests cover atomic stock reservation, stale stock and pricing, excessive quantities, and cancellation batches that would restore invalid stock.",
    },
    surprises: {
        title: "Protecting the public submission form",
        problem: "A public form can receive repeated or malformed submissions, and requests can land on different server instances.",
        decision: "Use a shared Redis rate limiter and validate submissions before storing them for review.",
        implementation: ["Validate the submitted message in the API handler.", "Return a retry time when the limit is reached and pause submissions when the limiter is unavailable.", "Hold accepted submissions for approval before publishing them."],
        verification: "The submission handler and Redis limiter show how accepted, limited, and unavailable requests are handled.",
    },
    game: {
        title: "Restoring a player’s place in the journey",
        problem: "Byahe moves players between scenes and destinations. Remembering only a score would lose where the player should resume.",
        decision: "Centralize save, load, and reset in one Unity component and store progress locally with PlayerPrefs.",
        implementation: ["Store the current scene, destination, and progress together.", "Read those values through one load path when resuming.", "Use the same component to reset saved progress."],
        verification: "The Unity data manager contains the save, load, and reset logic. The setup guide identifies the Unity and Android environment for trying the resume flow.",
    },
    sprite: {
        title: "Preserving GIF playback order during export",
        problem: "Manually extracting GIF frames takes time and can leave ambiguous file names or the wrong playback order.",
        decision: "Use Pillow to step through the animation and export a numbered PNG sequence.",
        implementation: ["Enable export once a GIF and destination folder are selected.", "Read frames in playback order and number them as they are written.", "Stop extraction when Pillow reaches the end of the animation."],
        verification: "The converter source shows the input checks, frame iteration, and output naming. The GitHub workflow checks Python syntax.",
    },
    marvel: {
        title: "Separating viewing order from playback",
        problem: "The same catalog must support chronological and release ordering while remembering the user’s last selection.",
        decision: "Keep ordering in the catalog manager and store the last selection locally in the desktop app.",
        implementation: ["Use the catalog manager to determine the current and next entries for each viewing order.", "Restore the last selected movie through local playback preferences.", "Hand off playback through the system media handler."],
        verification: "The catalog manager and main form show where ordering and playback preferences are handled. The workflow checks the Windows project files.",
    },
    "fallen-tear": {
        title: "Coordinating gameplay events with quest progress",
        problem: "An environmental interaction can trigger movement, hazards, audio, or a quest objective. Event ordering affects whether progression makes sense after the sequence.",
        decision: "Connect environmental triggers to scripted Unity sequences and track objective state in the quest progression logic.",
        implementation: ["Use gameplay triggers to start environmental interactions.", "Coordinate effects and objective updates through scripted sequences.", "Integrate environmental mechanics and audio with the existing gameplay systems."],
        verification: "The project showcase shows the game in context. The technical architecture identifies how triggers, scripted events, and quest progression connect.",
    },
    heartfleet: {
        title: "Keeping multiplayer play inside a shared session",
        problem: "Room membership, combat progress, and Heartbeat prompts need to stay associated with the same match.",
        decision: "Use authenticated rooms and database-backed game sessions in Supabase.",
        implementation: ["Authenticate players before associating them with a room.", "Keep gameplay state and player interactions tied to the session.", "Use the session to organize curated and player-written Heartbeat prompts."],
        verification: "The architecture diagram documents how player sign-in, room management, game sessions, and Heartbeat interactions connect.",
    },
    hosting: {
        title: "Isolating servers while centralizing operations",
        problem: "Running multiple dedicated servers on one Linux host requires managing each server’s resources, configuration, and backups.",
        decision: "Use Pterodactyl Panel and Wings for centralized management, with Docker containers for individual servers.",
        implementation: ["Manage game instances through the panel and its Wings service.", "Run each instance in its own container.", "Automate provisioning, monitoring, backups, and resource allocation."],
        verification: "The architecture documents the path from the management panel through Wings to the containerized game servers.",
    },
    ched2: {
        title: "Using one travel record for tracking and reports",
        problem: "Staff need to see current travel requests and schedules while retaining the history required for administrative reporting.",
        decision: "Store current and historical voyage records in a centralized MySQL database used by status tracking and reports.",
        implementation: ["Capture travel requests and schedules in the internal staff interface.", "Use Laravel workflows to record and track changes in status.", "Generate administrative reports from the same voyage records."],
        verification: "The architecture traces the travel request from the staff interface to storage, status history, and reporting.",
    },
    ched: {
        title: "Making document handoffs traceable",
        problem: "Once an official document moves between departments, staff need to know its current processing status and where it has already been.",
        decision: "Track routing, status, and processing history in a centralized document system.",
        implementation: ["Record departmental handoffs in the document workflow.", "Expose current processing status to staff.", "Retain document history for review and administrative reporting."],
        verification: "The architecture traces the staff view through Laravel routing and status workflows to MySQL document records.",
    },
    health: {
        title: "Supporting community and product discovery in one app",
        problem: "The project serves two distinct activities: discussing health topics and finding wellness products.",
        decision: "Put community and marketplace features in one application while using dedicated workflows for content and products.",
        implementation: ["Use the Next.js interface for community posts and product browsing.", "Support comments, shares, and reactions through the social workflow.", "Expose wellness products through the marketplace catalog."],
        verification: "The architecture diagram shows the shared application backend and the two feature areas it supports.",
    },
    dot: {
        title: "Bringing spreadsheet records into a shared visitor system",
        problem: "Tourism reporting depends on records from multiple establishments, while staff may already maintain data in Excel.",
        decision: "Centralize visitor and accommodation records in MySQL and support Excel import and export.",
        implementation: ["Collect establishment registrations and visitor records through the Laravel workflow.", "Provide search and reporting across the central records.", "Allow staff to import and export spreadsheets for record transfer."],
        verification: "The technical architecture shows how registration and search feed the same MySQL records used for reporting and Excel exchange.",
    },
    appcon: {
        title: "Keeping accident reports and discussion in the same platform",
        problem: "Users need a way to file an incident and a separate space to share information with the community.",
        decision: "Use an authenticated Laravel backend for both incident management and the community forum.",
        implementation: ["Collect accident details through the reporting interface.", "Manage incidents through a dedicated workflow.", "Provide a forum for community discussion within the same application."],
        verification: "The architecture diagram identifies the separate reporting and forum paths behind the authenticated backend.",
    },
};

export function getProjectDecision(projectId: string) {
    return Object.hasOwn(projectDecisions, projectId) ? projectDecisions[projectId] : undefined;
}
