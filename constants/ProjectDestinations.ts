interface ProjectDestination {
    repository?: string;
    demo?: { label: string; href: string };
}

const steam = "https://store.steampowered.com/app/1446900/Fallen_Tear_The_Ascension/";
const heartfleet = "https://github.com/CptZee/Heartfleet";
const cielata = "https://github.com/CptZee/Cielata";

export const projectDestinations: Readonly<Record<string, ProjectDestination | undefined>> = {
    "fallen-tear": { demo: { href: steam, label: "View on Steam" } },
    cielata: {
        repository: cielata,
        demo: { href: `${cielata}/releases/latest`, label: "Windows downloads" },
    },
    "sellers-notebook": {
        repository: "https://github.com/CptZee/sellers-notebook",
        demo: { href: "https://ntbk.ajmission.dev/#inside-your-notebook", label: "See the sample notebook" },
    },
    heartfleet: { repository: heartfleet, demo: { href: "https://heartfleet.ajmission.dev/", label: "Play Heartfleet" } },
};
