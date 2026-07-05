export type ContentLink = {
    label: string;
    url: string;
};

export type ProjectMeta = {
    title: string;
    role: string;
    desc: string;
    order: number;
    links: ContentLink[];
};

export type TalkMeta = {
    title: string;
    event: string;
    date: string;
    order: number;
    links: ContentLink[];
};

export type ContentEntry<M> = {
    id: string;
    meta: M;
    rawMarkdown: string;
    resolveImage: (relPath: string) => string | undefined;
    cover?: string;
};

const coverBasenames = [
    "cover.png",
    "cover.jpg",
    "cover.jpeg",
    "cover.webp",
    "cover.svg",
];

export function buildContentEntries<M extends { order: number }>(
    metaModules: Record<string, { default: M }>,
    mdModules: Record<string, string>,
    imageModules: Record<string, string>,
    folderPrefix: string,
): ContentEntry<M>[] {
    const entries = Object.entries(metaModules).map(([metaPath, mod]) => {
        const slug = metaPath.slice(folderPrefix.length).split("/")[0];
        const folder = `${folderPrefix}${slug}/`;

        const rawMarkdown = mdModules[`${folder}details.md`] ?? "";

        const scopedImages: Record<string, string> = {};
        for (const [imagePath, url] of Object.entries(imageModules)) {
            if (imagePath.startsWith(folder)) {
                const basename = imagePath.slice(folder.length);
                scopedImages[basename] = url;
            }
        }

        const resolveImage = (relPath: string) =>
            scopedImages[relPath.replace(/^\.\//, "")];

        const cover = coverBasenames
            .map((basename) => resolveImage(basename))
            .find((url) => url !== undefined);

        return {
            id: slug,
            meta: mod.default,
            rawMarkdown,
            resolveImage,
            cover,
        };
    });

    return entries.sort((a, b) => a.meta.order - b.meta.order);
}
