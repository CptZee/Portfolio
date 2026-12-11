interface RepositoryEvidence {
    commit: string;
    summary: string;
    links: readonly (readonly [label: string, path: string])[];
}

const evidenceByRepository = {
    heartfleet: {
        commit: "990030889f37fa526a5cc2aec371e16ac0a23a70",
        summary: "Heartfleet uses server-side session checks and PostgreSQL game rules, with multiplayer regression tests for match play.",
        links: [
            ["Session handling", "lib/auth/session.ts"],
            ["Game rules and schema", "supabase/migrations/20261029102450_remote_schema.sql"],
            ["Multiplayer regression suite", "tests/e2e/match-gameplay.spec.ts"],
        ],
    },
    "sellers-notebook": {
        commit: "a1dc8dd154b93535bc43b000dfe41d343eff838c",
        summary: "Seller’s Notebook rejects stale order lookups and keeps related changes together when committing notebook updates.",
        links: [
            [
                "Order lookup",
                "app/api/notebook/order/route.ts"
            ],
            [
                "Revision-aware writes",
                "lib/relational-notebook.ts"
            ],
            [
                "Order regression tests",
                "tests/order-command.test.mjs"
            ],
            [
                "Setup and verification",
                "README.md"
            ]
        ]
    },
    "my-little-surprises": {
        commit: "6a06982fc7699229d4f83bf35061678396a2dede",
        summary: "Public submissions are validated before storage. The API returns a retry time when the rate limit is reached and pauses submissions when the limiter is unavailable.",
        links: [
            [
                "Submission handler",
                "app/api/surprises/submit/route.ts"
            ],
            [
                "Redis rate limiter",
                "lib/rate-limit.ts"
            ],
            [
                "Setup guide",
                "README.md"
            ]
        ]
    },
    byahe: {
        commit: "e2f9981a3fb37321ff08570c87688e60b56c7a00",
        summary: "The Unity game keeps save, load, and reset logic in one component. It uses PlayerPrefs to restore the current scene, destination, and player progress.",
        links: [
            [
                "Save and restore code",
                "Assets/Scripts/Manager/DataManager.cs"
            ],
            [
                "Unity and Android setup",
                "README.md"
            ]
        ]
    },
    giftospritesequence: {
        commit: "21a9a6052771072db9e92f63ff372f223295a732",
        summary: "The converter enables export after a GIF and destination folder are selected. It writes frames to numbered PNG files in playback order.",
        links: [
            [
                "Frame export and input handling",
                "ConvertGIFtoSprite.py"
            ],
            [
                "Usage guide",
                "README.md"
            ]
        ]
    },
    "movie-player": {
        commit: "f34245a16a701f8d29f5d71ddc71e08ef4ae563c",
        summary: "The player stores the last selected movie locally and uses a separate catalog manager to order the current and next entries.",
        links: [
            [
                "Playback preferences",
                "Movie Player/Menu/FrmMain.cs"
            ],
            [
                "Catalog ordering",
                "Movie Player/Model/Manager/MovieManager.cs"
            ],
            [
                "Setup guide",
                "README.md"
            ]
        ]
    }
} satisfies Record<string, RepositoryEvidence>;

export function getProjectEngineeringEvidence(repositoryUrl?: string) {
    const match = repositoryUrl?.match(/^https:\/\/github\.com\/CptZee\/([\w.-]+?)\/?$/i);
    if (!match) return;

    const repository = match[1].toLowerCase();
    if (!Object.hasOwn(evidenceByRepository, repository)) return;

    const evidence = evidenceByRepository[repository as keyof typeof evidenceByRepository];
    const source = `https://github.com/CptZee/${repository}/blob/${evidence.commit}`;

    return {
        summary: evidence.summary,
        links: evidence.links.map(([label, path]) => ({
            label,
            href: `${source}/${path.split("/").map(encodeURIComponent).join("/")}`,
        })),
    };
}
