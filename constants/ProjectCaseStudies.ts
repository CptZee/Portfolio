interface EvidenceLink {
    label: string;
    href: string;
}

interface CaseStudy {
    notes: readonly { title: string; detail: string }[];
    evidence: readonly EvidenceLink[];
}

interface ProjectDestination {
    repository?: string;
    demo?: EvidenceLink;
}

const steam = "https://store.steampowered.com/app/1446900/Fallen_Tear_The_Ascension/";
const heartfleet = "https://github.com/CptZee/Heartfleet";
const heartfleetSource = `${heartfleet}/blob/990030889f37fa526a5cc2aec371e16ac0a23a70`;

export const projectDestinations: Readonly<Record<string, ProjectDestination | undefined>> = {
    "fallen-tear": { demo: { href: steam, label: "View on Steam" } },
    "sellers-notebook": {
        repository: "https://github.com/CptZee/sellers-notebook",
        demo: { href: "https://ntbk.ajmission.dev/#inside-your-notebook", label: "See the sample notebook" },
    },
    heartfleet: { repository: heartfleet, demo: { href: "https://heartfleet.ajmission.dev/", label: "Play Heartfleet" } },
};

export const projectCaseStudies: Readonly<Record<string, CaseStudy | undefined>> = {
    "fallen-tear": {
        notes: [
            { title: "Gameplay ownership", detail: "I implemented quest progression, scripted sequences, and development tools in Unity and C#. I also integrated wind, weather, and the sand drill worm with existing gameplay systems and worked with Technical Art on integration." },
            { title: "Challenge and implementation", detail: "An environmental interaction can affect hazards, presentation, and quest progress. I sequenced scripted events and tracked objectives so quest progression could follow the intended order across those interactions." },
            { title: "Integration trade-off", detail: "Building on existing gameplay systems let new mechanics participate in current sequences. That made compatibility with those systems part of the work and led to targeted refactoring and bug investigation." },
        ],
        evidence: [
            { label: "Released game and trailers", href: steam },
            { label: "CMD Studios experience", href: "/experience/cmd" },
        ],
    },
    "sellers-notebook": {
        notes: [
            { title: "Data integrity", detail: "An order can change sales and inventory at the same time. Server commands calculate related changes, PostgreSQL commits them together, and revision checks reject stale edits instead of silently overwriting newer records." },
            { title: "Authentication and access", detail: "Neon Auth supplies web sessions. Business records and private attachments are scoped to owners. The versioned API also supports expiring, scoped keys with request limits for integrations." },
            { title: "Performance and trade-off", detail: "Relational views and paginated queries limit how much data the workspace loads. Realtime notifications synchronize changes across signed-in devices, while revision checks still govern writes when devices disagree." },
            { title: "Quality assurance", detail: "Order-command tests cover stale product data and stock changes. API checks exercise credential scopes and rate-limit responses, and the public sample workspace gives reviewers a browser flow with fictional records." },
        ],
        evidence: [],
    },
    heartfleet: {
        notes: [
            { title: "State and integrity", detail: "Supabase PostgreSQL stores rooms, fleets, shots, Hearts, and Heartbeats. Game functions apply transitions in the database. Heartbeat question and response functions lock the relevant row while advancing the interaction." },
            { title: "Authentication and authorization", detail: "Next.js reads an HttpOnly session cookie and looks up its hash and expiration. Room routes check player membership and use a server-only Supabase client for database operations." },
            { title: "Architectural trade-off", detail: "Keeping match rules beside the persistent state gives both browser clients the same authority for turns and rewards. Changes to those rules need SQL migrations and multiplayer regression tests." },
            { title: "Quality assurance", detail: "Playwright covers room access, fleet placement, gameplay, and Heartbeat transitions. The authenticated scenarios require two test accounts on an isolated Supabase database." },
        ],
        evidence: [
            { label: "Session handling", href: `${heartfleetSource}/lib/auth/session.ts` },
            { label: "Game rules and schema", href: `${heartfleetSource}/supabase/migrations/20261029102450_remote_schema.sql` },
            { label: "Multiplayer regression suite", href: `${heartfleetSource}/tests/e2e/match-gameplay.spec.ts` },
        ],
    },
    ched: {
        notes: [
            { title: "Document routing", detail: "I built workflows for CHED IV-A staff to route official documents across departments, check processing status, and review document history." },
            { title: "Data and reporting", detail: "Laravel handles the routing workflow. MySQL keeps status and history together so staff views and administrative reports draw on the same records." },
        ],
        evidence: [],
    },
};
