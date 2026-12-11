interface ProjectHighlight {
    specialization?: string;
    accomplishment: string;
    engineeringPractices?: readonly string[];
}

export const projectHighlights: Readonly<Record<string, ProjectHighlight | undefined>> = {
    "fallen-tear": {
        specialization: "Unity and C# gameplay systems",
        accomplishment: "Built quest progression logic, scripted gameplay sequences, and development tools using Unity and C#.",
        engineeringPractices: [
            "Sequenced quest events and tracked objectives to keep progression consistent across interactive sequences.",
            "Integrated wind mechanics, sand drill worm spawning, and weather events with existing gameplay systems.",
            "Investigated gameplay bugs and refactored existing systems to support new features. Worked with Technical Art on feature integration and technical fixes.",
        ],
    },
    "sellers-notebook": {
        specialization: "Full-stack development with Next.js, TypeScript, and Neon Postgres",
        accomplishment: "Unified 5 seller workflows: inventory, orders, expenses, supplier purchasing, and pricing.",
        engineeringPractices: [
            "Used PostgreSQL transactions for related writes and revision checks to detect stale edits.",
            "Scoped business records and private attachments to authenticated owners, with live synchronization across signed-in devices.",
            "Published a preview with fictional data so visitors can review the workspace before signing in.",
        ],
    },
    surprises: {
        specialization: "Full-stack development with Next.js and Supabase",
        accomplishment: "Built 4 message categories and support for up to 50 saved favorites per browser.",
        engineeringPractices: [
            "Used Supabase and PostgreSQL for category-based message retrieval, with a separate browser-local favorites list capped at 50 unique messages.",
            "Rate-limited public submissions with a shared Redis store and held submitted messages for approval before publication.",
        ],
    },
    heartfleet: {
        specialization: "Multiplayer game sessions with Next.js and Supabase",
        accomplishment: "Built two-player room and match flows that combine turn-based combat with Heartbeat prompts.",
        engineeringPractices: [
            "Used authenticated players, managed rooms, and database-backed game sessions to organize multiplayer state.",
        ],
    },
    hosting: {
        specialization: "Containerized game server infrastructure with Docker and Linux",
        accomplishment: "Automated 4 server operations: provisioning, monitoring, backups, and resource allocation.",
        engineeringPractices: [
            "Used Docker to isolate game server instances and Pterodactyl Panel and Wings for centralized management.",
        ],
    },
    ched2: {
        specialization: "Enterprise workflow development with Laravel and MySQL",
        accomplishment: "Centralized 3 parts of official travel tracking: voyage requests, schedules, and status updates.",
        engineeringPractices: [
            "Centralized current and historical travel records so status tracking and administrative reports draw from the same database.",
        ],
    },
    ched: {
        accomplishment: "Built a system for CHED IV-A staff to track official documents across departments, check processing status, and review document history in one place.",
    },
    health: {
        accomplishment: "Built four social features—posts, comments, shares, and reactions—and integrated a marketplace for health and wellness products.",
    },
    dot: {
        accomplishment: "Centralized visitor registrations and accommodation records for Tanauan establishments, with searchable reports and Excel import and export.",
    },
    appcon: {
        accomplishment: "Built accident reporting, incident management, and a community forum with user authentication for our AppCon 2023 entry.",
    },
    game: {
        accomplishment: "Built two gameplay modes for an Android game about Batangas heritage: obstacle-avoidance travel and tourism management.",
    },
    sprite: {
        accomplishment: "Automated GIF frame extraction and layout, turning animated GIFs into game-ready sprite sheets in a single conversion.",
    },
    marvel: {
        accomplishment: "Built a Windows app that tracks watch progress and organizes Marvel movies and series in two viewing orders: chronological and release order.",
    },
};
