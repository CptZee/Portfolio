interface ProjectDestination {
    repository?: string;
    demo?: { label: string; href: string };
}

const cielata = "https://github.com/CptZee/Cielata";

export const projectDestinations: Readonly<Record<string, ProjectDestination | undefined>> = {
    cielata: {
        repository: cielata,
        demo: { href: `${cielata}/releases/latest`, label: "Windows downloads" },
    },
    "sellers-notebook": {
        repository: "https://github.com/CptZee/sellers-notebook",
        demo: { href: "https://ntbk.ajmission.dev/#inside-your-notebook", label: "See the sample notebook" },
    },
};
