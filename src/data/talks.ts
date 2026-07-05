export type TalkLink = {
    label: string;
    url: string;
};

export type Talk = {
    id: string;
    title: string;
    event: string;
    date: string;
    details: string;
    links: TalkLink[];
};

const detailPlaceholder =
    "Add a longer write-up here — motivation, technical decisions, challenges, and outcomes.";

export const talks: Talk[] = [
    {
        id: "traefik-sitcon",
        title: "Traefik，解放你的雙手",
        event: "SITCON 2026",
        date: "Mar 28, 2026",
        details: detailPlaceholder,
        links: [
            {
                label: "Slides",
                url: "https://docs.google.com/presentation/d/1s8oV4OuPY5TMF_lnv12PB8NqLTfzsXWO/edit?usp=sharing&ouid=103289080347963466086&rtpof=true&sd=true",
            },
            {
                label: "Recording",
                url: "https://www.youtube.com/watch?v=0ZTTQj6GYNU&list=PLZ7seKKvYHdkLYGUjPVCwr5hIJEFhF4Xg",
            },
        ],
    },
];
