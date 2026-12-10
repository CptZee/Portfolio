interface ProjectMilestone {
    title: string;
    description: string;
    timestamp?: string;
}

const projectMilestones: Readonly<Record<string, readonly ProjectMilestone[] | undefined>> = {
    "sellers-notebook": [
        { title: "Notebook foundation", description: "The earliest recorded checkpoint includes the web application, finance calculations, and tests for those calculations.", timestamp: "2026-11-05T04:22:37Z" },
        { title: "Core notebook and subscription setup", description: "Brought inventory, orders, expenses, and supplier purchasing into the notebook alongside private account setup, attachments, and subscription billing.", timestamp: "2026-11-07T13:44:33Z" },
        { title: "Production live sync", description: "Configured Neon Realtime for the production website so signed-in notebooks could receive updates there.", timestamp: "2026-11-08T02:24:44Z" },
        { title: "Pricing calculator and product tools", description: "Added a public pricing calculator and brought SKU and pricing helpers into the notebook’s product workflows.", timestamp: "2026-11-09T06:41:20Z" },
        { title: "API key management", description: "Merged support for user-managed API keys without an expiry date, with a warning before creation and tests for the key-management flow.", timestamp: "2026-11-11T17:06:23Z" },
    ],
    heartfleet: [
        { title: "Battleship game design", description: "Adapted naval combat for 30–45 minute multiplayer sessions and designed Hearts and Gentle Comeback mechanics." },
        { title: "Player rooms and shared sessions", description: "Implemented player sign-in and room management, with Supabase storing game sessions and player interactions." },
        { title: "Heartbeat prompts", description: "Designed moments within a match for players to answer curated questions or write their own." },
    ],
    surprises: [
        { title: "Randomized message discovery", description: "Used Supabase and PostgreSQL to serve random messages from four categories, including Words of Encouragement and Just Because." },
        { title: "Favorites and sharing", description: "Added browser-local storage for up to 50 unique favorites and made messages shareable by link, social post, or generated image." },
        { title: "Public submissions", description: "Added a submission flow with a Redis-backed rate limit and held submitted messages for approval before publication." },
    ],
    hosting: [
        { title: "Centralized game server setup", description: "Configured Pterodactyl Panel and Wings on Linux to manage dedicated servers from a single web interface." },
        { title: "Isolated multiplayer instances", description: "Ran game servers in separate Docker containers and managed networking, security, and database integration on the host." },
        { title: "Automated server operations", description: "Automated provisioning, monitoring, backups, and resource allocation for the hosted servers." },
    ],
    ched2: [
        { title: "Voyage requests and schedules", description: "Built a central place for CHED IV-A staff to record official travel requests and maintain schedules." },
        { title: "Request status tracking", description: "Added workflow and status updates so personnel could follow travel requests within the system." },
        { title: "Travel history and reporting", description: "Kept current and historical travel records together in MySQL, giving administrative reports the same data source as day-to-day tracking." },
    ],
    ched: [
        { title: "Central document records", description: "Built a shared record system for official documents handled by CHED IV-A departments." },
        { title: "Department routing and status", description: "Tracked where documents moved across departments and gave staff a way to check their processing status." },
        { title: "Document history and reports", description: "Made past document movements reviewable alongside centralized administrative records and reports." },
    ],
    health: [
        { title: "Community publishing", description: "Built the social posting workflow so members could share health-related experiences and information." },
        { title: "Discussion and engagement", description: "Implemented comments, shares, and reactions so members could discuss and engage with community posts." },
        { title: "Wellness marketplace", description: "Integrated product discovery and browsing into the same application as the social features." },
    ],
    dot: [
        { title: "Visitor and accommodation records", description: "Centralized tourist registrations and accommodation records for participating establishments in Tanauan." },
        { title: "Search and tourism reports", description: "Added searchable visitor records and reports for monitoring tourism activity across establishments." },
        { title: "Excel import and export", description: "Added spreadsheet import and export so establishments could move records into and out of the system." },
    ],
    appcon: [
        { title: "Accident reporting", description: "Built the reporting flow for users to record accidents and share information about incidents." },
        { title: "Incident management and community forum", description: "Added authenticated access, incident management workflows, and a forum for community discussion." },
        { title: "AppCon entry", description: "Presented the combined reporting and discussion platform as the team’s AppCon entry for emergency response." },
    ],
    game: [
        { title: "Batangas heritage and travel gameplay", description: "Built an Android game in Unity around Batangas landmarks, with an arcade travel mode focused on avoiding obstacles." },
        { title: "Tourism management gameplay", description: "Added a separate simulation mode and used interactive storytelling to introduce local history and culture." },
        { title: "Save and resume", description: "Centralized save, load, and reset logic so players could return to their saved scene, destination, and progress." },
    ],
    sprite: [
        { title: "GIF and destination selector", description: "Built a Tkinter interface that enables export once a GIF and output folder are selected." },
        { title: "Frame extraction", description: "Used Pillow to read the animated GIF frame by frame and preserve the playback order." },
        { title: "Ordered PNG export", description: "Wrote the extracted frames to numbered PNG files so game and animation projects could reuse the sequence." },
    ],
    marvel: [
        { title: "Windows media library", description: "Built a Windows Forms interface to browse Marvel movies and series from a central catalog." },
        { title: "Chronological and release order", description: "Added two viewing orders and used the catalog to determine the current and next entries." },
        { title: "Playback and watch progress", description: "Integrated playback through the system media handler and stored the last selected movie locally." },
    ],
};

export function getProjectMilestones(projectId: string) {
    return Object.hasOwn(projectMilestones, projectId) ? projectMilestones[projectId] : undefined;
}
